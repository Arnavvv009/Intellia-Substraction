/**
 * useNarration(segmentsFn)
 * ========================
 * Plays narration segments when component mounts.
 * Replays if segmentsFn changes (e.g., different slide).
 * Stops on unmount (phase change, tab switch).
 */

import { useEffect, useRef, useCallback } from 'react';
import { play, stop } from '../utils/audio.js';

export function useNarration(segmentsFn) {
  const fnRef = useRef(segmentsFn);
  fnRef.current = segmentsFn;

  useEffect(() => {
    // Get segments and play them
    const segments = fnRef.current();
    play(segments);

    // Cleanup: stop audio when component unmounts
    return () => {
      stop();
    };
  }, [segmentsFn]); // Re-run when segmentsFn changes

  // Replay function for manual replay button
  const replay = useCallback(() => {
    const segments = fnRef.current();
    play(segments);
  }, []);

  return { replay, stop };
}
