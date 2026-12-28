// Genera public/og-image.png. Uso: node scripts/generate-og.cjs
// DIN Condensed y Helvetica Neue vienen con macOS; en otro sistema se usarán las alternativas.
const sharp = require("sharp");
const path = require("path");

const x = (year) => 80 + (year - 2017) * 104;
const bars = [
  [2017.67, 2022.42], [2022.25, 2025.42], [2022.42, 2027], [2024.67, 2025.5], [2025.67, 2026.42],
];
const milestones = [2022.92, 2025.42, 2026.42, 2026.67, 2026.75];

const svg = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="630" fill="#12408f"/>
  <g font-family="DIN Condensed, Barlow Condensed, Arial Narrow, sans-serif" font-size="124" font-weight="700" fill="#fff">
    <text x="76" y="158">Jose Ignacio</text>
    <text x="76" y="268">Esteban González</text>
  </g>
  <text x="80" y="326" font-family="Helvetica Neue, Arial, sans-serif" font-size="34" fill="#cfdef7">Data Engineer &amp; Data Scientist</text>
  ${Array.from({ length: 11 }, (_, i) => `<rect x="${x(2017 + i)}" y="390" width="1" height="190" fill="#fff" opacity=".25"/>`).join("")}
  <rect x="80" y="390" width="1040" height="2" fill="#fff"/>
  ${bars.map(([a, b], i) => `<rect x="${x(a)}" y="${408 + i * 28}" width="${x(b) - x(a)}" height="15" fill="#fff"/>`).join("")}
  ${milestones.map((m) => `<rect x="-8" y="-8" width="16" height="16" fill="#ffc93c" transform="translate(${x(m)} 562) rotate(45)"/>`).join("")}
</svg>`;

sharp(Buffer.from(svg))
  .png()
  .toFile(path.join(__dirname, "../public/og-image.png"))
  .then(() => console.log("public/og-image.png generada (1200×630)"))
  .catch((err) => { console.error(err); process.exit(1); });
