import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Wallet, LogOut, Copy, Check, AlertTriangle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { sdk } from "@farcaster/miniapp-sdk";
import { setCachedWalletAddress, queryClient } from "@/lib/queryClient";

// Base Mainnet chain ID
const BASE_CHAIN_ID = 8453;
const BASE_CHAIN_ID_HEX = "0x2105";

// Base network configuration for adding to wallet
const BASE_NETWORK_PARAMS = {
  chainId: BASE_CHAIN_ID_HEX,
  chainName: "Base",
  nativeCurrency: {
    name: "Ethereum",
    symbol: "ETH",
    decimals: 18,
  },
  rpcUrls: ["https://mainnet.base.org"],
  blockExplorerUrls: ["https://basescan.org"],
};

export function WalletConnect() {
  const { t } = useTranslation();
  const { toast } = useToast();
  const [isConnected, setIsConnected] = useState(false);
  const [address, setAddress] = useState<string | null>(null);
  const [isConnecting, setIsConnecting] = useState(false);
  const [copied, setCopied] = useState(false);
  const [isWrongNetwork, setIsWrongNetwork] = useState(false);
  const [currentChainId, setCurrentChainId] = useState<number | null>(null);
  const [provider, setProvider] = useState<any>(null);
  const [isInitialized, setIsInitialized] = useState(false);
  const [isMiniApp, setIsMiniApp] = useState(false);

  // Initialize SDK and detect context
  useEffect(() => {
    const initializeWallet = async () => {
      let miniAppProvider: any = null;
      
      // Try to get Mini App provider (works for both Farcaster and Base App)
      // Both Farcaster (Warpcast) and Base App use the same SDK
      try {
        if (sdk && sdk.wallet && typeof sdk.wallet.getEthereumProvider === "function") {
          // Try to get provider - this will work in Mini App contexts
          miniAppProvider = await sdk.wallet.getEthereumProvider();
          
          if (miniAppProvider) {
            setProvider(miniAppProvider);
            setIsMiniApp(true);
            
            // In Mini App context, auto-connect immediately
            // This is the expected behavior for Farcaster/Base App
            try {
              // First try eth_accounts to see if already connected
              let accounts = await miniAppProvider.request({ 
                method: "eth_accounts" 
              });
              
              // If no accounts, request connection (auto-approved in Mini App)
              if (!accounts || accounts.length === 0) {
                accounts = await miniAppProvider.request({ 
                  method: "eth_requestAccounts" 
                });
              }
              
              if (accounts && accounts.length > 0) {
                setAddress(accounts[0]);
                setIsConnected(true);
                setCachedWalletAddress(accounts[0]);
                queryClient.invalidateQueries({ queryKey: ["/api/game"] });
                await checkNetworkWithProvider(miniAppProvider);
              }
            } catch (e) {
              console.log("Auto-connect in Mini App failed:", e);
            }
            
            setIsInitialized(true);
            return;
          }
        }
      } catch (e) {
        // Not in Mini App context - this is expected for browser
        console.log("Not in Mini App context, using browser wallet");
      }
      
      // Fallback to browser wallet (MetaMask, Coinbase Wallet extension, etc.)
      if (typeof window !== "undefined" && (window as any).ethereum) {
        const browserProvider = (window as any).ethereum;
        setProvider(browserProvider);
        setIsMiniApp(false);
        
        // Check if already connected in browser
        try {
          const accounts = await browserProvider.request({ 
            method: "eth_accounts" 
          });
          if (accounts && accounts.length > 0) {
            setAddress(accounts[0]);
            setIsConnected(true);
            setCachedWalletAddress(accounts[0]);
            await checkNetworkWithProvider(browserProvider);
          }
        } catch (e) {
          console.log("No existing browser wallet connection");
        }
      }
      
      setIsInitialized(true);
    };

    initializeWallet();
  }, []);

  // Check current network with given provider
  const checkNetworkWithProvider = async (ethProvider: any) => {
    try {
      const chainIdHex = await ethProvider.request({ method: "eth_chainId" });
      const chainId = parseInt(chainIdHex, 16);
      setCurrentChainId(chainId);
      setIsWrongNetwork(chainId !== BASE_CHAIN_ID);
      return chainId === BASE_CHAIN_ID;
    } catch {
      return false;
    }
  };

  // Switch to Base network
  const switchToBase = async () => {
    if (!provider) return;
    
    try {
      await provider.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: BASE_CHAIN_ID_HEX }],
      });
      setIsWrongNetwork(false);
      setCurrentChainId(BASE_CHAIN_ID);
    } catch (switchError: any) {
      // Chain not added - try to add it
      if (switchError.code === 4902) {
        try {
          await provider.request({
            method: "wallet_addEthereumChain",
            params: [BASE_NETWORK_PARAMS],
          });
          setIsWrongNetwork(false);
          setCurrentChainId(BASE_CHAIN_ID);
        } catch (addError) {
          console.error("Failed to add Base network:", addError);
        }
      }
    }
  };

  // Listen for account and chain changes
  useEffect(() => {
    if (!provider) return;

    const handleAccountsChanged = (accounts: string[]) => {
      if (accounts.length === 0) {
        setIsConnected(false);
        setAddress(null);
        setCachedWalletAddress(null);
        queryClient.invalidateQueries({ queryKey: ["/api/game"] });
      } else {
        const newAddress = accounts[0];
        setAddress(newAddress);
        setIsConnected(true);
        setCachedWalletAddress(newAddress);
        queryClient.invalidateQueries({ queryKey: ["/api/game"] });
      }
    };

    const handleChainChanged = (chainIdHex: string) => {
      const chainId = parseInt(chainIdHex, 16);
      setCurrentChainId(chainId);
      setIsWrongNetwork(chainId !== BASE_CHAIN_ID);
    };

    // Subscribe to events if supported
    if (provider.on) {
      provider.on("accountsChanged", handleAccountsChanged);
      provider.on("chainChanged", handleChainChanged);

      return () => {
        if (provider.removeListener) {
          provider.removeListener("accountsChanged", handleAccountsChanged);
          provider.removeListener("chainChanged", handleChainChanged);
        }
      };
    }
  }, [provider]);

  const connectWallet = async () => {
    setIsConnecting(true);
    
    try {
      let ethProvider = provider;
      
      // If no provider yet, try to get one
      if (!ethProvider) {
        // Try Mini App SDK first
        try {
          if (sdk && sdk.wallet && typeof sdk.wallet.getEthereumProvider === "function") {
            ethProvider = await sdk.wallet.getEthereumProvider();
            if (ethProvider) {
              setProvider(ethProvider);
              setIsMiniApp(true);
            }
          }
        } catch (e) {
          console.log("Mini App provider not available");
        }
        
        // Fallback to browser wallet
        if (!ethProvider && typeof window !== "undefined" && (window as any).ethereum) {
          ethProvider = (window as any).ethereum;
          setProvider(ethProvider);
          setIsMiniApp(false);
        }
      }
      
      if (ethProvider) {
        // Request account access
        const accounts = await ethProvider.request({ 
          method: "eth_requestAccounts" 
        });
        
        if (accounts.length > 0) {
          setAddress(accounts[0]);
          setIsConnected(true);
          setCachedWalletAddress(accounts[0]);
          queryClient.invalidateQueries({ queryKey: ["/api/game"] });
          
          // Check network after connecting
          await checkNetworkWithProvider(ethProvider);
          
          toast({
            title: t("wallet.connected"),
            description: `${accounts[0].slice(0, 6)}...${accounts[0].slice(-4)}`,
          });
        }
      } else {
        toast({
          title: t("wallet.noWallet"),
          description: t("wallet.noWalletDesc"),
          variant: "destructive",
        });
      }
    } catch (error: any) {
      console.error("Wallet connection error:", error);
      toast({
        title: t("wallet.connectionFailed"),
        description: error.message || t("wallet.couldNotConnect"),
        variant: "destructive",
      });
    } finally {
      setIsConnecting(false);
    }
  };

  const disconnectWallet = () => {
    setIsConnected(false);
    setAddress(null);
    setIsWrongNetwork(false);
    setCurrentChainId(null);
    setCachedWalletAddress(null);
    queryClient.invalidateQueries({ queryKey: ["/api/game"] });
  };

  const copyAddress = async () => {
    if (address) {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const shortAddress = address 
    ? `${address.slice(0, 6)}...${address.slice(-4)}` 
    : "";

  // Show loading state while initializing
  if (!isInitialized) {
    return (
      <Button
        variant="default"
        size="sm"
        disabled
        className="gap-2"
        data-testid="button-connect-wallet-loading"
      >
        <Wallet className="w-4 h-4" />
        <span className="hidden sm:inline">...</span>
      </Button>
    );
  }

  if (!isConnected) {
    return (
      <Button
        variant="default"
        size="sm"
        onClick={connectWallet}
        disabled={isConnecting}
        className="gap-2"
        data-testid="button-connect-wallet"
      >
        <Wallet className="w-4 h-4" />
        <span className="hidden sm:inline">
          {isConnecting ? "..." : t("wallet.connect")}
        </span>
      </Button>
    );
  }

  // Show warning if on wrong network
  if (isWrongNetwork) {
    return (
      <Button
        variant="destructive"
        size="sm"
        onClick={switchToBase}
        className="gap-2"
        data-testid="button-switch-network"
      >
        <AlertTriangle className="w-4 h-4" />
        <span className="hidden sm:inline">{t("wallet.switchNetwork")}</span>
      </Button>
    );
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          variant="outline"
          size="sm"
          className="gap-2 font-mono"
          data-testid="button-wallet-connected"
        >
          <div className="w-2 h-2 rounded-full bg-emerald-500" />
          <span>{shortAddress}</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem
          onClick={copyAddress}
          className="gap-2 cursor-pointer"
          data-testid="menu-item-copy-address"
        >
          {copied ? (
            <Check className="w-4 h-4 text-emerald-500" />
          ) : (
            <Copy className="w-4 h-4" />
          )}
          <span className="font-mono text-xs">{shortAddress}</span>
        </DropdownMenuItem>
        <DropdownMenuItem
          onClick={disconnectWallet}
          className="gap-2 cursor-pointer text-destructive"
          data-testid="menu-item-disconnect"
        >
          <LogOut className="w-4 h-4" />
          <span>{t("wallet.disconnect")}</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
