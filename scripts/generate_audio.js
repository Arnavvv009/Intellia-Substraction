/**
 * Pre-generate all static narration audio files via ElevenLabs API.
 * Run: node scripts/generate_audio.js
 * Requires: VITE_ELEVENLABS_API_KEY in .env.local
 */

import fs   from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Load env
const envPath = path.join(__dirname, '..', '.env.local');
if (fs.existsSync(envPath)) {
  const lines = fs.readFileSync(envPath, 'utf8').split('\n');
  for (const line of lines) {
    const [k, v] = line.split('=');
    if (k && v) process.env[k.trim()] = v.trim();
  }
}

const API_KEY  = process.env.VITE_ELEVENLABS_API_KEY;
const VOICE_ID = 'Xb7hH8MSUJpSbSDYk0k2';  // Alice — numberbound pipeline spec
const MODEL_ID = 'eleven_multilingual_v2';

if (!API_KEY) {
  console.error('❌  VITE_ELEVENLABS_API_KEY not set in .env.local');
  process.exit(1);
}

const VOICE_SETTINGS = {
  celebration:  { stability: 0.12, similarity_boost: 0.45, style: 0.75, use_speaker_boost: true },
  encouragement:{ stability: 0.16, similarity_boost: 0.50, style: 0.65, use_speaker_boost: true },
  question:     { stability: 0.20, similarity_boost: 0.55, style: 0.55, use_speaker_boost: true },
  emphasis:     { stability: 0.16, similarity_boost: 0.50, style: 0.60, use_speaker_boost: true },
  thinking:     { stability: 0.24, similarity_boost: 0.60, style: 0.35, use_speaker_boost: true },
  statement:    { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true },
  instruction:  { stability: 0.20, similarity_boost: 0.55, style: 0.50, use_speaker_boost: true },
};

const PHRASES = [
  // Wonder
  { text: "Hmm… I wonder…",                                                   style: 'thinking'      },
  { text: "Emma had 52 marbles and gave 27 away. How many does she have left?",style: 'question'      },
  { text: "What if there aren't enough ones to subtract from?",                style: 'thinking'      },
  { text: "We might need to break a ten!",                                     style: 'emphasis'      },
  // Story slide 1
  { text: "Emma had 52 marbles arranged neatly: 5 tens and 2 ones.",          style: 'statement'     },
  { text: "His friend Mei asked for 27 marbles. Something tricky was about to happen!", style: 'statement' },
  { text: "Let's write it out using Tens and Ones!",                           style: 'encouragement' },
  // Story slide 2
  { text: "Emma looked at the Ones column: 2 ones take away 7 ones?",         style: 'statement'     },
  { text: "That's impossible! He needed more ones.",                            style: 'emphasis'      },
  { text: "When ones aren't enough, we borrow a ten from next door!",          style: 'encouragement' },
  // Story slide 3
  { text: "Emma opened one bundle of ten marbles.",                           style: 'statement'     },
  { text: "Now the tens column had 4 tens. And the ones column had 12 ones!",  style: 'statement'     },
  { text: "12 minus 7 equals 5. The ones problem is solved!",                  style: 'celebration'   },
  // Story slide 4
  { text: "Now for the tens: 4 tens minus 2 tens equals 2 tens.",              style: 'statement'     },
  { text: "2 tens and 5 ones equals 25! 52 minus 27 equals 25.",               style: 'celebration'   },
  { text: "You've learned subtraction with regrouping! Time to try it yourself!", style: 'celebration' },
  // Simulate
  { text: "Click on a ten-rod to break it into 10 ones.",                      style: 'instruction'   },
  { text: "What happens when you break a ten?",                                style: 'thinking'      },
  { text: "Watch how we borrow a ten to make subtraction possible.",           style: 'instruction'   },
  { text: "The tens digit gets smaller by one, and the ones get bigger by ten!", style: 'encouragement'},
  // Play
  { text: "Correct!",                                                          style: 'celebration'   },
  { text: "Not quite! Let's look again.",                                      style: 'encouragement' },
  // Reflect
  { text: "Amazing work today!",                                               style: 'celebration'   },
  { text: "You learned that when the ones digit is too small, we break a ten into 10 ones.", style: 'statement' },
  { text: "After borrowing, the tens digit decreases by 1 and the ones digit increases by 10.", style: 'statement' },
  { text: "You can always check your answer by adding the result back! Well done!", style: 'celebration' },
];

function slugify(text) {
  return text.toLowerCase().replace(/[^a-z0-9]+/g, '_').slice(0, 60);
}

const OUT_DIR = path.join(__dirname, '..', 'public', 'assets', 'audio');
fs.mkdirSync(OUT_DIR, { recursive: true });

const audioMap = {};

async function generate(phrase) {
  const filename = `${slugify(phrase.text)}_${phrase.style}.mp3`;
  const outPath  = path.join(OUT_DIR, filename);

  if (fs.existsSync(outPath)) {
    console.log(`  ✓ exists: ${filename}`);
    audioMap[`${phrase.style}::${phrase.text}`] = `/assets/audio/${filename}`;
    return;
  }

  const settings = VOICE_SETTINGS[phrase.style] ?? VOICE_SETTINGS.statement;

  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${VOICE_ID}`, {
    method: 'POST',
    headers: { 'xi-api-key': API_KEY, 'Content-Type': 'application/json' },
    body: JSON.stringify({ text: phrase.text, model_id: MODEL_ID, voice_settings: settings }),
  });

  if (!res.ok) {
    console.error(`  ✗ failed (${res.status}): ${phrase.text.slice(0, 40)}`);
    return;
  }

  const buffer = Buffer.from(await res.arrayBuffer());
  fs.writeFileSync(outPath, buffer);
  audioMap[`${phrase.style}::${phrase.text}`] = `/assets/audio/${filename}`;
  console.log(`  ✓ generated: ${filename}`);
}

async function main() {
  console.log(`\n🎙  Generating ${PHRASES.length} audio files…\n`);
  for (const phrase of PHRASES) {
    await generate(phrase);
    await new Promise(r => setTimeout(r, 500)); // rate-limit per pipeline spec
  }

  // Write audioMap.js
  const mapPath = path.join(__dirname, '..', 'src', 'utils', 'audioMap.js');
  const content = `// Auto-generated by scripts/generate_audio.js — do not edit manually\nexport const AUDIO_MAP = ${JSON.stringify(audioMap, null, 2)};\n`;
  fs.writeFileSync(mapPath, content);
  console.log(`\n✅  audioMap.js written to src/utils/audioMap.js`);
}

main().catch(console.error);
