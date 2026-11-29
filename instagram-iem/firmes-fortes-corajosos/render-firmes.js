// Arte "Celebrar, Fortalecer, Profetizar" na identidade visual da IEM (cores e fontes do site).
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');
const S = __dirname;
const OUT = process.argv[2];
const img = f => 'file://' + path.join(S, 'img', f);
const F = f => 'file://' + path.join(S, 'fonts3', f);

// Paleta oficial (variáveis globais do site igrejaemmovimento.com.br)
const C = { moss: '#24281F', moss2: '#3E4532', olive: '#5D6453', olive2: '#787A57', khaki: '#CCC88C', lime: '#D0E6A5', butter: '#FFDD94', peach: '#FFBC7D', off: '#F1F2F2' };

const base = `
@font-face{font-family:Giovanna;src:url(${F('202Giovanna.woff2')})}
@font-face{font-family:Nunito;src:url(${F('package/files/nunito-latin-400-normal.woff2')});font-weight:400}
@font-face{font-family:Nunito;src:url(${F('package/files/nunito-latin-700-normal.woff2')});font-weight:700}
@font-face{font-family:Nunito;src:url(${F('package/files/nunito-latin-800-normal.woff2')});font-weight:800}
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;overflow:hidden;font-family:Nunito,sans-serif}
.post{position:relative;width:1080px;height:100vh;overflow:hidden}
.abs{position:absolute}
.gio{font-family:Giovanna;line-height:1}
.grad{background:linear-gradient(90deg,${C.lime},${C.butter});-webkit-background-clip:text;color:transparent}
`;

const wave = (y, color, op = 1, amp = 14) => `<path d="M0 ${y} ${Array.from({ length: 12 }, (_, i) => `Q ${i * 90 + 45} ${y + (i % 2 ? amp : -amp)} ${(i + 1) * 90} ${y}`).join(' ')}" stroke="${color}" stroke-width="3" fill="none" opacity="${op}"/>`;

const verbs = [
  ['Celebrar', 'a graça e as conquistas que nos trouxeram até aqui', C.butter],
  ['Fortalecer', 'os projetos que Deus nos deu para começar', C.lime],
  ['Profetizar', 'um novo ciclo para a casa, a célula, a Igreja e a cidade', 'grad'],
];

const GOLD = 'linear-gradient(100deg,#FFE7A8 0%,#E9C46A 45%,#C9A042 100%)';
const gold = `background:${GOLD};-webkit-background-clip:text;color:transparent`;
const GC = '#E9C46A';
const bg = `background:radial-gradient(circle at 80% 10%,${C.olive} 0,transparent 55%),radial-gradient(circle at 10% 100%,${C.moss} 0,transparent 60%),${C.moss2}`;
const frame = (inset) => `<div class="abs" style="inset:${inset}px;border:2px solid rgba(233,196,106,.45);border-radius:28px"></div>`;
const selo = `<div class="abs" style="top:250px;left:50%;transform:translateX(-50%);border:2px solid ${GC};border-radius:999px;padding:12px 30px;white-space:nowrap;font-weight:800;letter-spacing:.2em;font-size:24px;${gold}">HOJE · 10:30 E 18:30</div>`;
const tit = `<div class="abs" style="bottom:300px;left:0;right:0;text-align:center;color:${C.khaki};font-weight:800;letter-spacing:.3em;font-size:22px">FIRMES, FORTES E CORAJOSOS · ROMANOS 8</div>`;
const story = (inner, withTit = true) => `<div class="post" style="${bg}">${frame(48)}${selo}<div class="abs" style="left:110px;right:110px;top:380px;bottom:380px;display:flex;flex-direction:column;justify-content:center;text-align:center">${inner}</div>${withTit ? tit : ''}</div>`;
const G = (t, s) => `<div class="gio" style="font-size:${s}px;line-height:1.08;padding-top:.22em;margin-top:-.16em;${gold}">${t}</div>`;
const T = (t, s = 44, c = C.off, m = 0) => `<div style="margin-top:${m}px;color:${c};font-weight:700;font-size:${s}px;line-height:1.4">${t}</div>`;
const R = (t) => `<div style="margin-top:44px;color:${C.khaki};font-weight:800;letter-spacing:.2em;font-size:26px">${t}</div>`;
const g = (t) => `<span style="${gold}">${t}</span>`;

const posts = {
  'story-01-firmes': story(T('Hoje vou profetizar sobre a sua vida:', 40, C.khaki) + G('Firmes,', 170) + G('fortes e', 140) + G('corajosos', 135), false),
  'story-02-dias': story(T(`Todos vivemos dias bons e dias ruins.`, 58, C.off) + T(`Dias intensos, ${g('pressão de todos os lados.')}`, 46, C.off, 40) + T('Você está vivendo um dia assim?', 36, C.khaki, 70)),
  'story-03-graca': story(G('Só pela graça', 120) + T(`permanecemos.<br>perseveramos.<br>seguimos em frente.`, 54, C.off, 40) + T(`Mas não como quem se arrasta.`, 40, C.khaki, 50)),
  'story-04-condenacao': story(T('Agora já não existe', 50, C.off) + G('nenhuma condenação', 118) + T(`Jesus anulou toda a dívida que havia contra nós. Não é preciso carregar nenhum peso.`, 38, C.khaki, 50) + R('ROMANOS 8:1')),
  'story-05-espirito': story(T('Você não está sozinho nesta batalha.', 52, C.off) + G('O Espírito intercede por nós', 104) + T(`com gemidos que não podem ser explicados por palavras.`, 38, C.khaki, 40) + R('ROMANOS 8:26')),
  'story-06-quem-vencera': story(T('Se Deus está do nosso lado,', 54, C.off) + T('quem poderá nos vencer?', 54, C.off) + G('Ninguém!', 150) + R('ROMANOS 8:31')),
  'story-07-convite': `<div class="post" style="background:${C.moss}">
    <img class="abs" src="${img('culto-iem.jpg')}" style="left:0;top:0;width:1080px;height:1150px;object-fit:cover;object-position:80% 50%">
    <div class="abs" style="left:0;right:0;top:620px;height:540px;background:linear-gradient(180deg,transparent,${C.moss})"></div>
    <div class="abs" style="top:240px;left:50%;transform:translateX(-50%);background:rgba(36,40,31,.85);padding:16px 30px;border-radius:999px"><img src="${img('logo_IEM.png')}" style="height:40px;display:block"></div>
    <div class="abs" style="top:1000px;left:0;right:0;text-align:center;color:${C.khaki};font-weight:800;letter-spacing:.3em;font-size:28px">HOJE, DOMINGO</div>
    <div class="abs gio" style="top:1060px;left:60px;right:60px;text-align:center;font-size:96px;line-height:1.1;padding-top:.22em;${gold}">Firmes, fortes e corajosos</div>
    <div class="abs" style="top:1330px;left:0;right:0;display:flex;justify-content:center;gap:36px">${['10:30', '18:30'].map(t => `<div style="border:3px solid ${GC};border-radius:24px;padding:16px 40px;font-weight:800;font-size:88px;line-height:1;${gold}">${t}</div>`).join('')}</div>
    <div class="abs" style="top:1500px;left:0;right:0;text-align:center;color:${C.off};font-weight:700;font-size:32px">📍 Rua Prof. Cardoso Fontes, 137 · Castelânea</div>
    <div class="abs" style="top:1555px;left:0;right:0;text-align:center;color:${C.khaki};font-weight:700;font-size:30px">culto infantil no mesmo horário</div>
  </div>`,
  'feed-nada-nos-separa': `<div class="post" style="${bg}">${frame(40)}
    <img class="abs" src="${img('logo_IEM.png')}" style="height:40px;left:50%;transform:translateX(-50%);top:110px">
    <div class="abs" style="top:200px;left:0;right:0;text-align:center;color:${C.khaki};font-weight:800;letter-spacing:.3em;font-size:21px">FIRMES, FORTES E CORAJOSOS</div>
    <div class="abs" style="left:110px;right:110px;top:270px;bottom:200px;display:flex;flex-direction:column;justify-content:center;text-align:center">
      ${T('Em todo o Universo', 46, C.off)}
      ${G('não há nada', 130)}
      ${T('que possa nos separar do', 46, C.off, 10)}
      ${G('amor de Deus', 130)}
      ${T('que é nosso por meio de Cristo Jesus.', 34, C.khaki, 30)}
      ${R('ROMANOS 8:39')}
    </div>
    <div class="abs" style="bottom:90px;left:0;right:0;text-align:center;color:${C.olive2};font-weight:800;letter-spacing:.16em;font-size:20px;filter:brightness(1.6)">PR. EWANDER MACEDO · IGREJA EM MOVIMENTO</div>
  </div>`,
};

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1350 }, deviceScaleFactor: 1 });
  fs.mkdirSync(path.join(S, 'html18'), { recursive: true });
  for (const [name, body] of Object.entries(posts)) {
    const f = path.join(S, 'html18', name + '.html');
    fs.writeFileSync(f, `<!doctype html><html><head><meta charset="utf-8"><style>${base}</style></head><body>${body}</body></html>`);
    await page.setViewportSize({ width: 1080, height: name.includes('story') ? 1920 : 1350 });
    await page.goto('file://' + f, { waitUntil: 'load' });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(250);
    await page.screenshot({ path: path.join(OUT, name + '.png') });
    console.log('ok', name);
  }
  await browser.close();
})();
