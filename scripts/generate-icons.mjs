import fs from 'node:fs/promises';
import path from 'node:path';
import zlib from 'node:zlib';

const ROOT = path.resolve(import.meta.dirname, '..');
const ICONS_DIR = path.join(ROOT, 'public', 'icons');

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c ^= buf[i];
    for (let k = 0; k < 8; k++) {
      c = (c >>> 1) ^ (c & 1 ? 0xedb88320 : 0);
    }
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const typeBuf = Buffer.from(type, 'ascii');
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])), 0);
  return Buffer.concat([len, typeBuf, data, crcBuf]);
}

function encodePng(width, height, rgba) {
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const stride = width * 4 + 1;
  const raw = Buffer.alloc(stride * height);
  for (let y = 0; y < height; y++) {
    raw[y * stride] = 0; // filter none
    rgba.copy(raw, y * stride + 1, y * width * 4, (y + 1) * width * 4);
  }
  const compressed = zlib.deflateSync(raw, { level: 9 });
  return Buffer.concat([
    signature,
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', compressed),
    pngChunk('IEND', Buffer.alloc(0)),
  ]);
}

function distToSegment(px, py, x1, y1, x2, y2) {
  const dx = x2 - x1;
  const dy = y2 - y1;
  const lenSq = dx * dx + dy * dy;
  if (lenSq === 0) return Math.hypot(px - x1, py - y1);
  let t = ((px - x1) * dx + (py - y1) * dy) / lenSq;
  t = Math.max(0, Math.min(1, t));
  return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
}

function distToCircleRing(px, py, cx, cy, r) {
  return Math.abs(Math.hypot(px - cx, py - cy) - r);
}

function distToRoundedRect(px, py, x, y, w, h, r) {
  const cx = Math.max(x + r, Math.min(px, x + w - r));
  const cy = Math.max(y + r, Math.min(py, y + h - r));
  const dx = Math.max(0, Math.abs(px - cx));
  const dy = Math.max(0, Math.abs(py - cy));
  return Math.hypot(dx, dy) - r;
}

// Strokes for "한" in normalized 0..100 coordinates
const HAN_SEGMENTS = [
  // ㅎ top dot/short bar
  [33, 22, 33, 27],
  // ㅎ horizontal bar
  [18, 33, 48, 33],
  // ㅏ vertical
  [65, 20, 65, 60],
  // ㅏ tick
  [65, 39, 80, 39],
  // ㄴ vertical
  [27, 63, 27, 81],
  // ㄴ horizontal
  [27, 81, 74, 81],
];

function sampleIconPixel(nx, ny) {
  // nx, ny in 0..100
  const bgDist = distToRoundedRect(nx, ny, 0, 0, 100, 100, 22);
  if (bgDist > 0.6) {
    return [0, 0, 0, 0];
  }

  // Indigo gradient background
  const t = (nx + ny) / 200;
  let r = Math.round(30 + (21 - 30) * t);
  let g = Math.round(58 + (40 - 58) * t);
  let b = Math.round(95 + (66 - 95) * t);
  const a = bgDist < -0.5 ? 255 : Math.round(255 * Math.max(0, Math.min(1, 0.5 - bgDist)));

  // Coral accent dot top-right
  const dotDist = Math.hypot(nx - 79, ny - 21) - 8.5;
  if (dotDist < 0.8) {
    const cov = Math.max(0, Math.min(1, 0.8 - dotDist));
    r = Math.round(r * (1 - cov) + 225 * cov);
    g = Math.round(g * (1 - cov) + 75 * cov);
    b = Math.round(b * (1 - cov) + 63 * cov);
  }

  // White strokes for 한
  let minStrokeDist = distToCircleRing(nx, ny, 33, 47, 10.5);
  for (const [x1, y1, x2, y2] of HAN_SEGMENTS) {
    const d = distToSegment(nx, ny, x1, y1, x2, y2);
    if (d < minStrokeDist) minStrokeDist = d;
  }

  const halfWidth = 3.6;
  const strokeEdge = minStrokeDist - halfWidth;
  if (strokeEdge < 0.8) {
    const cov = Math.max(0, Math.min(1, 0.8 - strokeEdge));
    r = Math.round(r * (1 - cov) + 250 * cov);
    g = Math.round(g * (1 - cov) + 247 * cov);
    b = Math.round(b * (1 - cov) + 242 * cov);
  }

  return [r, g, b, a];
}

function renderIcon(size) {
  const buf = Buffer.alloc(size * size * 4);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      // 2x2 supersampling for smooth anti-aliasing
      let sr = 0, sg = 0, sb = 0, sa = 0;
      for (const oy of [0.25, 0.75]) {
        for (const ox of [0.25, 0.75]) {
          const [pr, pg, pb, pa] = sampleIconPixel(((x + ox) / size) * 100, ((y + oy) / size) * 100);
          sr += pr;
          sg += pg;
          sb += pb;
          sa += pa;
        }
      }
      const idx = (y * size + x) * 4;
      buf[idx] = Math.round(sr / 4);
      buf[idx + 1] = Math.round(sg / 4);
      buf[idx + 2] = Math.round(sb / 4);
      buf[idx + 3] = Math.round(sa / 4);
    }
  }
  return encodePng(size, size, buf);
}

async function main() {
  await fs.mkdir(ICONS_DIR, { recursive: true });
  const targets = [
    { name: 'icon-512.png', size: 512 },
    { name: 'icon-192.png', size: 192 },
    { name: 'apple-touch-icon-180.png', size: 180 },
  ];
  for (const t of targets) {
    const png = renderIcon(t.size);
    await fs.writeFile(path.join(ICONS_DIR, t.name), png);
    console.log(`Generated ${t.name} (${t.size}x${t.size}, ${png.length} bytes)`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
