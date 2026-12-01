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
const DAT = () => (typeof TOOLOL_DATA !== 'undefined' ? TOOLOL_DATA : {});
function day(k) {
  const a = DAT()[k];
  if (a) return { bilig: a[0], day: a[1], type: a[2], bar: a[3], good: a[4], bad: a[5], hair: a[6], hairOk: a[7], zug: a[8], sun: a[9], plus: a[10], minus: a[11], special: a[12] };
  const t = TOOLOL[k]; return t ? { bilig: t.bilig, type: /муу/i.test(t.type || '') ? -1 : /сайн/i.test(t.type || '') ? 1 : 0, good: t.good, bad: t.bad, hair: t.hair, hairOk: 1, zug: t.zug } : null;
}
const TYPE = v => v > 0 ? ['Сайн өдөр', 'good'] : v < 0 ? ['Муу өдөр', 'bad'] : ['Энгийн өдөр', ''];
function tsCountdown() {
  const now = new Date(), ts = nextTS(); if (!ts) return '';
  const days = Math.ceil((new Date(ts.date + 'T00:00:00') - new Date(ymd(now) + 'T00:00:00')) / 864e5);
  return days === 0 ? `<div class="tscd today">🎉 Сар шинийн баярын мэнд хүргэе! ${esc(ts.year)} ${ts.animal}</div>`
    : `<div class="tscd"><b>${days}</b><span>хоногийн дараа<br>Цагаан сар ${ts.animal}</span><small>Шинийн нэгэн ${+ts.date.slice(5, 7)}-р сарын ${+ts.date.slice(8)}${ts.bituun ? ` · Битүүн ${+ts.bituun.slice(8)}` : ''}</small></div>`;
}
function tooBox() {
  const now = new Date(), t = day(ymd(now)), m = moon(now);
  const ty = t ? TYPE(t.type) : null;
  return `<section class="xbox toolol"><div class="xbox-h"><span>☯</span><h3>Өнөөдрийн тоолол</h3><a href="#toolol" class="tl-more">Сарын тоолол →</a></div>
   <div class="tl-top"><div><div class="tl-yr">${CUR_YEAR.animal} ${esc(CUR_YEAR.name)} <small>${esc(CUR_YEAR.alias)}</small></div>
    ${t ? `<div class="tl-bilig">Билгийн тооллын ${esc(String(t.bilig).replace(/^.*сарын\s*/, ''))} · ${esc(t.day || '')}</div>` : ''}<div class="tl-moon" title="Сарны гэрэлтэлт ${m.ill}%">${m.ic} ${m.name} · ${m.ill}%${t && t.sun ? ` · ☀️ ${esc(t.sun)}` : ''}</div></div>
    ${ty ? `<span class="tl-type ${ty[1]}">${ty[0]}</span>` : ''}</div>
   ${t ? `<ul class="tl-list">${t.special ? `<li><b>⭐ ${esc(t.special)}</b></li>` : ''}${t.good ? `<li><b>✅ Сайн:</b> ${esc(t.good)}</li>` : ''}${t.bad ? `<li><b>⛔ Цээрлэх:</b> ${esc(t.bad)}</li>` : ''}<li class="${t.hairOk ? 'ok' : 'no'}"><b>✂️ Үс засуулбал:</b> ${esc(t.hair)}${t.hairOk ? '' : ' (тохиромжгүй)'}</li>${t.zug ? `<li><b>🧭 Гарах зүг:</b> ${esc(t.zug)}</li>` : ''}</ul>` : ''}
   ${tsCountdown()}${t && typeof TOOLOL_SRC !== 'undefined' ? `<div class="tl-src">Эх сурвалж: <a href="${TOOLOL_SRC.url}" target="_blank" rel="noopener">${esc(TOOLOL_SRC.name)}</a></div>` : ''}</section>`;
}
/* Сарын тооллын хуудас (#toolol) */
window.toololPage = function () {
  const now = new Date(), Y = now.getFullYear(), M = now.getMonth();
  const first = new Date(Y, M, 1), dim = new Date(Y, M + 1, 0).getDate(), lead = (first.getDay() + 6) % 7;
  const cells = [];
  for (let i = 0; i < lead; i++) cells.push('<div class="tc empty"></div>');
  for (let d = 1; d <= dim; d++) {
    const k = `${Y}-${pad(M + 1)}-${pad(d)}`, t = day(k), ty = t ? TYPE(t.type) : ['', ''];
    cells.push(`<button class="tc ${ty[1]}${k === ymd(now) ? ' today' : ''}" data-k="${k}"><b>${d}</b>${t ? `<small>${esc(String(t.bilig).replace(/^.*сарын\s*/, ''))}</small>${t.hairOk ? '<i title="Үс засуулахад сайн">✂️</i>' : ''}${t.special ? '<em>⭐</em>' : ''}` : ''}</button>`);
  }
  const hairDays = Object.keys(DAT()).filter(k => k.startsWith(`${Y}-${pad(M + 1)}`) && DAT()[k][7]).map(k => +k.slice(8));
  return `<div class="pg-hero"><div class="kicker">Enter News · Монгол зурхай</div><h1>Билгийн тоолол</h1><p>${Y} оны ${M + 1}-р сарын өдөр бүрийн тоолол, сайн муу өдөр, үс засуулах өдөр.</p></div>
   <div class="tlpage"><div><div class="tcal"><div class="tch">${['Да', 'Мя', 'Лх', 'Пү', 'Ба', 'Бя', 'Ня'].map(x => `<span>${x}</span>`).join('')}</div><div class="tcg">${cells.join('')}</div></div>
    <div class="tleg"><span><i class="g"></i>Сайн өдөр</span><span><i class="b"></i>Муу өдөр</span><span>✂️ Үс засуулахад сайн</span><span>⭐ Онцгой өдөр</span></div>
    ${hairDays.length ? `<div class="xbox" style="margin-top:18px"><b>✂️ Энэ сард үс засуулахад сайн өдрүүд:</b> ${hairDays.join(', ')}</div>` : ''}</div>
    <div id="tlDetail"></div></div>
   ${typeof TOOLOL_SRC !== 'undefined' ? `<p class="tl-src" style="margin-top:20px">Эх сурвалж: <a href="${TOOLOL_SRC.url}" target="_blank" rel="noopener">${esc(TOOLOL_SRC.name)}</a> · Монгол зурхайн цаг тооны бичиг</p>` : ''}`;
};
function detailHTML(k) {
  const t = day(k); if (!t) return `<div class="xbox">Энэ өдрийн тоолол одоогоор ороогүй байна.</div>`;
  const ty = TYPE(t.type), d = new Date(k + 'T12:00');
  return `<div class="tldet"><div class="tld-h"><div><small>${d.getFullYear()} оны ${d.getMonth() + 1}-р сарын ${d.getDate()} · ${['Ням', 'Даваа', 'Мягмар', 'Лхагва', 'Пүрэв', 'Баасан', 'Бямба'][d.getDay()]}</small><h3>${esc(t.bilig)}</h3><div>${esc(t.day || '')}${t.bar ? ` · Барилдлага: ${esc(t.bar)}` : ''}</div></div><span class="tl-type ${ty[1]}">${ty[0]}</span></div>
   <ul class="tl-list">${t.special ? `<li><b>⭐ ${esc(t.special)}</b></li>` : ''}<li><b>✅ Сайн үйл:</b> ${esc(t.good || '-')}</li><li><b>⛔ Цээрлэх:</b> ${esc(t.bad || '-')}</li>
   <li class="${t.hairOk ? 'ok' : 'no'}"><b>✂️ Үс засуулбал:</b> ${esc(t.hair)}${t.hairOk ? '' : ' (тохиромжгүй)'}</li><li><b>🧭 Хол явахад гарах зүг:</b> ${esc(t.zug || '-')}</li>
   ${t.sun ? `<li><b>☀️ Нар ургах–шингэх:</b> ${esc(t.sun)}</li>` : ''}${t.plus ? `<li><b>👍 Эерэг нөлөөтэй жилтэн:</b> ${esc(t.plus)}</li>` : ''}${t.minus ? `<li><b>⚠️ Болгоомжлох жилтэн:</b> ${esc(t.minus)}</li>` : ''}</ul></div>`;
}
function mountToolol() {
  const det = $('#tlDetail'); if (!det) return;
  const show = k => { det.innerHTML = detailHTML(k); document.querySelectorAll('.tc').forEach(b => b.classList.toggle('sel', b.dataset.k === k)); };
  document.querySelectorAll('.tc[data-k]').forEach(b => b.onclick = () => show(b.dataset.k));
  show(ymd(new Date()));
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
  if (h === 'toolol') mountToolol();
};
function init() { const h = location.hash.slice(1) || 'home'; if (h === 'toolol' && window.route) { route(); return; } window.afterRoute && (h === 'home' || h.startsWith('news-')) && (h === 'home' ? (() => { const col = $('#app .xcol'); if (col && !col.querySelector('.toolol')) col.insertAdjacentHTML('afterbegin', tooBox()); })() : mountTldr(+h.slice(5))); }
document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();
})();
