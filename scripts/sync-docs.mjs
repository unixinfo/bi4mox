import fs from 'node:fs';
import path from 'node:path';

const src = path.resolve('docs/.vitepress/dist');
const dst = path.resolve('docs');

if (!fs.existsSync(path.join(src, 'index.html'))) {
  console.error('Build output not found:', src);
  process.exit(1);
}

for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
  fs.cpSync(path.join(src, entry.name), path.join(dst, entry.name), {
    recursive: true,
    force: true,
  });
}

console.log('Synced build output:', src, '->', dst);
