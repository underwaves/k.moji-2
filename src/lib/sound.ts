"use client";

/**
 * Play a pleasant 2-tone chime using the Web Audio API when an order is placed or received.
 * Safe no-op if AudioContext is unavailable or blocked by browser autoplay policy.
 */
export function playOrderNotificationSound() {
  if (typeof window === "undefined") return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const now = ctx.currentTime;

    const playTone = (freq: number, startOffset: number, duration: number, peakGain = 0.22) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + startOffset);
      gain.gain.setValueAtTime(0.0001, now + startOffset);
      gain.gain.exponentialRampToValueAtTime(peakGain, now + startOffset + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + startOffset);
      osc.stop(now + startOffset + duration + 0.02);
    };

    // Cute C6 -> E6 -> G6 chime
    playTone(1046.5, 0, 0.22, 0.18);
    playTone(1318.51, 0.12, 0.24, 0.2);
    playTone(1567.98, 0.24, 0.36, 0.22);

    window.setTimeout(() => {
      void ctx.close().catch(() => {});
    }, 1000);
  } catch {
    /* ignore audio errors */
  }
}
