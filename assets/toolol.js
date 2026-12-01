/* ==========================================================
   ENTER NEWS — МОНГОЛ ЦАГ ТООЛОЛ · ЭНЭ МЭДЭЭ 30 СЕКУНДЭД
   ========================================================== */

/* ---------- Цагаан сар ----------
   Шинийн нэгний огноог Гандантэгчэнлин хийдийн зурхайн бичгээр баталгаажуулж бичнэ. */
const TSAGAAN_SAR = [
  { date: '2027-02-07', bituun: '2027-02-06', year: 'Улаагчин хонин жил', animal: '🐑' }
];
/* Одоогийн жил (Цагаан сар хүртэл) */
const CUR_YEAR = { name: 'Улаан морин жил', alias: '«Сүрээр дарагч»', animal: '🐎' };

/* ---------- Өдрийн тоолол ----------
   Билгийн тооллыг өдөр бүр зурхайн бичгээс энд хуулж оруулна.
   Өгөгдөл байхгүй өдөр зөвхөн сарны байдал, Цагаан сарын тоолуур харагдана.
   Жишээ:
   '2026-12-02': {bilig:'Өвлийн тэргүүн сарын 13', type:'Сайн өдөр', good:'Эм тан, засал хийх, мал авахад сайн',
                  bad:'Хол явахад муу', hair:'Үс засуулбал эд мал арвижна', zug:'Баруун урагш'},
*/
const TOOLOL = {
};

(function () {
'use strict';
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const pad = n => String(n).padStart(2, '0');
const ymd = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

/* Сарны байдал (одон орны тооцоо) */
function moon(d = new Date()) {
  const syn = 29.530588853, ref = Date.UTC(2000, 0, 6, 18, 14) / 864e5; // 2000-01-06 шинэ сар
  const age = (((d.getTime() / 864e5 - ref) % syn) + syn) % syn, f = age / syn;
  const ill = Math.round((1 - Math.cos(2 * Math.PI * f)) / 2 * 100);
  const ph = f < .03 || f > .97 ? ['🌑', 'Шинэ сар'] : f < .22 ? ['🌒', 'Сар шинэдэж буй'] : f < .28 ? ['🌓', 'Хагас сар (өсөж буй)'] : f < .47 ? ['🌔', 'Сар дүүрч буй'] : f < .53 ? ['🌕', 'Тэргэл сар'] : f < .72 ? ['🌖', 'Сар хуучирч буй'] : f < .78 ? ['🌗', 'Хагас сар (хорогдож буй)'] : ['🌘', 'Сар хорогдож буй'];
  return { ic: ph[0], name: ph[1], ill };
}
function nextTS() {
  const now = new Date(), t = ymd(now);
  return TSAGAAN_SAR.find(x => x.date >= t) || null;
}
function tooBox() {
  const now = new Date(), t = TOOLOL[ymd(now)], m = moon(now), ts = nextTS();
  let cd = '';
  if (ts) {
    const days = Math.ceil((new Date(ts.date + 'T00:00:00') - new Date(ymd(now) + 'T00:00:00')) / 864e5);
    cd = days === 0 ? `<div class="tscd today">🎉 Сар шинийн баярын мэнд хүргэе! ${esc(ts.year)} ${ts.animal}</div>`
      : `<div class="tscd"><b>${days}</b><span>хоногийн дараа<br>Цагаан сар ${ts.animal}</span><small>Шинийн нэгэн ${+ts.date.slice(5, 7)}-р сарын ${+ts.date.slice(8)}${ts.bituun ? ` · Битүүн ${+ts.bituun.slice(8)}` : ''}</small></div>`;
  }
  return `<section class="xbox toolol"><div class="xbox-h"><span>☯</span><h3>Өнөөдрийн тоолол</h3></div>
   <div class="tl-top"><div><div class="tl-yr">${CUR_YEAR.animal} ${esc(CUR_YEAR.name)} <small>${esc(CUR_YEAR.alias)}</small></div>
    ${t && t.bilig ? `<div class="tl-bilig">${esc(t.bilig)}</div>` : ''}<div class="tl-moon" title="Сарны гэрэлтэлт ${m.ill}%">${m.ic} ${m.name} · ${m.ill}%</div></div>
    ${t && t.type ? `<span class="tl-type ${/муу/i.test(t.type) ? 'bad' : ''}">${esc(t.type)}</span>` : ''}</div>
   ${t ? `<ul class="tl-list">${t.good ? `<li><b>✅ Сайн:</b> ${esc(t.good)}</li>` : ''}${t.bad ? `<li><b>⛔ Цээрлэх:</b> ${esc(t.bad)}</li>` : ''}${t.hair ? `<li><b>✂️ Үс засуулах:</b> ${esc(t.hair)}</li>` : ''}${t.zug ? `<li><b>🧭 Гарах зүг:</b> ${esc(t.zug)}</li>` : ''}</ul>` : ''}
   ${cd}</section>`;
}

/* ---------- Энэ мэдээ 30 секундэд ----------
   Мэдээнд tldr:['санаа 1','санаа 2','санаа 3'] нэмбэл тэрийг харуулна.
   Байхгүй бол урт мэдээний догол мөр бүрийн гол өгүүлбэрээс автоматаар 3 санаа гаргана. */
function sentences(p) {
  // Овгийн үсэг (Б.Амарсанаа), товчлол (ж.нь, г.м), тоо (3.5)-г өгүүлбэрийн төгсгөл гэж үзэхгүй
  const t = p.replace(/\s+/g, ' ').replace(/(^|[\s(«"/-])([А-ЯӨҮЁA-Z][а-яөүё]?)\./g, '$1$2\u2024').replace(/(\d)\.(\d)/g, '$1\u2024$2').replace(/\b(ж|г|м|т|нь|гм|бусад)\./g, '$1\u2024');
  return (t.match(/[^.!?]+[.!?]+(?=\s|$)|[^.!?]+$/g) || []).map(x => x.trim().replace(/\u2024/g, '.')).filter(x => x.length > 30);
}
function autoTldr(n) {
  const paras = String(n.body || '').split(/\n\s*\n/).map(p => p.trim()).filter(p => p && !p.startsWith('«') && p.length > 60);
  const out = [], seen = new Set([String(n.sub || '').slice(0, 60)]);
  for (const p of paras) {
    const s = sentences(p)[0]; if (!s) continue;
    const k = s.slice(0, 60); if (seen.has(k)) continue; seen.add(k);
    out.push(s.length > 230 ? s.slice(0, 227).replace(/\s+\S*$/, '') + '…' : s);
    if (out.length === 3) break;
  }
  return out;
}
function mountTldr(id) {
  if (typeof N === 'undefined' || $('.tldr')) return;
  const n = N.find(x => x.id === id); if (!n) return;
  const pts = (n.tldr && n.tldr.length) ? n.tldr : (String(n.body || '').length >= 700 ? autoTldr(n) : []);
  if (pts.length < 2) return;
  const sf = $('.article .standfirst'); if (!sf) return;
  sf.insertAdjacentHTML('afterend', `<aside class="tldr"><div class="tldr-h"><span>⏱</span><b>Энэ мэдээ 30 секундэд</b></div><ol>${pts.map(p => `<li>${esc(p)}</li>`).join('')}</ol></aside>`);
}

const prev = window.afterRoute;
window.afterRoute = function (h) {
  if (prev) prev(h);
  if (h === 'home' || h === '') { const col = $('#app .xcol'); if (col && !col.querySelector('.toolol')) col.insertAdjacentHTML('afterbegin', tooBox()); }
  if (h.startsWith('news-')) mountTldr(+h.slice(5));
};
function init() { const h = location.hash.slice(1) || 'home'; window.afterRoute && (h === 'home' || h.startsWith('news-')) && (h === 'home' ? (() => { const col = $('#app .xcol'); if (col && !col.querySelector('.toolol')) col.insertAdjacentHTML('afterbegin', tooBox()); })() : mountTldr(+h.slice(5))); }
document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();
})();
