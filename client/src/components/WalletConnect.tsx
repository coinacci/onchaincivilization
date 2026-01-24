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

  // Check current network
  const checkNetwork = async (ethereum: any) => {
    try {
      const chainIdHex = await ethereum.request({ method: "eth_chainId" });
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
    if (typeof window === "undefined" || !(window as any).ethereum) return;
    
    const ethereum = (window as any).ethereum;
    
    try {
      await ethereum.request({
        method: "wallet_switchEthereumChain",
        params: [{ chainId: BASE_CHAIN_ID_HEX }],
      });
      setIsWrongNetwork(false);
      setCurrentChainId(BASE_CHAIN_ID);
    } catch (switchError: any) {
      // Chain not added - try to add it
      if (switchError.code === 4902) {
        try {
          await ethereum.request({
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
    if (typeof window === "undefined" || !(window as any).ethereum) return;
    
    const ethereum = (window as any).ethereum;

    const handleAccountsChanged = (accounts: string[]) => {
      if (accounts.length === 0) {
        setIsConnected(false);
        setAddress(null);
      } else {
        setAddress(accounts[0]);
      }
    };

    const handleChainChanged = (chainIdHex: string) => {
      const chainId = parseInt(chainIdHex, 16);
      setCurrentChainId(chainId);
      setIsWrongNetwork(chainId !== BASE_CHAIN_ID);
    };

    ethereum.on("accountsChanged", handleAccountsChanged);
    ethereum.on("chainChanged", handleChainChanged);

    return () => {
      ethereum.removeListener("accountsChanged", handleAccountsChanged);
      ethereum.removeListener("chainChanged", handleChainChanged);
    };
  }, []);

  const connectWallet = async () => {
    setIsConnecting(true);
    
    try {
      if (typeof window !== "undefined" && (window as any).ethereum) {
        const ethereum = (window as any).ethereum;
        
        // Request account access
        const accounts = await ethereum.request({ 
          method: "eth_requestAccounts" 
        });
        
        if (accounts.length > 0) {
          setAddress(accounts[0]);
          setIsConnected(true);
          
          // Check network after connecting
          await checkNetwork(ethereum);
          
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
