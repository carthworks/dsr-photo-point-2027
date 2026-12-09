/**
 * Gentle tactile haptic pulse for supported mobile browsers.
 * Automatically skipped when the user prefers reduced motion.
 */
export function triggerHaptic(pattern: number | number[] = 10): void {
  if (typeof window === "undefined" || typeof navigator === "undefined") return;
  try {
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    if ("vibrate" in navigator && typeof navigator.vibrate === "function") {
      navigator.vibrate(pattern);
    }
  } catch {
    // Gracefully ignore in restricted environments
  }
}
