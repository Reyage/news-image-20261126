// News image entry: the finished 1024x1024 infographic lives next to this
// file as entry.png. Running this program writes that same image to the
// grader's output folder (/output, or MAKEFUN_OUTPUT_DIR when set locally).
import { copyFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
copyFileSync(join(here, 'entry.png'), join(outDir, 'entry.png'));
