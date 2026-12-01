/* ==========================================================
   ENTER NEWS — ЗАР · ИВЭЭН ТЭТГЭГЧ · ТООН МЭДЭЭ
   Доорх ZAR, SPONSORS, INFOGRAPHICS-ийг засаж контентоо оруулна.
   ========================================================== */

/* ---------- 1) ЗАРЫН БУЛАН ----------
   Шинэ зар нэмэхдээ доорх жагсаалтад нэг мөр нэмнэ.
   cat: 'job' Ажлын байр · 'rent' Түрээс · 'sale' Худалдаа · 'service' Үйлчилгээ
   top:true — Онцлох зар (дээр нь, тодруулж харагдана)
   until:'2026-12-31' — энэ өдрөөс хойш автоматаар нуугдана
   Жишээ:
   {cat:'job',title:'Борлуулалтын менежер авна',org:'ХХК-ийн нэр',price:'2,500,000₮-өөс',place:'СБД, 1-р хороо',phone:'99112233',date:'2026-12-01',until:'2026-12-31',text:'Ажлын байрны товч тайлбар',img:'',top:true},
*/
const ZAR = [
];
const ZAR_CATS = [
  { id: 'job', name: 'Ажлын байр', ic: '💼' },
  { id: 'rent', name: 'Түрээс', ic: '🏠' },
  { id: 'sale', name: 'Худалдаа', ic: '🛒' },
  { id: 'service', name: 'Үйлчилгээ', ic: '🛠' }
];
/* Зарын багц — үнийг (price) бичихгүй бол «Утсаар тохирно» гэж харагдана */
const ZAR_PKGS = [
  { name: 'Энгийн зар', days: '7 хоног', price: '', items: ['Зарын буланд байрлана', 'Гарчиг, тайлбар, утас', '1 зураг'] },
  { name: 'Онцлох зар', days: '7 хоног', price: '', items: ['Жагсаалтын хамгийн дээр', 'Тодруулсан хүрээтэй', 'Нүүр хуудасны «Шинэ зар»-д'], hot: true },
  { name: 'Зар + Facebook', days: '7 хоног', price: '', items: ['Онцлох зарын бүх боломж', 'Enter News Facebook пост', 'Брэндийн загвартай зураг'] }
];

/* ---------- 2) ИВЭЭН ТЭТГЭГЧ ----------
   Ангилал бүрийн ивээн тэтгэгчийг энд бичнэ. Хоосон байвал
   «Энэ ангиллын ивээн тэтгэгч болох» санал харагдана.
   Жишээ:  sport:{name:'Скай Кинг Секьюрити',logoText:'SKY<i>KING</i>',logo:'',url:'http://www.skyking.mn'},
*/
const SPONSORS = {
};

/* ---------- 3) ТООН МЭДЭЭ (өөрийн график нэмэх) ----------
   type:'bar' (хэвтээ багана) · 'donut' (дугуй) · 'line' (шугаман)
   Жишээ:
   {title:'2026 оны улсын төсвийн зарлага',unit:'их наяд ₮',source:'Сангийн яам',type:'donut',
    data:[['Боловсрол',3.1],['Эрүүл мэнд',1.9],['Нийгмийн хамгаалал',2.4],['Бусад',8.0]]},
*/
const INFOGRAPHICS = [
];

(function () {
'use strict';
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const PHONE = '94222201', MAIL = 'development77779090@gmail.com';
const today = new Date().toISOString().slice(0, 10);
const liveZar = () => ZAR.filter(z => !z.until || z.until >= today).sort((a, b) => (b.top ? 1 : 0) - (a.top ? 1 : 0) || String(b.date || '').localeCompare(String(a.date || '')));
const zcat = id => ZAR_CATS.find(c => c.id === id) || { name: 'Зар', ic: '📌' };

/* ================= ЗАР ================= */
function zarCard(z) {
  return `<div class="zcard${z.top ? ' top' : ''}" data-cat="${esc(z.cat)}" data-s="${esc((z.title + ' ' + (z.org || '') + ' ' + (z.text || '') + ' ' + (z.place || '')).toLowerCase())}">
    ${z.img ? `<div class="zimg"><img src="${esc(z.img)}" alt="" loading="lazy"></div>` : ''}
    <div class="zb">${z.top ? '<span class="ztop">⭐ ОНЦЛОХ</span>' : ''}<small>${zcat(z.cat).ic} ${esc(zcat(z.cat).name)}${z.date ? ' · ' + esc(z.date) : ''}</small>
    <h3>${esc(z.title)}</h3>${z.org ? `<div class="zorg">${esc(z.org)}</div>` : ''}${z.text ? `<p>${esc(z.text)}</p>` : ''}
    <div class="zmeta">${z.price ? `<b>${esc(z.price)}</b>` : ''}${z.place ? `<span>📍 ${esc(z.place)}</span>` : ''}</div>
    ${z.phone ? `<a class="zcall" href="tel:${esc(String(z.phone).replace(/\D/g, ''))}">☎ ${esc(z.phone)}</a>` : ''}</div></div>`;
}
window.zarPage = function () {
  const list = liveZar();
  return `<div class="pg-hero"><div class="kicker">Enter News</div><h1>Зарын булан</h1><p>Ажлын байр, түрээс, худалдаа, үйлчилгээний зар. Өдөр бүр мянга мянган уншигчид хүрнэ.</p></div>
  <div class="ztools"><div class="ztabs"><button class="on" data-c="">Бүгд <i>${list.length}</i></button>${ZAR_CATS.map(c => `<button data-c="${c.id}">${c.ic} ${c.name} <i>${list.filter(z => z.cat === c.id).length}</i></button>`).join('')}</div>
   <input type="search" id="zq" placeholder="Зар хайх…"><a class="btn btn-red" href="#zar-add">+ Зар өгөх</a></div>
  <div class="zgrid" id="zgrid">${list.map(zarCard).join('')}${slotCard()}${list.length < 3 ? slotCard() : ''}</div>
  <div class="zempty" id="zempty" hidden>Хайлтад тохирох зар олдсонгүй.</div>
  <section class="pg-sec" id="zar-add" style="margin-top:56px"><h2>Зар байршуулах</h2>
   <div class="zpkgs">${ZAR_PKGS.map(p => `<div class="zpkg${p.hot ? ' hot' : ''}">${p.hot ? '<span class="zhot">Хамгийн их сонгогддог</span>' : ''}<h3>${esc(p.name)}</h3><div class="zprice">${p.price ? esc(p.price) : 'Утсаар тохирно'}</div><small>${esc(p.days)}</small><ul>${p.items.map(i => `<li>✓ ${esc(i)}</li>`).join('')}</ul></div>`).join('')}</div>
   <form class="cform" id="zarForm" style="margin-top:28px">
    <label>Зарын төрөл<select name="cat">${ZAR_CATS.map(c => `<option value="${c.id}">${c.ic} ${c.name}</option>`).join('')}</select></label>
    <label>Багц<select name="pkg">${ZAR_PKGS.map(p => `<option>${esc(p.name)}</option>`).join('')}</select></label>
    <label class="full">Гарчиг<input name="title" required placeholder="Жишээ: Борлуулалтын менежер авна"></label>
    <label>Байгууллага / Нэр<input name="org" placeholder="ХХК эсвэл хувь хүн"></label>
    <label>Үнэ / Цалин<input name="price" placeholder="Жишээ: 2,000,000₮"></label>
    <label>Байршил<input name="place" placeholder="Дүүрэг, хороо"></label>
    <label>Холбоо барих утас<input name="phone" required placeholder="99xxxxxx"></label>
    <label class="full">Дэлгэрэнгүй<textarea name="text" placeholder="Зарын тайлбар"></textarea></label>
    <div class="full" style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn btn-red" style="height:46px">Зар илгээх</button><a class="btn" style="height:46px;border:1px solid #111" href="tel:+976${PHONE}">☎ ${PHONE}</a></div>
    <p class="full" style="font-size:13px;color:#777">Зарыг редакц шалгаж, төлбөр баталгаажсаны дараа байршуулна. Хууль бус, хуурамч зар хүлээн авахгүй.</p>
   </form></section>`;
};
const slotCard = () => `<a class="zcard zslot" href="#zar-add"><div class="zb"><span style="font-size:30px">📢</span><h3>Таны зар энд</h3><p>Ажлын байр, түрээс, худалдааны зараа Enter News-д байршуулаарай.</p><b>Зар өгөх →</b></div></a>`;
function mountZar() {
  const tabs = document.querySelectorAll('.ztabs button'), q = $('#zq');
  let c = '';
  const apply = () => {
    const s = (q.value || '').trim().toLowerCase(); let n = 0;
    document.querySelectorAll('#zgrid .zcard:not(.zslot)').forEach(el => { const ok = (!c || el.dataset.cat === c) && (!s || el.dataset.s.includes(s)); el.hidden = !ok; if (ok) n++; });
    $('#zempty').hidden = !(liveZar().length && !n);
  };
  tabs.forEach(b => b.onclick = () => { tabs.forEach(x => x.classList.remove('on')); b.classList.add('on'); c = b.dataset.c; apply(); });
  q.oninput = apply;
  $('#zarForm').onsubmit = e => {
    e.preventDefault(); const f = new FormData(e.target);
    const body = `[Enter News — Зар байршуулах хүсэлт]\nБагц: ${f.get('pkg')}\nТөрөл: ${zcat(f.get('cat')).name}\nГарчиг: ${f.get('title')}\nБайгууллага: ${f.get('org') || '-'}\nҮнэ: ${f.get('price') || '-'}\nБайршил: ${f.get('place') || '-'}\nУтас: ${f.get('phone')}\n\n${f.get('text') || ''}\n\n(Зураг байвал энэ имэйлд хавсаргана уу)`;
    location.href = `mailto:${MAIL}?subject=${encodeURIComponent('[Enter News] Зар: ' + f.get('title'))}&body=${encodeURIComponent(body)}`;
    window.toast && toast('Имэйл нээгдлээ. «Илгээх» дарна уу. Бид тантай удахгүй холбогдоно.');
  };
  if (location.hash === '#zar-add') setTimeout(() => $('#zar-add')?.scrollIntoView({ behavior: 'smooth' }), 50);
}
function homeZar() {
  const list = liveZar().slice(0, 4);
  return `<section class="sec hzar"><div class="sec-head"><h2>Шинэ зар</h2><a href="#zar">Бүх зар →</a></div>
   <div class="zgrid small">${list.map(zarCard).join('')}${list.length < 4 ? slotCard() : ''}</div></section>`;
}

/* ================= ИВЭЭН ТЭТГЭГЧ ================= */
function sponsorBar(catId, compact) {
  const s = SPONSORS[catId], cname = ((typeof CATS !== 'undefined' ? CATS : []).find(c => c.id === catId) || {}).name || '';
  if (!s) return compact ? '' : `<a class="spbar empty" href="#advertise"><span>«${esc(cname)}» ангиллын ивээн тэтгэгч болох уу?</span><b>Санал авах →</b></a>`;
  const lg = s.logo ? `<img src="${esc(s.logo)}" alt="${esc(s.name)}">` : `<b class="sptext">${s.logoText || esc(s.name)}</b>`;
  const inner = `<small>${compact ? 'Ивээн тэтгэгч' : `«${esc(cname)}» ангиллыг ивээн тэтгэгч`}</small><span class="splogo">${lg}</span>`;
  return s.url ? `<a class="spbar${compact ? ' sm' : ''}" href="${esc(s.url)}" target="_blank" rel="noopener sponsored">${inner}</a>` : `<div class="spbar${compact ? ' sm' : ''}">${inner}</div>`;
}

/* ================= ТООН МЭДЭЭ ================= */
const ELECTION = {
  title: 'УИХ-ын 2024 оны сонгуулийн дүн', sub: '126 суудал · олонх 64 · 2024.06.28', source: 'Сонгуулийн ерөнхий хороо',
  parties: [['МАН', 68, '#d6262f', 50, 18], ['АН', 42, '#1f4fa8', 26, 16], ['ХҮН', 8, '#f2a900', 2, 6], ['ИЗНН', 4, '#2e9e4f', 0, 4], ['ҮЭ', 4, '#7b4fc0', 0, 4]],
  votes: [['МАН', 35.0], ['АН', 30.1], ['ХҮН', 10.4], ['ҮЭ', 5.2], ['ИЗНН', 5.0]]
};
const PAL = ['#e41e26', '#111111', '#f2a900', '#1f4fa8', '#2e9e4f', '#7b4fc0', '#0b6bb5', '#b5650b'];
const fmt = (v, d = 0) => Number(v).toLocaleString('en-US', { maximumFractionDigits: d, minimumFractionDigits: d });

function hemicycle(parties, total) {
  // хагас дугуй танхимын суудлууд
  const rows = 7, R0 = 70, R1 = 190, cx = 210, cy = 205, pts = [];
  const radii = Array.from({ length: rows }, (_, i) => R0 + (R1 - R0) * i / (rows - 1));
  const sum = radii.reduce((a, r) => a + r, 0);
  let counts = radii.map(r => Math.round(total * r / sum)); counts[rows - 1] += total - counts.reduce((a, b) => a + b, 0);
  radii.forEach((r, i) => { for (let k = 0; k < counts[i]; k++) { const a = Math.PI - Math.PI * (k + .5) / counts[i]; pts.push([cx + r * Math.cos(a), cy - r * Math.sin(a), a]); } });
  pts.sort((p, q) => q[2] - p[2]);
  const col = []; parties.forEach(p => { for (let i = 0; i < p[1]; i++) col.push(p[2]); });
  return `<svg viewBox="0 0 420 220" class="hemi">${pts.map((p, i) => `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="6.4" fill="${col[i] || '#ccc'}" style="--d:${(i * 6)}ms"/>`).join('')}
   <text x="210" y="190" text-anchor="middle" class="hemi-n">${total}</text><text x="210" y="208" text-anchor="middle" class="hemi-l">суудал</text>
</svg>`;
}
function bars(data, unit = '', color, dec = 0) {
  const max = Math.max(...data.map(d => +d[1])) || 1;
  return `<div class="ibars">${data.map((d, i) => `<div class="ibar"><span class="il">${esc(d[0])}</span><span class="it"><i style="--w:${(d[1] / max * 100).toFixed(1)}%;background:${d[2] || color || PAL[i % PAL.length]}"></i></span><b class="iv" data-v="${d[1]}" data-d="${dec}" data-u="${esc(unit)}">0${esc(unit)}</b></div>`).join('')}</div>`;
}
function donut(data, unit = '') {
  const tot = data.reduce((a, d) => a + +d[1], 0) || 1, C = 2 * Math.PI * 70; let off = 0;
  return `<div class="idonut"><svg viewBox="0 0 180 180"><g transform="rotate(-90 90 90)">${data.map((d, i) => { const len = d[1] / tot * C, s = `<circle cx="90" cy="90" r="70" fill="none" stroke="${d[2] || PAL[i % PAL.length]}" stroke-width="28" stroke-dasharray="${len.toFixed(2)} ${C.toFixed(2)}" stroke-dashoffset="${(-off).toFixed(2)}" style="--d:${i * 120}ms"/>`; off += len; return s; }).join('')}</g>
   <text x="90" y="88" text-anchor="middle" class="dn-v">${fmt(tot, tot % 1 ? 1 : 0)}</text><text x="90" y="106" text-anchor="middle" class="dn-l">${esc(unit)}</text></svg>
   <ul>${data.map((d, i) => `<li><i style="background:${d[2] || PAL[i % PAL.length]}"></i>${esc(d[0])}<b>${fmt(d[1], d[1] % 1 ? 1 : 0)} <small>(${Math.round(d[1] / tot * 100)}%)</small></b></li>`).join('')}</ul></div>`;
}
function line(labels, series, unit = '°') {
  const all = series.flatMap(s => s.v), mn = Math.floor(Math.min(...all) - 2), mx = Math.ceil(Math.max(...all) + 2), W = 600, H = 220, P = 34;
  const x = i => P + (W - 2 * P) * i / (labels.length - 1), y = v => H - P - (H - 2 * P) * (v - mn) / ((mx - mn) || 1);
  return `<svg viewBox="0 0 ${W} ${H}" class="iline">${[0, .5, 1].map(t => { const v = mn + (mx - mn) * t; return `<line x1="${P}" x2="${W - P}" y1="${y(v)}" y2="${y(v)}" class="gl"/><text x="${P - 6}" y="${y(v) + 4}" text-anchor="end" class="ax">${Math.round(v)}${unit}</text>`; }).join('')}
   ${series.map(s => `<polyline points="${s.v.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ')}" fill="none" stroke="${s.c}" stroke-width="3" stroke-linejoin="round" stroke-linecap="round" pathLength="1" class="ln"/>${s.v.map((v, i) => `<circle cx="${x(i)}" cy="${y(v)}" r="4" fill="#fff" stroke="${s.c}" stroke-width="2.5" class="lp"/><text x="${x(i)}" y="${y(v) - 10}" text-anchor="middle" class="lv">${Math.round(v)}${unit}</text>`).join('')}`).join('')}
   ${labels.map((l, i) => `<text x="${x(i)}" y="${H - 8}" text-anchor="middle" class="ax">${esc(l)}</text>`).join('')}</svg>
   <div class="ileg">${series.map(s => `<span><i style="background:${s.c}"></i>${esc(s.n)}</span>`).join('')}</div>`;
}
const card = (title, sub, body, source, wide) => `<section class="icard${wide ? ' wide' : ''}"><div class="ich"><h3>${esc(title)}</h3>${sub ? `<small>${esc(sub)}</small>` : ''}</div>${body}${source ? `<div class="isrc">Эх сурвалж: ${esc(source)}</div>` : ''}</section>`;

function electionCard(wide) {
  const e = ELECTION;
  return card(e.title, e.sub, `<div class="elec">${hemicycle(e.parties, 126)}<div><table class="etbl"><tr><th>Нам</th><th>Тойрог</th><th>Жагсаалт</th><th>Нийт</th></tr>${e.parties.map(p => `<tr><td><i style="background:${p[2]}"></i>${p[0]}</td><td>${p[3]}</td><td>${p[4]}</td><td><b>${p[1]}</b></td></tr>`).join('')}</table>
   <h4>Нам, эвсэлд өгсөн санал</h4>${bars(e.votes.map(v => [v[0], v[1], (e.parties.find(p => p[0] === v[0]) || [])[2]]), '%', null, 1)}</div></div>`, e.source, wide);
}
window.dataPage = function () {
  return `<div class="pg-hero"><div class="kicker">Enter News · Тоон мэдээ</div><h1>Тоон мэдээ, инфографик</h1><p>Чухал тоо баримтыг ойлгомжтой, хөдөлгөөнт графикаар.</p></div>
  <div class="igrid">${electionCard(true)}
   ${card('Төгрөгийн ханш', 'Гадаад валютын 1 нэгж = ₮', '<div id="iFx" class="iload">Ачаалж байна…</div>', 'open.er-api.com · зах зээлийн дундаж ханш')}
   ${card('Улаанбаатарын цаг агаар', 'Ойрын 7 хоног', '<div id="iWx" class="iload">Ачаалж байна…</div>', 'Open-Meteo')}
   ${card('Агаарын чанар', 'Улаанбаатар · ойрын 48 цаг (AQI)', '<div id="iAq" class="iload">Ачаалж байна…</div>', 'Open-Meteo Air Quality · CAMS', true)}
   ${INFOGRAPHICS.map(g => card(g.title, g.unit ? `Нэгж: ${g.unit}` : '', g.type === 'donut' ? donut(g.data, g.unit) : g.type === 'line' ? line(g.data.map(d => d[0]), [{ n: g.title, c: '#e41e26', v: g.data.map(d => +d[1]) }], '') : bars(g.data, ''), g.source, g.wide)).join('')}
  </div>
  <div class="cta-band" style="margin-top:40px"><div><h3>Таны байгууллагын тоон тайланг инфографик болгох уу?</h3><p style="color:#555">Тайлан, судалгааны дүнг Enter News-д ойлгомжтой графикаар нийтэлнэ.</p></div><a class="btn btn-red" href="#contact">Холбогдох</a></div>`;
};
async function getJSON(url, key, ttl) {
  try { const c = JSON.parse(localStorage.getItem(key) || 'null'); if (c && Date.now() - c.t < ttl) return c.v; } catch (e) {}
  try { const r = await fetch(url); if (!r.ok) throw 0; const v = await r.json(); try { localStorage.setItem(key, JSON.stringify({ t: Date.now(), v })); } catch (e) {} return v; } catch (e) { return null; }
}
const UB = 'latitude=47.9184&longitude=106.9177&timezone=Asia%2FUlaanbaatar';
const DAYS = ['Ням', 'Дав', 'Мяг', 'Лха', 'Пүр', 'Баа', 'Бям'];
async function loadData() {
  const fx = await getJSON('https://open.er-api.com/v6/latest/USD', 'en_fx_full', 3 * 36e5);
  const fxEl = $('#iFx');
  if (fxEl) fxEl.outerHTML = fx && fx.rates ? bars([['🇺🇸 USD', fx.rates.MNT], ['🇪🇺 EUR', fx.rates.MNT / fx.rates.EUR], ['🇬🇧 GBP', fx.rates.MNT / fx.rates.GBP], ['🇨🇳 CNY', fx.rates.MNT / fx.rates.CNY], ['🇰🇷 KRW ×100', fx.rates.MNT / fx.rates.KRW * 100], ['🇯🇵 JPY ×100', fx.rates.MNT / fx.rates.JPY * 100], ['🇷🇺 RUB', fx.rates.MNT / fx.rates.RUB]], '₮', '#111', 1) : '<p class="iload">Ханшийн мэдээлэл түр ачаалагдсангүй.</p>';
  const wx = await getJSON(`https://api.open-meteo.com/v1/forecast?${UB}&daily=temperature_2m_max,temperature_2m_min&forecast_days=7`, 'en_wx7', 36e5);
  const wEl = $('#iWx');
  if (wEl) wEl.outerHTML = wx && wx.daily ? `<div>${line(wx.daily.time.map(t => DAYS[new Date(t + 'T12:00').getDay()]), [{ n: 'Өдөр (их)', c: '#e41e26', v: wx.daily.temperature_2m_max }, { n: 'Шөнө (бага)', c: '#1f4fa8', v: wx.daily.temperature_2m_min }])}</div>` : '<p class="iload">Цаг агаарын мэдээлэл түр ачаалагдсангүй.</p>';
  const aq = await getJSON(`https://air-quality-api.open-meteo.com/v1/air-quality?${UB}&hourly=us_aqi&forecast_days=2`, 'en_aq48', 36e5);
  const aEl = $('#iAq');
  if (aEl) {
    if (aq && aq.hourly) {
      const h = aq.hourly, v = h.us_aqi.map(x => x ?? 0), mx = Math.max(200, ...v);
      const col = x => x <= 50 ? '#3ddc84' : x <= 100 ? '#ffd76a' : x <= 150 ? '#ff9f43' : x <= 200 ? '#ff5a5f' : x <= 300 ? '#b46bff' : '#8e1b1b';
      aEl.outerHTML = `<div class="iaq">${v.map((x, i) => `<span title="${h.time[i].slice(5).replace('T', ' ')} · AQI ${x}" style="--h:${(x / mx * 100).toFixed(1)}%;--c:${col(x)};--d:${i * 15}ms">${new Date(h.time[i]).getHours() % 6 === 0 ? `<em>${h.time[i].slice(11, 13)}ц</em>` : ''}</span>`).join('')}</div>
       <div class="ileg"><span><i style="background:#3ddc84"></i>Сайн</span><span><i style="background:#ffd76a"></i>Дунд</span><span><i style="background:#ff9f43"></i>Мэдрэг хүнд хортой</span><span><i style="background:#ff5a5f"></i>Хортой</span><span><i style="background:#b46bff"></i>Маш хортой</span></div>`;
    } else aEl.outerHTML = '<p class="iload">Агаарын чанарын мэдээлэл түр ачаалагдсангүй.</p>';
  }
  animateIn();
}
function animateIn() {
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; const el = e.target; el.classList.add('in'); io.unobserve(el);
    el.querySelectorAll('.iv').forEach(b => { const v = +b.dataset.v, d = +b.dataset.d, u = b.dataset.u, t0 = performance.now(); const step = t => { const k = Math.min(1, (t - t0) / 1100), e2 = 1 - Math.pow(1 - k, 3); b.textContent = fmt(v * e2, d) + u; if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); });
  }), { threshold: .2 });
  document.querySelectorAll('.icard:not(.in)').forEach(c => io.observe(c));
}
function homeData() {
  return `<section class="sec hdata"><div class="sec-head"><h2>Тоон мэдээ</h2><a href="#data">Бүх инфографик →</a></div><div class="igrid">${electionCard(false)}${card('Агаарын чанар', 'Улаанбаатар · ойрын 48 цаг (AQI)', '<div id="iAq" class="iload">Ачаалж байна…</div>', 'Open-Meteo Air Quality')}</div></section>`;
}

/* ================= ХУУДАС СОЛИГДОХОД ================= */
const prev = window.afterRoute;
window.afterRoute = function (h) {
  if (prev) prev(h);
  const app = $('#app'); if (!app) return;
  if (h === 'zar' || h === 'zar-add') mountZar();
  if (h === 'data') loadData();
  if (h === 'home' || h === '') {
    const anchor = [...app.querySelectorAll('section.sec')].find(s => s.querySelector('a[href="#world"]'));
    if (anchor && !app.querySelector('.hdata')) { anchor.insertAdjacentHTML('beforebegin', homeData()); loadData(); }
    const nl = app.querySelector('#newsletter');
    if (nl && !app.querySelector('.hzar')) nl.insertAdjacentHTML('beforebegin', homeZar());
    app.querySelectorAll('.sec-head a[href^="#"]').forEach(a => { const id = a.getAttribute('href').slice(1); if (SPONSORS[id] && !a.parentNode.querySelector('.spbar')) a.insertAdjacentHTML('beforebegin', sponsorBar(id, true)); });
  }
  const C = typeof CATS !== 'undefined' ? CATS : [];
  if (C.some(c => c.id === h)) { const sh = app.querySelector('.sec-head'); if (sh && !app.querySelector('.spbar')) sh.insertAdjacentHTML('afterend', sponsorBar(h)); }
  if (h.startsWith('news-') && typeof N !== 'undefined') {
    const n = N.find(x => x.id === +h.slice(5)); const by = app.querySelector('.article .byline');
    if (n && SPONSORS[n.cat] && by && !app.querySelector('.spbar')) by.insertAdjacentHTML('afterend', sponsorBar(n.cat, true));
  }
};
function init() {
  const nav = $('#navLinks');
  if (nav && !nav.querySelector('a[href="#zar"]')) nav.insertAdjacentHTML('beforeend', '<a href="#data">📊 Тоон мэдээ</a><a href="#zar">📢 Зар</a>');
  const fl = [...document.querySelectorAll('footer h4')].find(x => x.textContent.trim() === 'Enter News');
  if (fl) fl.nextElementSibling.insertAdjacentHTML('beforeend', '<li><a href="#zar">Зарын булан</a></li><li><a href="#data">Тоон мэдээ</a></li>');
  const h = location.hash.slice(1) || 'home';
  if (['zar', 'zar-add', 'data'].includes(h) && window.route) route();
  else if (h === 'home' || h === '') window.afterRoute('home');
}
document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();
})();
