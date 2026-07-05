// Generate a simple 64x64 PNG icon for Focus Guardian AI
const fs = require('fs');
const path = require('path');

const size = 64;
// Minimal PNG: blue/purple gradient square
// Using a simple valid PNG with gradient colors
const { createCanvas } = (() => {
  try {
    return require('canvas');
  } catch {
    return null;
  }
})();

if (createCanvas) {
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');
  const gradient = ctx.createLinearGradient(0, 0, size, size);
  gradient.addColorStop(0, '#00d4ff');
  gradient.addColorStop(0.5, '#7c3aed');
  gradient.addColorStop(1, '#ec4899');
  ctx.fillStyle = gradient;
  ctx.beginPath();
  ctx.roundRect(0, 0, size, size, 12);
  ctx.fill();
  const buf = canvas.toBuffer('image/png');
  fs.writeFileSync(path.join(__dirname, '..', 'public', 'icon.png'), buf);
  console.log('Generated icon.png');
} else {
  // Fallback: create a minimal valid 1x1 PNG as placeholder
  // PNG: 64x64 RGBA simple blue square
  const width = 64, height = 64;
  const rawData = Buffer.alloc(width * height * 4);
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const i = (y * width + x) * 4;
      const r = Math.min(255, Math.floor(0 + x * 3));
      const g = Math.min(255, Math.floor(200 + y * 0.5));
      const b = Math.min(255, Math.floor(255 - x * 2));
      rawData[i] = r;
      rawData[i+1] = g;
      rawData[i+2] = b;
      rawData[i+3] = 255;
    }
  }
  // Write as raw PNG using minimal PNG encoder
  // For simplicity, just create a base64 inline icon in main.js instead
  console.log('canvas module not available - will use inline icon in main.js');
  process.exit(0);
}
