/**
 * Audio Engine — Local MP3 Only
 * =============================
 * Uses ONLY pre-generated local MP3 files from audioMap.
 * No API calls. Simple queue-based playback.
 */

import { AUDIO_MAP } from './audioMap.js';

// ── Segment helpers ──────────────────────────────────────────────────────────
export const say       = (text) => ({ text, style: 'statement'     });
export const ask       = (text) => ({ text, style: 'question'      });
export const cheer     = (text) => ({ text, style: 'encouragement' });
export const emphasize = (text) => ({ text, style: 'emphasis'      });
export const think     = (text) => ({ text, style: 'thinking'      });
export const celebrate = (text) => ({ text, style: 'celebration'   });
export const instruct  = (text) => ({ text, style: 'instruction'   });

// ── Internal state ───────────────────────────────────────────────────────────
let _currentAudio = null;       // Currently playing <audio> element
let _currentQueueId = null;     // Symbol to identify active queue
let _isMuted = false;

export function isMuted() {
  return _isMuted;
}

export function toggleMute() {
  _isMuted = !_isMuted;
  if (_isMuted) {
    stop();
  }
  return _isMuted;
}

/**
 * Get URL for a narration segment.
 * Returns local MP3 path from audioMap or null if not found.
 */
export async function getAudioUrl(text, style = 'statement') {
  const key = `${style}::${text}`;
  
  // Only look in local audioMap
  if (AUDIO_MAP[key]) {
    console.log(`[audio] ✓ Found: "${text.substring(0, 40)}..."`);
    return AUDIO_MAP[key];
  }
  
  console.warn(`[audio] ✗ Missing: "${text.substring(0, 40)}..."`, key);
  return null;
}

/**
 * Stop all audio playback immediately.
 */
export function stop() {
  _currentQueueId = null;
  
  if (_currentAudio) {
    try {
      _currentAudio.pause();
      _currentAudio.currentTime = 0;
    } catch (err) {
      // Silent fail on cleanup
    }
    _currentAudio = null;
  }
}

// Backwards-compat aliases
export const stopNarration = stop;
export const stopAudio = stop;

/**
 * Play a single audio segment.
 * Returns promise that resolves when audio ends or errors.
 */
async function playSingle(text, style, queueId) {
  if (_isMuted) return;
  // Check if queue was cancelled before even starting
  if (_currentQueueId !== queueId) return;

  const url = await getAudioUrl(text, style);

  // Check if queue was cancelled while fetching URL
  if (!url || _currentQueueId !== queueId) return;

  return new Promise((resolve) => {
    // Create new audio element
    const fullUrl = new URL(
  url.replace(/^\//, ''),
  window.location.origin + import.meta.env.BASE_URL
).href;

const audio = new Audio(fullUrl);
console.log('[audio] URL:', fullUrl);
    _currentAudio = audio;

    // Cleanup function
    const cleanup = () => {
      // Only cleanup if this is still our audio element
      if (_currentAudio === audio) {
        _currentAudio = null;
      }
      resolve();
    };

    // Handlers
    audio.onended = cleanup;
    audio.onerror = (e) => {
      console.warn(`[audio] playback error:`, e);
      cleanup();
    };

    // Final check before playing (queue might have been cancelled)
    if (_currentQueueId !== queueId) {
      cleanup();
      return;
    }

    // Play audio
    audio.play()
      .then(() => {
        console.log(`[audio] ▶️ Playing: "${text.substring(0, 40)}..."`);
      })
      .catch((err) => {
        console.warn(`[audio] play() error:`, err.message);
        cleanup();
      });
  });
}

/**
 * Run a queue of segments sequentially.
 */
async function runQueue(segments, queueId) {
  for (let i = 0; i < segments.length; i++) {
    // Check if queue was cancelled
    if (_currentQueueId !== queueId) break;

    // Preload next segment URL while current plays
    if (i + 1 < segments.length) {
      getAudioUrl(segments[i + 1].text, segments[i + 1].style).catch(() => {
        // Preload errors are silent
      });
    }

    // Play current segment
    await playSingle(segments[i].text, segments[i].style, queueId);
  }
}

/**
 * Play narration segments.
 * Stops current audio immediately, starts new queue.
 */
export function play(segments) {
  stop();
  
  const queueId = Symbol('queue');
  _currentQueueId = queueId;
  
  runQueue(segments, queueId).catch((err) => {
    console.error('[audio] queue error:', err);
  });
}

/**
 * Awaitable version of play().
 */
export async function narrate(segments) {
  stop();
  
  const queueId = Symbol('queue');
  _currentQueueId = queueId;
  
  await runQueue(segments, queueId);
}

/**
 * Speak single string immediately.
 */
export async function speak(text, style = 'statement') {
  return narrate([{ text, style }]);
}

// Backwards-compat alias
export const unlockAndPlay = play;
