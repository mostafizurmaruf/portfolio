/**
 * Cover image generation with headless Chrome (no npm dependencies).
 *
 * - screenshot: captures a live site at desktop (1600×1000) or phone (430×932) size
 * - designed:   renders a branded cover (title, category, tagline, tech) in the
 *               site's dark / violet look, coloured by a hue derived from the title
 *
 * Desktop covers are 16:10 and keep content inside the area that survives both
 * the 4:3 card crop and the 21:10 detail-page crop.
 */
import { execFile } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const SIZES = { desktop: [1600, 1000], mobile: [430, 932] };
const MOBILE_UA =
  'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1';

export const COVER_DIR = join(tmpdir(), 'portfolio-covers');

function chromePath() {
  const candidates = [
    process.env.CHROME_PATH,
    '/usr/bin/google-chrome',
    '/usr/bin/google-chrome-stable',
    '/usr/bin/chromium',
    '/usr/bin/chromium-browser',
    '/snap/bin/chromium',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe',
  ].filter(Boolean);
  const found = candidates.find((p) => existsSync(p));
  if (!found) throw new Error('Chrome not found. Install Google Chrome or set CHROME_PATH.');
  return found;
}

function shoot(url, [w, h], out, { mobile = false, waitMs = 6000 } = {}) {
  // A throwaway profile so it never touches (or waits on) the user's open Chrome.
  const profile = mkdtempSync(join(tmpdir(), 'cover-chrome-'));
  const args = [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--no-first-run',
    '--no-default-browser-check',
    '--mute-audio',
    `--user-data-dir=${profile}`,
    `--window-size=${w},${h}`,
    `--virtual-time-budget=${waitMs}`,
    `--screenshot=${out}`,
    ...(mobile ? [`--user-agent=${MOBILE_UA}`] : []),
    url,
  ];
  return new Promise((resolve, reject) => {
    execFile(chromePath(), args, { timeout: 90_000 }, (err, _stdout, stderr) => {
      rmSync(profile, { recursive: true, force: true });
      if (!existsSync(out) || statSync(out).size === 0) {
        return reject(new Error(`Chrome screenshot failed: ${err?.message ?? ''} ${stderr?.slice(-400) ?? ''}`));
      }
      resolve(out);
    });
  });
}

const esc = (s = '') =>
  String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

function hueOf(text) {
  let h = 0;
  for (const ch of text) h = (h * 31 + ch.codePointAt(0)) >>> 0;
  // Keep to the violet → blue → teal → pink families that sit well on the site.
  const hues = [262, 250, 280, 220, 195, 300, 330, 170];
  return hues[h % hues.length];
}

function designedHtml({ title, category, tagline, tech = [], device = 'desktop', hue }) {
  const [w, h] = SIZES[device];
  const mobile = device === 'mobile';
  const a = hue ?? hueOf(title);
  const b = (a + 40) % 360;
  const chips = tech
    .slice(0, mobile ? 4 : 6)
    .map((t) => `<span class="chip">${esc(t)}</span>`)
    .join('');
  const len = title.length;
  const titleSize = mobile ? (len > 18 ? 44 : 54) : len > 28 ? 84 : len > 16 ? 104 : 124;

  // A faint UI mock behind the text hints at "app" / "website" without being literal.
  const mock = mobile
    ? `<div class="mock m">
         <div class="bar"></div><div class="line w60"></div><div class="line w40"></div>
         <div class="grid2"><i></i><i></i><i></i><i></i></div>
         <div class="line w80"></div><div class="line w50"></div>
       </div>`
    : `<div class="mock d">
         <div class="top"><b></b><b></b><b></b><div class="url"></div></div>
         <div class="body">
           <div class="side"><div class="line w80"></div><div class="line w60"></div><div class="line w70"></div><div class="line w50"></div></div>
           <div class="main"><div class="hero"></div><div class="grid3"><i></i><i></i><i></i></div></div>
         </div>
       </div>`;

  return `<!doctype html><html><head><meta charset="utf-8"><style>
  *{margin:0;padding:0;box-sizing:border-box}
  html,body{width:${w}px;height:${h}px;overflow:hidden;background:#09090E}
  body{font-family:"Sora","Geist","Inter","Segoe UI","Noto Sans",system-ui,sans-serif;color:#fff;position:relative;
    -webkit-font-smoothing:antialiased}
  .glow{position:absolute;border-radius:50%;filter:blur(${mobile ? 80 : 140}px);opacity:.38}
  .g1{width:${mobile ? 380 : 900}px;height:${mobile ? 380 : 900}px;background:hsl(${a} 85% 55%);
      left:${mobile ? -120 : -160}px;top:${mobile ? -100 : -300}px}
  .g2{width:${mobile ? 320 : 760}px;height:${mobile ? 320 : 760}px;background:hsl(${b} 85% 50%);
      right:${mobile ? -140 : -200}px;bottom:${mobile ? -80 : -320}px;opacity:.4}
  .grid{position:absolute;inset:0;
    background-image:linear-gradient(rgba(255,255,255,.045) 1px,transparent 1px),
      linear-gradient(90deg,rgba(255,255,255,.045) 1px,transparent 1px);
    background-size:${mobile ? 36 : 64}px ${mobile ? 36 : 64}px;
    mask-image:radial-gradient(ellipse at center,#000 30%,transparent 75%)}
  .mock{position:absolute;border:1px solid rgba(255,255,255,.10);background:rgba(255,255,255,.035);
    backdrop-filter:blur(2px);opacity:.75}
  .mock .line{height:${mobile ? 9 : 12}px;border-radius:6px;background:rgba(255,255,255,.09);margin:${mobile ? 10 : 14}px 0}
  .w40{width:40%}.w50{width:50%}.w60{width:60%}.w70{width:70%}.w80{width:80%}
  .mock.d{width:980px;height:600px;right:-300px;top:260px;border-radius:22px;transform:rotate(-6deg)}
  .mock.d .top{height:48px;border-bottom:1px solid rgba(255,255,255,.08);display:flex;align-items:center;gap:9px;padding:0 20px}
  .mock.d .top b{width:12px;height:12px;border-radius:50%;background:rgba(255,255,255,.16)}
  .mock.d .url{margin-left:18px;height:20px;width:340px;border-radius:10px;background:rgba(255,255,255,.07)}
  .mock.d .body{display:flex;height:calc(100% - 48px)}
  .mock.d .side{width:210px;padding:16px 22px;border-right:1px solid rgba(255,255,255,.06)}
  .mock.d .main{flex:1;padding:28px}
  .mock.d .hero{height:190px;border-radius:16px;background:linear-gradient(120deg,hsl(${a} 70% 55%/.35),hsl(${b} 70% 50%/.15))}
  .grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:18px;margin-top:22px}
  .grid3 i,.grid2 i{display:block;height:150px;border-radius:14px;background:rgba(255,255,255,.06)}
  .mock.m{width:300px;height:620px;left:65px;top:320px;border-radius:40px;padding:56px 26px;opacity:.55}
  .mock.m .bar{position:absolute;top:16px;left:50%;width:90px;height:22px;margin-left:-45px;border-radius:12px;background:rgba(255,255,255,.1)}
  .grid2{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin:16px 0}
  .grid2 i{height:96px;background:linear-gradient(135deg,hsl(${a} 70% 55%/.30),rgba(255,255,255,.05))}
  .content{position:absolute;z-index:2;
    ${mobile ? 'left:34px;right:34px;top:96px;' : 'left:200px;top:50%;transform:translateY(-50%);width:820px;'}}
  .pill{display:inline-flex;align-items:center;gap:10px;padding:${mobile ? '7px 14px' : '10px 20px'};border-radius:999px;
    border:1px solid hsl(${a} 80% 70%/.35);background:hsl(${a} 80% 60%/.12);color:hsl(${a} 90% 82%);
    font-size:${mobile ? 12 : 17}px;font-weight:600;letter-spacing:.14em;text-transform:uppercase}
  .pill::before{content:"";width:${mobile ? 7 : 9}px;height:${mobile ? 7 : 9}px;border-radius:50%;background:hsl(${a} 90% 70%);
    box-shadow:0 0 14px hsl(${a} 90% 70%)}
  h1{font-size:${titleSize}px;line-height:1.02;font-weight:700;letter-spacing:-.035em;margin-top:${mobile ? 22 : 30}px;
    background:linear-gradient(180deg,#fff 30%,hsl(${a} 60% 85%));-webkit-background-clip:text;color:transparent}
  p{margin-top:${mobile ? 16 : 26}px;font-size:${mobile ? 17 : 30}px;line-height:1.4;color:rgba(255,255,255,.68);max-width:${mobile ? 340 : 640}px}
  .chips{display:flex;flex-wrap:wrap;gap:${mobile ? 8 : 12}px;margin-top:${mobile ? 22 : 40}px}
  .chip{padding:${mobile ? '6px 12px' : '10px 18px'};border-radius:12px;border:1px solid rgba(255,255,255,.12);
    background:rgba(255,255,255,.05);font-size:${mobile ? 13 : 20}px;color:rgba(255,255,255,.82);font-weight:500}
  </style></head><body>
  <div class="glow g1"></div><div class="glow g2"></div><div class="grid"></div>
  ${mock}
  <div class="content">
    ${category ? `<span class="pill">${esc(category)}</span>` : ''}
    <h1>${esc(title)}</h1>
    ${tagline ? `<p>${esc(tagline)}</p>` : ''}
    ${chips ? `<div class="chips">${chips}</div>` : ''}
  </div>
  </body></html>`;
}

/**
 * Generates a cover PNG and returns its local path.
 * style "screenshot" needs url; "designed" needs title.
 */
export async function generateCover({ style, url, title, category, tagline, tech, device = 'desktop', hue }) {
  const mobile = device === 'mobile';
  mkdirSync(COVER_DIR, { recursive: true });
  const name = `${(title || 'cover').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'cover'}-${Date.now()}`;
  const out = join(COVER_DIR, `${name}.png`);

  if (style === 'screenshot') {
    if (!/^https?:\/\//i.test(url ?? '')) throw new Error('A screenshot cover needs an http(s) url.');
    return shoot(url, SIZES[device], out, { mobile, waitMs: 8000 });
  }
  if (!title) throw new Error('A designed cover needs a title.');
  const html = join(COVER_DIR, `${name}.html`);
  writeFileSync(html, designedHtml({ title, category, tagline, tech, device, hue }));
  try {
    return await shoot(pathToFileURL(html).href, SIZES[device], out, { waitMs: 1500 });
  } finally {
    rmSync(html, { force: true });
  }
}
