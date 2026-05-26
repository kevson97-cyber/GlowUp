const sharp = require("sharp");
const path = require("path");

const sizes = [
  { size: 192, file: "icon-192.png" },
  { size: 512, file: "icon-512.png" },
  { size: 180, file: "icon-180.png" }, // apple-touch-icon
];

async function makeIcon(size, file) {
  const svg = Buffer.from(`
    <svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#FF3D7F"/>
          <stop offset="100%" stop-color="#FF7043"/>
        </linearGradient>
      </defs>
      <rect width="${size}" height="${size}" rx="${Math.round(size * 0.22)}" fill="url(#g)"/>
      <text
        x="50%" y="54%"
        font-size="${Math.round(size * 0.48)}"
        text-anchor="middle"
        dominant-baseline="middle"
        fill="white"
        font-family="serif"
      >✨</text>
    </svg>
  `);

  const outPath = path.join(__dirname, "..", "public", file);
  try {
    await sharp(svg).png().toFile(outPath);
    console.log(`✓ ${file}`);
  } catch {
    // SVG rendering unavailable — fall back to solid pink square
    await sharp({
      create: { width: size, height: size, channels: 4, background: { r: 255, g: 61, b: 127, alpha: 1 } },
    })
      .png()
      .toFile(outPath);
    console.log(`✓ ${file} (solid fallback)`);
  }
}

(async () => {
  for (const { size, file } of sizes) {
    await makeIcon(size, file);
  }
  console.log("Done.");
})();
