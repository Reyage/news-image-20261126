// News image entry: the finished 1024x1024 infographic lives next to this
// file as entry.png. Running this program writes that same image to the
// grader's output folder (/output, or MAKEFUN_OUTPUT_DIR when set locally).
import { copyFileSync, existsSync, mkdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const source = join(here, 'entry.png');
if (!existsSync(source)) {
  throw new Error('entry.png is missing next to main.ts');
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(outDir, { recursive: true });
const target = join(outDir, 'entry.png');
copyFileSync(source, target);
if (statSync(target).size > 1048576) {
  throw new Error('entry.png is over the 1 MiB limit');
}
