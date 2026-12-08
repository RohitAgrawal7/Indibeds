/** Cloth-study style SVG as a data URI — no external photos required. */
export function clothStudyUri(hex: string, label: string, wide = false): string {
  const w = wide ? 1600 : 640;
  const h = wide ? 1000 : 640;
  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img">
  <defs>
    <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${hex}"/>
      <stop offset="100%" stop-color="#270f05" stop-opacity="0.35"/>
    </linearGradient>
    <pattern id="p" width="28" height="28" patternUnits="userSpaceOnUse">
      <path d="M0 28L28 0M-7 7L7 -7M21 35L35 21" stroke="#fffaf4" stroke-opacity="0.12" stroke-width="1"/>
    </pattern>
  </defs>
  <rect width="${w}" height="${h}" fill="url(#g)"/>
  <rect width="${w}" height="${h}" fill="url(#p)"/>
  <rect x="${w * 0.12}" y="${h * 0.42}" width="${w * 0.76}" height="${h * 0.28}" rx="4" fill="#fffaf4" fill-opacity="0.14"/>
  <text x="50%" y="58%" text-anchor="middle" fill="#fffaf4" font-family="Georgia, serif" font-size="${wide ? 42 : 28}" opacity="0.9">${label}</text>
</svg>`.trim();
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
