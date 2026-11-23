/*
  Builds the final, outlined Flowtech logos and favicons from the Sora font.
  Run with:  npm run logos

  Output:
    public/brand/flowtech-logo-white.svg   wordmark for dark backgrounds
    public/brand/flowtech-logo-black.svg   wordmark for light backgrounds
    public/brand/flowtech-icon.svg         app/social icon (FL/OW square)
    public/favicon.svg, favicon-16.png, favicon-32.png,
    public/apple-touch-icon.png (180), public/icon-512.png

  Geometry follows the approved references in /logo and BRAND.md §3.
*/
import fs from 'node:fs';
import path from 'node:path';
import opentype from 'opentype.js';
import sharp from 'sharp';

const ROOT = path.resolve(import.meta.dirname, '..');
const FONT_DIR = path.join(ROOT, 'node_modules/@fontsource/sora/files');
const OUT_BRAND = path.join(ROOT, 'public/brand');
const OUT_PUBLIC = path.join(ROOT, 'public');

const COLORS = { ink: '#0E0F11', white: '#FFFFFF', red: '#E5322D' };

const loadFont = (weight) => {
  const buf = fs.readFileSync(path.join(FONT_DIR, `sora-latin-${weight}-normal.woff`));
  return opentype.parse(buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength));
};
const bold = loadFont(700);
const light = loadFont(300);

const r = (n) => Math.round(n * 100) / 100;

/* Lay out a run of text with kerning + tracking. Returns paths and the x where it ends. */
function layoutRun(font, text, x, baseline, size, tracking) {
  const scale = size / font.unitsPerEm;
  const glyphs = font.stringToGlyphs(text);
  const paths = [];
  glyphs.forEach((g, i) => {
    paths.push(g.getPath(x, baseline, size));
    x += g.advanceWidth * scale + tracking;
    if (i < glyphs.length - 1) x += font.getKerningValue(g, glyphs[i + 1]) * scale;
  });
  return { paths, endX: x };
}

const toD = (paths) => paths.map((p) => p.toPathData(2)).join('');

function bbox(paths) {
  let x1 = Infinity, y1 = Infinity, x2 = -Infinity, y2 = -Infinity;
  for (const p of paths) {
    const b = p.getBoundingBox();
    x1 = Math.min(x1, b.x1); y1 = Math.min(y1, b.y1);
    x2 = Math.max(x2, b.x2); y2 = Math.max(y2, b.y2);
  }
  return { x1, y1, x2, y2 };
}

/* ---------- Wordmark: FLOW (700) + tech (300) + red tally dot ---------- */
function buildWordmark(fill) {
  const size = 100;              // design size; the SVG scales freely
  const tracking = -0.01 * size; // −1% tracking
  const baseline = 0;

  const flow = layoutRun(bold, 'FLOW', 0, baseline, size, tracking);
  const tech = layoutRun(light, 'tech', flow.endX, baseline, size, tracking);
  const letters = [...flow.paths, ...tech.paths];
  const box = bbox(letters);

  // Dot: same proportions as the approved reference (Ø ≈ 0.28 em),
  // top aligned with the top of the capitals, small gap after the "h".
  const capTop = baseline - (bold.tables.os2.sCapHeight / bold.unitsPerEm) * size;
  const dotR = 0.139 * size;
  const gap = 0.12 * size;
  const hRight = bbox([tech.paths.at(-1)]).x2;
  const cx = hRight + gap + dotR;
  const cy = capTop + dotR;

  const minX = box.x1;
  const minY = Math.min(box.y1, cy - dotR);
  const maxX = cx + dotR;
  const maxY = box.y2;
  const w = maxX - minX;
  const h = maxY - minY;

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${r(minX)} ${r(minY)} ${r(w)} ${r(h)}" width="${r(w)}" height="${r(h)}" role="img" aria-labelledby="t">
<title id="t">Flowtech</title>
<path fill="${fill}" d="${toD(letters)}"/>
<circle cx="${r(cx)}" cy="${r(cy)}" r="${r(dotR)}" fill="${COLORS.red}"/>
</svg>
`;
}

/* ---------- Icon: Ink rounded square, FL / OW in white, red dot ---------- */
function buildIcon({ rounded = true } = {}) {
  const size = 128;
  const scale = size / bold.unitsPerEm;
  // Same positions as the reference: letters centred on x = 196 / 316, baselines 236 / 380.
  const place = (ch, cx, baseline) => {
    const g = bold.charToGlyph(ch);
    return g.getPath(cx - (g.advanceWidth * scale) / 2, baseline, size);
  };
  const letters = [
    place('F', 196, 236), place('L', 316, 236),
    place('O', 196, 380), place('W', 316, 380),
  ];
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="512" height="512" role="img" aria-labelledby="t">
<title id="t">Flowtech</title>
<rect width="512" height="512"${rounded ? ' rx="112"' : ''} fill="${COLORS.ink}"/>
<path fill="${COLORS.white}" d="${toD(letters)}"/>
<circle cx="418" cy="94" r="30" fill="${COLORS.red}"/>
</svg>
`;
}

/* ---------- Write files ---------- */
fs.mkdirSync(OUT_BRAND, { recursive: true });

const white = buildWordmark(COLORS.white);
const black = buildWordmark(COLORS.ink);
const icon = buildIcon();
const iconSquare = buildIcon({ rounded: false }); // iOS rounds the corners itself

fs.writeFileSync(path.join(OUT_BRAND, 'flowtech-logo-white.svg'), white);
fs.writeFileSync(path.join(OUT_BRAND, 'flowtech-logo-black.svg'), black);
fs.writeFileSync(path.join(OUT_BRAND, 'flowtech-icon.svg'), icon);
fs.writeFileSync(path.join(OUT_PUBLIC, 'favicon.svg'), icon);

const png = (svg, px, file) =>
  sharp(Buffer.from(svg), { density: 72 * (px / 512) * 4 })
    .resize(px, px)
    .png()
    .toFile(path.join(OUT_PUBLIC, file));

await Promise.all([
  png(icon, 16, 'favicon-16.png'),
  png(icon, 32, 'favicon-32.png'),
  png(iconSquare, 180, 'apple-touch-icon.png'),
  png(icon, 512, 'icon-512.png'),
]);

console.log('Logos and favicons written to public/ and public/brand/');
