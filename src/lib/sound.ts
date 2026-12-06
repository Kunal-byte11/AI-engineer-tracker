let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AudioContextClass =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioContextClass) return null;

  if (!audioCtx) {
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === "suspended") {
    void audioCtx.resume();
  }
  return audioCtx;
}

function playTone(
  ctx: AudioContext,
  freq: number,
  startOffset: number,
  duration: number,
  gainPeak: number,
  type: OscillatorType = "sine",
): void {
  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

/**
 * Plays a crisp, pleasant ascending chime when a topic is completed.
 */
export function playTopicCompleteSound(): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    // C5 -> E5 soft chime
    playTone(ctx, 523.25, 0, 0.16, 0.14, "triangle");
    playTone(ctx, 659.25, 0.065, 0.24, 0.16, "sine");
  } catch {
    // Ignore audio errors if blocked by browser policy
  }
}

/**
 * Plays an uplifting 3-note arpeggio when an entire section is completed.
 */
export function playSectionCompleteSound(): void {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    // C5 -> E5 -> G5 -> C6 celebratory chime
    playTone(ctx, 523.25, 0, 0.16, 0.13, "triangle");
    playTone(ctx, 659.25, 0.06, 0.18, 0.14, "triangle");
    playTone(ctx, 783.99, 0.12, 0.22, 0.15, "sine");
    playTone(ctx, 1046.5, 0.18, 0.36, 0.14, "sine");
  } catch {
    // Ignore audio errors
  }
}
