import { useRef, useCallback } from "react";

export const useSound = () => {
  const audioContextRef = useRef<AudioContext | null>(null);

  const playSound = useCallback((muted: boolean) => {
    if (muted) return;

    // Create a simple celebratory chime sound using Web Audio API
    const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
    audioContextRef.current = audioContext;

    const notes = [523.25, 659.25, 783.99]; // C5, E5, G5 (major chord)
    const now = audioContext.currentTime;

    notes.forEach((frequency, index) => {
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      oscillator.frequency.value = frequency;
      oscillator.type = "sine";

      gainNode.gain.setValueAtTime(0, now);
      gainNode.gain.linearRampToValueAtTime(0.3, now + 0.01 + index * 0.1);
      gainNode.gain.exponentialRampToValueAtTime(0.01, now + 0.5 + index * 0.1);

      oscillator.start(now + index * 0.1);
      oscillator.stop(now + 0.5 + index * 0.1);
    });
  }, []);

  return { playSound };
};
