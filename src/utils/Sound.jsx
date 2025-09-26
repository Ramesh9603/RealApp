



export function playOrderSound() {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const now = ctx.currentTime;

    function tone(time, freq, duration, type = "sine", gain = 0.15) {
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      o.type = type;
      o.frequency.setValueAtTime(freq, time);

      // smooth fade-out
      g.gain.setValueAtTime(gain, time);
      g.gain.exponentialRampToValueAtTime(0.001, time + duration);

      o.connect(g);
      g.connect(ctx.destination);
      o.start(time);
      o.stop(time + duration + 0.05);
    }

    // 🎵 Pleasant rising chime (like Swiggy/Zomato success tone)
    tone(now, 523.25, 0.3, "sine");   // C5
    tone(now + 0.3, 659.25, 0.35, "sine"); // E5
    tone(now + 0.65, 783.99, 0.4, "sine"); // G5
    tone(now + 1.05, 1046.5, 0.5, "sine"); // C6 (finishing note)

  } catch (err) {
    console.warn("Audio not supported", err);
  }
}
