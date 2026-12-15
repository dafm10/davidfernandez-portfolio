import type { TurnstileApi } from "@models/turnstile";

const TURNSTILE_SCRIPT_ID = "cloudflare-turnstile-script";

const TURNSTILE_SCRIPT_URL =
  "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit&onload=onPortfolioTurnstileLoad";

const LOAD_TIMEOUT = 15000;

let loadingPromise: Promise<TurnstileApi> | null = null;

declare global {
  interface Window {
    onPortfolioTurnstileLoad?: () => void;
  }
}

// Load the Turnstile API once
export function loadTurnstile(): Promise<TurnstileApi> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("Turnstile requires a browser environment."));
  }

  if (loadingPromise) {
    return loadingPromise;
  }

  loadingPromise = new Promise<TurnstileApi>((resolve, reject) => {
    let settled = false;

    const script = document.createElement("script");

    // Clean up temporary resources
    const cleanup = (): void => {
      window.clearTimeout(timeout);

      script.removeEventListener("error", handleError);

      delete window.onPortfolioTurnstileLoad;
    };

    // Handle loading failures
    const fail = (message: string): void => {
      if (settled) return;

      settled = true;

      cleanup();

      script.remove();

      reject(new Error(message));
    };

    const handleError = (): void => {
      fail("Failed to load the Turnstile script.");
    };

    const timeout = window.setTimeout(() => {
      fail("Turnstile loading timed out.");
    }, LOAD_TIMEOUT);

    // Wait for Cloudflare to initialize its API
    window.onPortfolioTurnstileLoad = (): void => {
      if (settled) return;

      const api = window.turnstile;

      if (!api || typeof api.render !== "function") {
        fail("Turnstile API is unavailable.");

        return;
      }

      settled = true;

      cleanup();

      resolve(api);
    };

    // Remove any previously failed script
    document.getElementById(TURNSTILE_SCRIPT_ID)?.remove();

    script.id = TURNSTILE_SCRIPT_ID;

    script.src = TURNSTILE_SCRIPT_URL;

    script.async = true;

    script.addEventListener("error", handleError, {
      once: true,
    });

    document.head.appendChild(script);
  }).catch((error: unknown) => {
    loadingPromise = null;

    throw error;
  });

  return loadingPromise;
}
