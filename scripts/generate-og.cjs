// Genera public/og-image.png, la imagen que muestra LinkedIn al compartir el enlace.
// Uso: node scripts/generate-og.cjs
const sharp = require("sharp");
const path = require("path");
const root = path.join(__dirname, "..");

const text = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg" font-family="Helvetica Neue, Arial, sans-serif">
  <g font-size="62" font-weight="700" fill="#14211c" letter-spacing="-1.5">
    <text x="64" y="196">Jose Ignacio</text>
    <text x="64" y="266">Esteban</text>
    <text x="64" y="336">González</text>
  </g>
  <g font-size="33" font-weight="500" fill="#0b5d46">
    <text x="64" y="408">Data Engineer</text>
    <text x="64" y="450">y Software Engineer</text>
  </g>
</svg>`;

(async () => {
  const w = 900, h = 510;
  const mask = Buffer.from(`<svg width="${w}" height="${h}"><rect width="${w + 40}" height="${h}" rx="14"/></svg>`);
  const shot = await sharp(path.join(root, "src/assets/proyectos/planobra.webp"))
    .resize(w, h, { fit: "cover", position: "left top" })
    .composite([{ input: mask, blend: "dest-in" }])
    .png()
    .toBuffer();
  const visible = await sharp(shot).extract({ left: 0, top: 0, width: 680, height: h }).toBuffer();
  await sharp({ create: { width: 1200, height: 630, channels: 3, background: "#e9f2ee" } })
    .composite([{ input: visible, left: 520, top: 60 }, { input: Buffer.from(text), left: 0, top: 0 }])
    .png({ palette: true })
    .toFile(path.join(root, "public/og-image.png"));
  console.log("public/og-image.png generada (1200×630)");
})();
