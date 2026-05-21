#!/usr/bin/env node
const sharp = require('sharp');
const glob = require('glob');
const path = require('path');

const mapping = {
  'ai-polaroid.svg': 900,
  'ai-community-1.svg': 800,
  'ai-community-2.svg': 800,
  'ai-community-3.svg': 800
};

glob('assets/images/*.svg', (err, files) => {
  if (err) {
    console.error('glob error', err);
    process.exit(1);
  }
  if (!files.length) {
    console.log('No SVG files found in assets/images');
    return;
  }

  (async () => {
    for (const file of files) {
      try {
        const base = path.basename(file);
        const out = path.join(path.dirname(file), base.replace(/\.svg$/i, '.png'));
        const width = mapping[base] || 800;
        console.log(`Converting ${file} → ${out} (${width}px)`);
        await sharp(file)
          .resize({ width })
          .png({ quality: 90 })
          .toFile(out);
        console.log(`Wrote ${out}`);
      } catch (e) {
        console.error('Conversion failed for', file, e.message || e);
      }
    }
    console.log('Conversions complete');
  })();
});
