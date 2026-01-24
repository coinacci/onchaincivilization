import { createRoot } from "react-dom/client";
import App from "./App";
import "./index.css";
import { initializeFarcaster, setCachedFid } from "./lib/farcaster";

const STORAGE_KEY = "farcaster_fid";

async function bootstrap() {
  try {
    const fid = await initializeFarcaster();
    if (fid) {
      localStorage.setItem(STORAGE_KEY, fid);
    } else {
      const storedFid = localStorage.getItem(STORAGE_KEY);
      if (storedFid) {
        setCachedFid(storedFid);
        console.log("Using stored FID from localStorage:", storedFid);
      }
    }
  } catch (e) {
    const storedFid = localStorage.getItem(STORAGE_KEY);
    if (storedFid) {
      setCachedFid(storedFid);
      console.log("Using stored FID from localStorage (fallback):", storedFid);
    }
  }
  
  createRoot(document.getElementById("root")!).render(<App />);
}

bootstrap();
