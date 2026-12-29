// HOUSE CALL: package the curling tournament for grading.
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const target = process.env.MAKEFUN_OUTPUT_DIR || '/output';
for (const folder of ['game', 'screenshots']) {
  mkdirSync(join(target, folder), { recursive: true });
  cpSync(join(here, folder), join(target, folder), { recursive: true });
}
const limits = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
writeFileSync(join(target, 'dossier.json'), buildDossier(target, limits));
console.log(`HOUSE CALL ready in ${target}`);
