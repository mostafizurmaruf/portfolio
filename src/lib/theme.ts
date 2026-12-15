/** Builds the site's whole accent palette from one brand color. Safe on server and client. */

export const defaultBrandColor = '#2B004F';

type Lch = { l: number; c: number; h: number };

const toLinear = (v: number) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
const toGamma = (v: number) => (v <= 0.0031308 ? v * 12.92 : 1.055 * v ** (1 / 2.4) - 0.055);

const linearRgb = (hex: string) =>
  [1, 3, 5].map((i) => toLinear(parseInt(hex.slice(i, i + 2), 16) / 255));

function hexToLch(hex: string): Lch {
  const [r, g, b] = linearRgb(hex);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return {
    l: 0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    c: Math.hypot(A, B),
    h: ((Math.atan2(B, A) * 180) / Math.PI + 360) % 360,
  };
}

function lchToLinear({ l, c, h }: Lch): number[] {
  const a = c * Math.cos((h * Math.PI) / 180);
  const b = c * Math.sin((h * Math.PI) / 180);
  const L = (l + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const M = (l - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const S = (l - 0.0894841775 * a - 1.291485548 * b) ** 3;
  return [
    4.0767416621 * L - 3.3077115913 * M + 0.2309699292 * S,
    -1.2684380046 * L + 2.6097574011 * M - 0.3413193965 * S,
    -0.0041960863 * L - 0.7034186147 * M + 1.707614701 * S,
  ];
}

function lchToHex(lch: Lch): string {
  return `#${lchToLinear(lch)
    .map((v) => Math.round(toGamma(Math.min(1, Math.max(0, v))) * 255).toString(16).padStart(2, '0'))
    .join('')}`;
}

/** Not every hue can be vivid at every lightness; ease off until it fits the screen, so the hue never shifts. */
function fitted(lch: Lch): string {
  const out = { ...lch };
  while (out.c > 0.005 && lchToLinear(out).some((v) => v < -0.001 || v > 1.001)) out.c -= 0.005;
  return lchToHex(out);
}

function contrastWithWhite(hex: string) {
  const [r, g, b] = linearRgb(hex);
  return 1.05 / (0.2126 * r + 0.7152 * g + 0.0722 * b + 0.05);
}

/** The brand color itself, darkened only if white button text would be hard to read on it (WCAG AA). */
export function readableBrand(hex: string): string {
  const lch = hexToLch(hex);
  let out = hex;
  while (contrastWithWhite(out) < 4.5) {
    lch.l -= 0.01;
    out = lchToHex(lch);
  }
  return out;
}

// Fixed lightness for the tints, so accents stay readable on both the white and
// the near-black sections no matter how dark the brand color is.
const tints = { 50: [0.969, 0.016], 100: [0.943, 0.029], 200: [0.894, 0.057], 300: [0.811, 0.111], 400: [0.702, 0.183] } as const;

/** Shade → hex. 600 is the main brand shade. */
export function buildPalette(brand: string): Record<number, string> {
  const base = readableBrand(brand);
  const { l, c, h } = hexToLch(base);
  // How colorful the brand is for its lightness (0 = gray, 1 = vivid)
  const vivid = l > 0 ? Math.min(1, c / l / 0.52) : 0;

  const palette: Record<number, string> = {};
  for (const [shade, [tl, tc]] of Object.entries(tints)) {
    palette[Number(shade)] = lchToHex({ l: tl, c: tc * vivid, h });
  }
  palette[500] = lchToHex({ l: l + (0.702 - l) * 0.35, c: c + (0.183 * vivid - c) * 0.35, h });
  palette[600] = base;
  // Hover shade: darker, or slightly lighter when the brand is already almost black
  palette[700] = lchToHex({ l: l < 0.3 ? l + 0.07 : l * 0.88, c, h });
  palette[900] = lchToHex({ l: l * 0.75, c: c * 0.75, h });
  return palette;
}

// Same lightness and colorfulness as the site's original purple headline
const brights = { 500: [0.606, 0.25], 600: [0.541, 0.281], 700: [0.491, 0.27] } as const;

/** Vivid shades in the brand's hue that stay bright even when the brand color is very dark. */
export function buildBright(brand: string): Record<number, string> {
  const { l, c, h } = hexToLch(brand);
  const vivid = l > 0 ? Math.min(1, c / l / 0.52) : 0;
  return Object.fromEntries(
    Object.entries(brights).map(([shade, [bl, bc]]) => {
      return [shade, fitted({ l: bl, c: bc * vivid, h })];
    }),
  );
}

/**
 * Brand shades for dark mode. A very dark brand color would vanish on a dark page, so
 * buttons and panels are lifted to a visible lightness; white text still reads on them.
 */
function buildDarkShades(brand: string): Record<number, string> {
  const base = hexToLch(readableBrand(brand));
  const vivid = base.l > 0 ? Math.min(1, base.c / base.l / 0.52) : 0;
  const shade = (l: number) => fitted({ l, c: Math.max(base.c, 0.2 * vivid), h: base.h });
  const l = Math.max(base.l, 0.4);
  return { 500: shade(Math.max(base.l, 0.48)), 600: shade(l), 700: shade(Math.max(base.l - 0.04, 0.46)) };
}

/** CSS variables that override Tailwind's violet and indigo, the site's accent classes. */
export function themeVars(brand: string): Record<string, string> {
  return Object.fromEntries([
    ...Object.entries(buildPalette(brand)).flatMap(([shade, hex]) => [
      [`--color-violet-${shade}`, hex],
      [`--color-indigo-${shade}`, hex],
    ]),
    ...Object.entries(buildDarkShades(brand)).map(([shade, hex]) => [`--brand-dark-${shade}`, hex]),
    ...Object.entries(buildBright(brand)).map(([shade, hex]) => [`--color-bright-${shade}`, hex]),
  ]);
}
