// Gera o carrossel da aula inaugural (1080x1350) a partir dos quadros recortados.
// Uso: node build.js <pasta_dos_quadros> <pasta_de_saida>
const { chromium } = require('playwright'); const fs = require('fs'); const path = require('path');
const [T, O] = process.argv.slice(2);
const b64 = f => 'data:image/png;base64,' + fs.readFileSync(path.join(T, f)).toString('base64');
const all = fs.readdirSync(T).filter(f => f.endsWith('.png')).sort();
const ewander = '02.png';
const others = all.filter(f => f !== ewander);
const css = `
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,700&family=Poppins:wght@300;400;600&display=swap');
*{margin:0;padding:0;box-sizing:border-box}
html,body{width:1080px;height:1350px}
body{background:linear-gradient(150deg,#0f1732 0%,#1e2d50 100%);color:#f5f3f0;font-family:'Poppins',sans-serif;position:relative;overflow:hidden;padding:80px 60px}
body::before{content:'';position:absolute;inset:0;background:radial-gradient(circle at 85% 10%,rgba(255,215,0,.12) 0%,transparent 45%)}
.tag{font-size:21px;letter-spacing:5px;text-transform:uppercase;color:#ffd700;font-weight:600;position:relative}
.foot{position:absolute;left:60px;right:60px;bottom:60px;display:flex;justify-content:space-between;align-items:flex-end;border-top:1px solid rgba(255,215,0,.3);padding-top:22px}
.brand{font-family:'Playfair Display',serif;font-size:28px}.brand span{display:block;font-family:'Poppins';font-size:17px;font-weight:300;opacity:.75}
.pg{font-size:20px;color:#ffd700}
h1{font-family:'Playfair Display',serif;font-size:76px;line-height:1.08;position:relative}
h1 em{color:#ffd700}
.lead{font-size:28px;font-weight:300;line-height:1.5;color:rgba(245,243,240,.85);position:relative}
.grid{display:grid;grid-template-columns:repeat(3,1fr);gap:16px;margin-top:56px;position:relative}
.mosaic{display:grid;grid-template-columns:repeat(10,1fr);gap:6px;margin-top:56px;position:relative}
.mosaic img{width:100%;height:64px;object-fit:cover;border-radius:5px;display:block}
.grid img{width:100%;border-radius:10px;display:block;border:1px solid rgba(255,215,0,.18)}
`;
const foot = (pg) => `<div class="foot"><div class="brand">Mentoria de Carreira<span>Residência em TIC e Residência em Dados · Serratec</span></div><div class="pg">${pg}</div></div>`;
const slides = [];
// capa
slides.push(`<div class="tag">Aula inaugural</div>
<h1 style="margin-top:36px">Mentoria de<br>Carreira <em>começou.</em></h1>
<p class="lead" style="margin-top:28px">Residência em TIC e Residência em Dados do Serratec: 75 participantes na primeira aula.</p>
<img src="${b64(ewander)}" style="position:relative;margin-top:46px;width:100%;border-radius:16px;border:2px solid rgba(255,215,0,.5)">
${foot('Arraste →')}`);
// grades de participantes
for (let i = 0; i < 4; i++) {
  const g = others.slice(i * 15, i * 15 + 15).map(f => `<img src="${b64(f)}">`).join('');
  slides.push(`<div class="tag">Turma da aula inaugural · ${i + 1}/4</div><div class="grid">${g}</div>${foot((i + 2) + '/6')}`);
}
// encerramento
slides.push(`<div class="tag">Próximos passos</div>
<h1 style="margin-top:40px">Carreira não é escada.<br><em>É um plano.</em></h1>
<p class="lead" style="margin-top:40px">Nas próximas aulas, vamos transformar intenção em plano: competências, currículo comportamental e o PDI de cada residente.</p>
<p class="lead" style="margin-top:28px">Obrigado, Serratec, pela parceria. E obrigado a cada residente pela presença e pela energia.</p>
<div class="mosaic">${others.map(f => `<img src="${b64(f)}">`).join('')}</div>
${foot('6/6')}`);
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({ viewport: { width: 1080, height: 1350 } });
  for (let i = 0; i < slides.length; i++) {
    await p.setContent(`<html><head><meta charset="utf-8"><style>${css}</style></head><body>${slides[i]}</body></html>`, { waitUntil: 'networkidle' });
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(O, `slide_${i + 1}.png`) });
  }
  await b.close(); console.log(slides.length, 'slides');
})();
