import { Buffer } from 'node:buffer';
import { mkdir, readdir } from 'node:fs/promises';
import { basename } from 'node:path';
import sharp from 'sharp';

// The viewer reads PNG and JPEG files. Reuse the site's WebP artwork for both themes.
const output = 'public/design-kit/artwork';
await mkdir(output, { recursive: true });

// Match the card masks in app/site.css, including the space for React Use statistics.
function cardMask(size, reactuse) {
  const angle = (25 * Math.PI) / 180;
  const horizontal = Math.cos(angle);
  const vertical = Math.sin(angle);
  const clamp = (value) => Math.min(1, Math.max(0, value));
  const mask = Buffer.alloc(size * size * 4, 255);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const position = (x * horizontal + y * vertical) / (size * (horizontal + vertical));
      const fade = clamp((position - 0.08) / 0.67);
      const bottom = reactuse ? clamp((0.78 - y / size) / 0.3) : 1;
      mask[(y * size + x) * 4 + 3] = Math.round(255 * fade * bottom);
    }
  }
  return { input: mask, raw: { width: size, height: size, channels: 4 }, blend: 'dest-in' };
}

for (const file of await readdir('public/artwork')) {
  if (!file.endsWith('.webp')) continue;

  const name = basename(file, '.webp');
  const artwork = sharp(`public/artwork/${file}`);
  const { width } = await artwork.metadata();
  const mask = cardMask(width, name === 'reactuse');
  for (const theme of ['dark', 'light']) {
    const image = artwork.clone().png({ palette: true });
    if (theme === 'light') image.negate({ alpha: false });
    if (name === 'design') await image.clone().toFile(`${output}/wave-${theme}.png`);
    await image.composite([mask]).toFile(`${output}/${name}-${theme}.png`);
  }
}
