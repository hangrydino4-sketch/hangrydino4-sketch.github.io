import { useCallback, useEffect, useRef, useState } from 'react';

const STORAGE_KEY = 'portfolio_sound_enabled';

export function useSoundEngine() {
  const [enabled, setEnabled] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.localStorage.getItem(STORAGE_KEY) === 'true';
  });
  const ctxRef = useRef(null);

  const getContext = useCallback(() => {
    if (typeof window === 'undefined') return null;
    try {
      if (!ctxRef.current) {
        const AudioCtx = window.AudioContext || window.webkitAudioContext;
        if (!AudioCtx) return null;
        ctxRef.current = new AudioCtx();
      }
      if (ctxRef.current.state === 'suspended') {
        const resumed = ctxRef.current.resume();
        if (resumed?.catch) resumed.catch(() => {});
      }
      return ctxRef.current;
    } catch {
      return null;
    }
  }, []);

  useEffect(() => {
    if (typeof window !== 'undefined') window.localStorage.setItem(STORAGE_KEY, String(enabled));
  }, [enabled]);

  const tone = useCallback((frequencyStart, frequencyEnd, duration, volume, type = 'sine') => {
    if (!enabled) return;
    try {
      const ctx = getContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(frequencyStart, now);
      osc.frequency.exponentialRampToValueAtTime(frequencyEnd, now + duration);
      gain.gain.setValueAtTime(volume, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.005);
    } catch {
      // Audio failures should never block interface interactions.
    }
  }, [enabled, getContext]);

  const playTick = useCallback(() => tone(920, 420, 0.028, 0.035), [tone]);
  const playClick = useCallback(() => tone(360, 110, 0.05, 0.07, 'triangle'), [tone]);

  const playSectionShift = useCallback(() => {
    if (!enabled) return;
    try {
      const ctx = getContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      [523.25, 659.25].forEach((freq, idx) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        const start = now + idx * 0.045;
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, start);
        gain.gain.setValueAtTime(0.03, start);
        gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.14);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(start);
        osc.stop(start + 0.15);
      });
    } catch {
      // Audio failures should never block interface interactions.
    }
  }, [enabled, getContext]);

  const toggle = useCallback(() => {
    setEnabled((prev) => {
      const next = !prev;
      if (next) {
        try {
          const ctx = getContext();
          if (ctx) {
            const now = ctx.currentTime;
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = 'sine';
            osc.frequency.setValueAtTime(660, now);
            gain.gain.setValueAtTime(0.04, now);
            gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.08);
            osc.connect(gain);
            gain.connect(ctx.destination);
            osc.start(now);
            osc.stop(now + 0.09);
          }
        } catch {
          // Audio failures should never block interface interactions.
        }
      }
      return next;
    });
  }, [getContext]);

  return { enabled, toggle, playTick, playClick, playSectionShift };
}
