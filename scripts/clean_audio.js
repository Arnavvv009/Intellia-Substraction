/**
 * Remove orphaned .mp3 files not referenced in audioMap.js
 * Run: node scripts/clean_audio.js
 */

import fs   from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const AUDIO_DIR = path.join(__dirname, '..', 'public', 'assets', 'audio');
const MAP_PATH  = path.join(__dirname, '..', 'src', 'utils', 'audioMap.js');

if (!fs.existsSync(MAP_PATH)) {
  console.log('audioMap.js not found — nothing to clean.');
  process.exit(0);
}

const mapContent = fs.readFileSync(MAP_PATH, 'utf8');
const referenced = new Set(
  [...mapContent.matchAll(/\/assets\/audio\/([^"]+\.mp3)/g)].map(m => m[1])
);

const files = fs.readdirSync(AUDIO_DIR).filter(f => f.endsWith('.mp3'));
let removed = 0;

for (const file of files) {
  if (!referenced.has(file)) {
    fs.unlinkSync(path.join(AUDIO_DIR, file));
    console.log(`  🗑  removed: ${file}`);
    removed++;
  }
}

console.log(`\n✅  Cleaned ${removed} orphaned file(s).`);
