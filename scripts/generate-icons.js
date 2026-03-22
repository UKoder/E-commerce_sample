const fs = require('fs');
const path = require('path');

// Simple PNG generation using raw bitmap data
function createPNG(width, height, color) {
  // PNG signature
  const signature = Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]);
  
  // IHDR chunk
  const ihdrData = Buffer.alloc(13);
  ihdrData.writeUInt32BE(width, 0);
  ihdrData.writeUInt32BE(height, 4);
  ihdrData.writeUInt8(8, 8); // bit depth
  ihdrData.writeUInt8(2, 9); // color type (RGB)
  ihdrData.writeUInt8(0, 10); // compression
  ihdrData.writeUInt8(0, 11); // filter
  ihdrData.writeUInt8(0, 12); // interlace
  
  const ihdrChunk = createChunk('IHDR', ihdrData);
  
  // IDAT chunk (compressed image data)
  const rowSize = width * 3 + 1; // 3 bytes per pixel + 1 filter byte
  const imageData = Buffer.alloc(rowSize * height);
  
  for (let y = 0; y < height; y++) {
    imageData[y * rowSize] = 0; // filter type: none
    for (let x = 0; x < width; x++) {
      const idx = y * rowSize + 1 + x * 3;
      imageData[idx] = color.r;
      imageData[idx + 1] = color.g;
      imageData[idx + 2] = color.b;
    }
  }
  
  const compressed = require('zlib').deflateSync(imageData);
  const idatChunk = createChunk('IDAT', compressed);
  
  // IEND chunk
  const iendChunk = createChunk('IEND', Buffer.alloc(0));
  
  return Buffer.concat([signature, ihdrChunk, idatChunk, iendChunk]);
}

function createChunk(type, data) {
  const chunk = Buffer.alloc(4 + 4 + data.length + 4);
  chunk.writeUInt32BE(data.length, 0);
  chunk.write(type, 4, 4, 'ascii');
  data.copy(chunk, 8);
  const crc = require('zlib').crc32(chunk.slice(4, 8 + data.length));
  chunk.writeUInt32BE(crc, 8 + data.length);
  return chunk;
}

const publicDir = path.join(__dirname, '../public');

// Generate icons
const sizes = [192, 256, 384, 512];
const primaryColor = { r: 10, g: 10, b: 10 }; // Dark background
const accentColor = { r: 59, g: 130, b: 246 }; // Blue accent

sizes.forEach(size => {
  const png = createPNG(size, size, primaryColor);
  fs.writeFileSync(path.join(publicDir, `icon-${size}x${size}.png`), png);
  console.log(`Created icon-${size}x${size}.png`);
});

// Create a simple maskable version (with padding)
function createMaskablePNG(size) {
  const padding = Math.floor(size * 0.1); // 10% padding
  const innerSize = size - padding * 2;
  
  const signature = Buffer.from([0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A]);
  
  const ihdrData = Buffer.alloc(13);
  ihdrData.writeUInt32BE(size, 0);
  ihdrData.writeUInt32BE(size, 4);
  ihdrData.writeUInt8(8, 8);
  ihdrData.writeUInt8(2, 9);
  ihdrData.writeUInt8(0, 10);
  ihdrData.writeUInt8(0, 11);
  ihdrData.writeUInt8(0, 12);
  
  const ihdrChunk = createChunk('IHDR', ihdrData);
  
  const rowSize = size * 3 + 1;
  const imageData = Buffer.alloc(rowSize * size);
  
  for (let y = 0; y < size; y++) {
    imageData[y * rowSize] = 0;
    for (let x = 0; x < size; x++) {
      const idx = y * rowSize + 1 + x * 3;
      const inCircle = Math.pow(x - size/2, 2) + Math.pow(y - size/2, 2) <= Math.pow(size/2 - padding, 2);
      if (inCircle) {
        imageData[idx] = 59;
        imageData[idx + 1] = 130;
        imageData[idx + 2] = 246;
      } else {
        imageData[idx] = 10;
        imageData[idx + 1] = 10;
        imageData[idx + 2] = 10;
      }
    }
  }
  
  const compressed = require('zlib').deflateSync(imageData);
  const idatChunk = createChunk('IDAT', compressed);
  const iendChunk = createChunk('IEND', Buffer.alloc(0));
  
  return Buffer.concat([signature, ihdrChunk, idatChunk, iendChunk]);
}

console.log('PWA icons generated successfully!');
