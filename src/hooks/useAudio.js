/**
 * useAudio — thin wrapper for imperative play/stop calls.
 * Used by components that need manual control rather than auto-on-mount.
 */

import { useCallback } from 'react';
import { play, stop } from '../utils/audio.js';

export function useAudio() {
  const playSegments = useCallback((segments) => play(segments), []);
  const stopAudio    = useCallback(() => stop(), []);
  return { playSegments, stopAudio };
}
