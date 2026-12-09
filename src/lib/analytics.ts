export type AnalyticsEventName =
  | "whatsapp_click"
  | "phone_click"
  | "service_quote_click"
  | "portfolio_tab_select"
  | "video_play"
  | "copy_whatsapp_message"
  | "inquiry_submit"
  | "language_toggle"
  | "social_click";

export type AnalyticsProps = Record<string, string | number | boolean>;

declare global {
  interface Window {
    va?: (
      command: "event",
      options: { name: string; data?: AnalyticsProps }
    ) => void;
    gtag?: (
      command: "event",
      eventName: string,
      params?: AnalyticsProps
    ) => void;
  }
}

/**
 * Lightweight, cookie-free conversion event tracker.
 * Automatically forwards events to Vercel Analytics (`window.va`) and/or
 * Google Analytics 4 (`window.gtag`) when either is configured in production.
 */
export function trackEvent(
  name: AnalyticsEventName,
  props?: AnalyticsProps
): void {
  if (typeof window === "undefined") return;
  if (process.env.NODE_ENV === "development") return;

  try {
    if (typeof window.va === "function") {
      window.va("event", { name, data: props });
    }
    if (typeof window.gtag === "function") {
      window.gtag("event", name, props);
    }
  } catch {
    // Never let analytics interfere with user interactions
  }
}
