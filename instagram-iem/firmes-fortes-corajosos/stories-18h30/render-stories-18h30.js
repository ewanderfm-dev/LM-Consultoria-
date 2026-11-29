// Série v2 — paletas e estilos variados por série. Gera PNGs 1080x1350.
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const S = __dirname;
const OUT = process.argv[2];
const ONLY = process.argv[3];
const img = f => 'file://' + path.join(S, 'img', f);
const f1 = f => 'file://' + path.join(S, 'fonts/package/files', f);
const f2 = (pkg, f) => 'file://' + path.join(S, 'fonts2', 'fontsource-' + pkg, 'package/files', f);

const base = `
@font-face{font-family:PF;src:url(${f1('playfair-display-latin-700-normal.woff2')});font-weight:700}
@font-face{font-family:PF;src:url(${f1('playfair-display-latin-700-italic.woff2')});font-weight:700;font-style:italic}
@font-face{font-family:PF;src:url(${f1('playfair-display-latin-400-italic.woff2')});font-weight:400;font-style:italic}
@font-face{font-family:Bebas;src:url(${f2('bebas-neue-5.3.0', 'bebas-neue-latin-400-normal.woff2')})}
@font-face{font-family:DMS;src:url(${f2('dm-serif-display-5.3.0', 'dm-serif-display-latin-400-normal.woff2')})}
@font-face{font-family:DMS;font-style:italic;src:url(${f2('dm-serif-display-5.3.0', 'dm-serif-display-latin-400-italic.woff2')})}
@font-face{font-family:Hand;src:url(${f2('caveat-5.3.0', 'caveat-latin-700-normal.woff2')})}
@font-face{font-family:Blk;src:url(${f2('archivo-black-5.3.0', 'archivo-black-latin-400-normal.woff2')})}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1920px;overflow:hidden;font-family:Inter,sans-serif}
.post{position:relative;width:1080px;height:1920px;overflow:hidden}
.abs{position:absolute}
.cover{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.bebas{font-family:Bebas;line-height:.86;letter-spacing:.01em}
.dms{font-family:DMS;line-height:1.05}
.pf{font-family:PF;font-weight:700;line-height:1.06}
.hand{font-family:Hand;line-height:1.05}
.blk{font-family:Blk;line-height:.95;letter-spacing:-.02em}
.cap{font-weight:700;letter-spacing:.28em;text-transform:uppercase;font-size:22px}
.txt{font-size:30px;line-height:1.45}
.duo{position:absolute;overflow:hidden}
.duo img{width:100%;height:100%;object-fit:cover;filter:grayscale(1) contrast(1.15);mix-blend-mode:multiply;display:block}
.duo::after{content:'';position:absolute;inset:0;background:var(--dk);mix-blend-mode:lighten}
`;
const sig = (c, pos = 'left:72px;bottom:64px') => `<div class="abs" style="${pos};font-weight:600;font-size:22px;letter-spacing:.1em;color:${c}">@ewandermacedo</div>`;
const logo = (h, pos) => `<img class="abs" src="${img('logo_IEM.png')}" style="height:${h}px;${pos}">`;
const grain = `<svg class="abs" style="inset:0;opacity:.18;mix-blend-mode:multiply" width="1080" height="1350"><filter id="n"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2"/><feColorMatrix values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .5 0"/></filter><rect width="1080" height="1350" filter="url(#n)"/></svg>`;

const posts = {
  ...(() => {
  const INK = '#2B2620', SUB = '#5E554A', AC = '#B5791F', GL = '#FFD98A', MUTE = '#8E8374';
  const selo = (dark) => `<div class="abs" style="top:250px;left:50%;transform:translateX(-50%);white-space:nowrap;font-weight:800;letter-spacing:.2em;font-size:26px;padding:14px 32px;border-radius:999px;${dark ? `background:rgba(255,255,255,.92);color:${INK}` : `background:${INK};color:#FAF6EE`}">HOJE · 18:30</div>`;
  const tag = (c) => `<div class="abs" style="bottom:300px;left:0;right:0;text-align:center;color:${c};font-weight:700;letter-spacing:.26em;font-size:21px">FIRMES, FORTES E CORAJOSOS · ROMANOS 8</div>`;
  const photo = (f, pos, inner, opt = {}) => `
<div class="post" style="background:#111">
  <img class="abs" src="${img(f)}" style="inset:0;width:100%;height:100%;object-fit:cover;object-position:${pos}">
  <div class="abs" style="inset:0;background:linear-gradient(180deg,rgba(0,0,0,.35) 0%,rgba(0,0,0,0) 20%,rgba(0,0,0,0) 38%,rgba(0,0,0,.55) 58%,rgba(0,0,0,.78) 100%)"></div>
  ${selo(true)}
  <div class="abs" style="left:90px;right:90px;bottom:${opt.b || 400}px">${inner}</div>
  ${opt.tag === false ? '' : tag('rgba(255,255,255,.8)')}
</div>`;
  const light = (bg, inner) => `
<div class="post" style="background:${bg}">
  ${selo(false)}
  <div class="abs" style="left:100px;right:100px;top:400px;bottom:400px;display:flex;flex-direction:column;justify-content:center">${inner}</div>
  ${tag(MUTE)}
</div>`;
  const P = (t, s, c, m = 0) => `<div class="dms" style="margin-top:${m}px;color:${c};font-size:${s}px;line-height:1.12">${t}</div>`;
  const X = (t, s, c, m = 0) => `<div style="margin-top:${m}px;color:${c};font-size:${s}px;line-height:1.45;font-weight:500">${t}</div>`;
  const R = (t, c) => `<div style="margin-top:36px;color:${c};font-weight:700;letter-spacing:.18em;font-size:24px">${t}</div>`;
  return {
    'story-01-firmes': photo('pastor-palco.jpg', '50% 30%', X('Hoje, no culto das 18:30, vou profetizar sobre a sua vida:', 36, '#fff') + P(`Firmes, fortes e <i style="color:${GL}">corajosos.</i>`, 104, '#fff', 20), { tag: false }),
    'story-02-dias': light('#FAF6EE', P('Todos vivemos dias bons e dias ruins.', 82, INK) + X(`Dias intensos, pressão de todos os lados… e a consciência dos nossos limites.`, 38, SUB, 40) + X('Você está vivendo um dia assim?', 34, AC, 50)),
    'story-03-graca': photo('publico-3.jpg', '50% 35%', P(`Só pela <i style="color:${GL}">graça</i> permanecemos.`, 88, '#fff') + P(`Só pela <i style="color:${GL}">graça</i> perseveramos.`, 88, '#fff', 14) + X('E não como quem se arrasta.', 36, 'rgba(255,255,255,.88)', 30)),
    'story-04-condenacao': light('#F1E8D8', P(`Agora já não existe <i style="color:${AC}">nenhuma condenação.</i>`, 92, INK) + X('Jesus anulou toda a dívida que havia contra nós. Não é preciso carregar nenhum peso.', 38, SUB, 40) + R('ROMANOS 8:1', AC)),
    'story-05-espirito': photo('C02_0043.jpg', '50% 30%', X('Você não está sozinho nesta batalha.', 40, '#fff') + P(`O Espírito <i style="color:${GL}">intercede</i> por nós.`, 100, '#fff', 16) + R('ROMANOS 8:26', GL)),
    'story-06-ninguem': light('#FAF6EE', P('Se Deus está do nosso lado, quem poderá nos vencer?', 80, INK) + P(`<i style="color:${AC}">Ninguém!</i>`, 170, INK, 30) + R('ROMANOS 8:31', AC)),
    'story-07-convite': photo('culto-iem.jpg', '80% 50%', X('HOJE, DOMINGO', 28, 'rgba(255,255,255,.85)').replace('font-weight:500', 'font-weight:800;letter-spacing:.3em') + P(`Firmes, fortes e <i style="color:${GL}">corajosos</i>`, 92, '#fff', 14) + `<div style="margin-top:40px;display:inline-block;background:#fff;color:${INK};border-radius:24px;padding:18px 44px;font-weight:800;font-size:96px;line-height:1">18:30</div>` + X('📍 Rua Prof. Cardoso Fontes, 137 · Castelânea', 32, '#fff', 34) + X('culto infantil no mesmo horário', 30, 'rgba(255,255,255,.85)', 6), { b: 330, tag: false }),
  };
  })(),
};
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  fs.mkdirSync(path.join(S, 'html19'), { recursive: true });
  for (const [name, body] of Object.entries(posts)) {
    if (ONLY && !name.includes(ONLY)) continue;
    const f = path.join(S, 'html19', name + '.html');
    fs.writeFileSync(f, `<!doctype html><html><head><meta charset="utf-8"><style>${base}</style></head><body>${body}</body></html>`);
    await page.goto('file://' + f, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(250);
    await page.screenshot({ path: path.join(OUT, name + '.png') });
    console.log('ok', name);
  }
  await browser.close();
})();
