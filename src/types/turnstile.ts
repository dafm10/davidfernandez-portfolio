export interface TurnstileRenderOptions {
  sitekey: string;
  action?: string;
  theme?: "light" | "dark" | "auto";
  size?: "normal" | "compact" | "flexible";
  language?: string;
  appearance?: "always" | "execute" | "interaction-only";
  execution?: "render" | "execute";
  retry?: "auto" | "never";
  "retry-interval"?: number;
  "refresh-expired"?: "auto" | "manual" | "never";
  "response-field"?: boolean;
  callback?: (token: string) => void;
  "error-callback"?: (errorCode: string) => void;
  "expired-callback"?: () => void;
  "timeout-callback"?: () => void;
  "unsupported-callback"?: () => void;
}

export interface TurnstileApi {
  ready(callback: () => void): void;

  render(container: string | HTMLElement, options: TurnstileRenderOptions): string | undefined;

  reset(widgetId: string): void;

  remove(widgetId: string): void;

  execute(widgetId: string): void;

  getResponse(widgetId: string): string | undefined;

  isExpired(widgetId: string): boolean;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

export interface ContactTurnstileElement extends HTMLElement {
  getToken(): string;
  reset(): void;
}
