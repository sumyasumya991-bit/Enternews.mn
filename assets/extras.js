/* ==========================================================
   ENTER NEWS — НЭМЭЛТ БОЛОМЖУУД
   1 Өнөөдрийн 5 · 2 Энэ өдөр түүхэнд · 3 Цаг агаар/агаар/ханш
   4 Enter дарж унш · 5 Шуурхай анхааруулга · 6 Өдрийн санал асуулга
   7 Мэдээлэл илгээх · 8 Хэрэгтэй байсан уу · 12 Апп болгох (PWA)
   ========================================================== */
(function () {
'use strict';
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const LS = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};
const pad = n => String(n).padStart(2, '0');
const MON = ['1-р сар','2-р сар','3-р сар','4-р сар','5-р сар','6-р сар','7-р сар','8-р сар','9-р сар','10-р сар','11-р сар','12-р сар'];
const news = () => ((typeof N !== 'undefined' ? N : null) || []).filter(n => n && n.title);
const parseT = t => { const m = /(\d{4})\.(\d{2})\.(\d{2})\s+(\d{2}):(\d{2})/.exec(t || ''); return m ? new Date(+m[1], m[2] - 1, +m[3], +m[4], +m[5]) : null; };
const firstSentence = s => { s = String(s || '').replace(/\s+/g, ' ').trim(); const m = /^(.{25,}?[.!?])\s/.exec(s + ' '); let r = m ? m[1] : s; if (r.length > 150) r = r.slice(0, 147).replace(/\s+\S*$/, '') + '…'; return r; };

/* ---------- Санал хураах/тоолох (Firestore байвал бүх уншигчийн, үгүй бол энэ төхөөрөмжийн) ---------- */
const _DB = (typeof EN_DB !== 'undefined') ? EN_DB : null;
const DBP = (_DB && _DB.projectId) ? `projects/${_DB.projectId}/databases/(default)/documents` : '';
const DBK = (_DB && _DB.apiKey) ? `?key=${_DB.apiKey}` : '';
// Firebase-ийн дүрэм зөвхөн эможи хариу үйлдлийн нэрсийг зөвшөөрдөг тул тэр нэрсээр хадгална
const FKEY = { a0: 'like', a1: 'love', a2: 'haha', a3: 'wow', a4: 'fire', up: 'check', down: 'sad' };
const RKEY = Object.fromEntries(Object.entries(FKEY).map(([k, v]) => [v, k]));
const Count = {
  async get(id) {
    const local = LS.get('en_cnt_' + id, {});
    if (!DBP) return local;
    try {
      const r = await fetch(`https://firestore.googleapis.com/v1/${DBP}/reactions/${id}${DBK}`);
      if (!r.ok) return local;
      const j = await r.json(), o = {};
      for (const [k, f] of Object.entries(j.fields || {})) if (RKEY[k]) o[RKEY[k]] = Math.max(0, +(f.integerValue ?? f.doubleValue ?? 0));
      for (const k in local) o[k] = Math.max(o[k] || 0, local[k]); // өөрийн санал заавал тусна
      return o;
    } catch (e) { return local; }
  },
  async add(id, key, by = 1) {
    const local = LS.get('en_cnt_' + id, {}); local[key] = Math.max(0, (local[key] || 0) + by); LS.set('en_cnt_' + id, local);
    if (!DBP) return;
    try {
      await fetch(`https://firestore.googleapis.com/v1/${DBP}:commit${DBK}`, { method: 'POST', body: JSON.stringify({ writes: [{ transform: { document: `${DBP}/reactions/${id}`, fieldTransforms: [{ fieldPath: FKEY[key] || key, increment: { integerValue: String(by) } }] } }] }) });
    } catch (e) {}
  }
};

/* ==========================================================
   2) ЭНЭ ӨДӨР ТҮҮХЭНД — 'сар-өдөр': [он, үйл явдал]
   ========================================================== */
const HISTORY = [
  ['01-05', 1946, 'Бүгд Найрамдах Хятад Улс (тухайн үеийн Дундад Иргэн Улс) Монгол Улсын тусгаар тогтнолыг хүлээн зөвшөөрөв.'],
  ['01-13', 1992, 'Ардчилсан шинэ Үндсэн хуулийг Ардын Их Хурал баталлаа. Энэ өдөр Үндсэн хуулийн өдөр болжээ.'],
  ['01-27', 1987, 'Монгол Улс, Америкийн Нэгдсэн Улс дипломат харилцаа тогтоов.'],
  ['02-12', 1992, 'Монгол Улсын шинэ Үндсэн хууль хүчин төгөлдөр болж, улсын нэр «Монгол Улс» болов.'],
  ['03-07', 1990, 'Ардчилсан холбооны гишүүд Сүхбаатарын талбайд өлсгөлөн зарлаж, улс төрийн шинэчлэл шаардав.'],
  ['03-09', 1990, 'МАХН-ын Төв хорооны Улс төрийн товчоо бүрэн бүрэлдэхүүнээрээ огцров — ардчилсан хувьсгалын чухал ялалт.'],
  ['03-18', 1921, 'Монгол ардын журамт цэрэг байгуулагдав. Энэ өдрийг Зэвсэгт хүчний өдөр болгон тэмдэглэдэг.'],
  ['03-22', 1981, 'Ж.Гүррагчаа «Союз-39» хөлгөөр сансарт ниссэн анхны монгол хүн болов.'],
  ['06-06', 1993, 'Монгол Улсад Ерөнхийлөгчийн анхны шууд сонгууль болж, П.Очирбат сонгогдов.'],
  ['06-28', 1992, 'Шинэ Үндсэн хуулийн дагуу Улсын Их Хурлын анхны сонгууль болов.'],
  ['06-30', 1996, 'УИХ-ын сонгуульд Ардчилсан холбоо эвсэл ялж, анх удаа засгийн эрх ардчилсан хүчинд шилжив.'],
  ['07-11', 1921, 'Ардын хувьсгал ялж, Монгол Улс тусгаар тогтнолоо бэхжүүлэв. Үндэсний их баяр наадам эхэлдэг өдөр.'],
  ['07-29', 1990, 'Монгол Улсад олон намын оролцоотой анхны чөлөөт сонгууль болов.'],
  ['08-16', 2008, 'Н.Түвшинбаяр Бээжингийн олимпод жүдо бөхөөр түрүүлж, Монголын анхны олимпийн аварга болов.'],
  ['08-20', 1939, 'Халхын голын байлдаанд Зөвлөлт-Монголын цэргийн шийдвэрлэх довтолгоо эхлэв.'],
  ['10-20', 1945, 'Монгол Улсын тусгаар тогтнолын төлөө бүх ард түмний санал асуулга явагдав.'],
  ['10-27', 1961, 'Монгол Улс НҮБ-ын гишүүн орон болов.'],
  ['11-21', 2005, 'АНУ-ын Ерөнхийлөгч Жорж Буш Монгол Улсад айлчилсан анхны АНУ-ын ерөнхийлөгч болов.'],
  ['11-26', 1924, 'Бүгд Найрамдах Монгол Ард Улс тунхаглагдаж, анхны Үндсэн хууль батлагдав. Нийслэлийг Улаанбаатар хэмээн нэрлэв.'],
  ['12-10', 1989, 'Залуучуудын соёлын төвийн өмнө ардчиллын төлөөх анхны нээлттэй жагсаал болов.'],
  ['12-29', 1911, 'Монгол Улс Манжийн ноёрхлоос ангижирч, тусгаар тогтнолоо сэргээв. Үндэсний эрх чөлөө, тусгаар тогтнолын өдөр.']
];
function historyToday() {
  const now = new Date(), key = pad(now.getMonth() + 1) + '-' + pad(now.getDate());
  const doy = k => { const [m, d] = k.split('-').map(Number); return Math.round((new Date(2000, m - 1, d) - new Date(2000, 0, 1)) / 864e5); };
  const today = doy(key);
  const exact = HISTORY.filter(h => h[0] === key);
  if (exact.length) return { exact: true, list: exact };
  const next = [...HISTORY].sort((a, b) => ((doy(a[0]) - today + 366) % 366) - ((doy(b[0]) - today + 366) % 366))[0];
  return { exact: false, list: [next] };
}
const dateLabel = k => { const [m, d] = k.split('-').map(Number); return `${MON[m - 1]}ын ${d}`; };

/* ==========================================================
   6) ӨДРИЙН САНАЛ АСУУЛГА — өдөр бүр дараагийнх нь гарна
   ========================================================== */
const POLLS = [
  ['Улаанбаатарын түгжрэлийг юу хамгийн их бууруулна гэж бодож байна вэ?', ['Метро, нийтийн тээвэр', 'Шинэ зам, гүүр', 'Дэд төвүүд байгуулах', 'Цахим ажил, сургалт']],
  ['Өвлийн агаарын бохирдлыг бууруулах хамгийн үр дүнтэй арга аль нь вэ?', ['Гэр хорооллыг орон сууцжуулах', 'Цахилгаан халаалт', 'Сайжруулсан түлш', 'Ногоон байгууламж']],
  ['Та мэдээгээ голчлон хаанаас авдаг вэ?', ['Мэдээний сайт', 'Facebook', 'Телевиз', 'YouTube, TikTok']],
  ['Шинэ оны баяраа хаана тэмдэглэх вэ?', ['Гэртээ гэр бүлээрээ', 'Найз нөхөдтэйгөө', 'Ажлын баяр дээр', 'Аялалд гарна']],
  ['Монголын эдийн засагт хамгийн их хэрэгтэй салбар аль нь вэ?', ['Аялал жуулчлал', 'Мэдээллийн технологи', 'Хөдөө аж ахуй', 'Уул уурхайн боловсруулалт']],
  ['Та өдөрт хэдэн цаг утсаа ашигладаг вэ?', ['2 цагаас бага', '2–4 цаг', '4–6 цаг', '6 цагаас дээш']],
  ['Хүүхдийн боловсролд хамгийн чухал нь юу вэ?', ['Гадаад хэл', 'Програмчлал, технологи', 'Спорт, урлаг', 'Ёс суртахуун, хүмүүжил']],
  ['Та нийтийн тээврээр хэр олон зорчдог вэ?', ['Өдөр бүр', '7 хоногт хэд хэд', 'Хааяа', 'Бараг зорчдоггүй']],
  ['Хиймэл оюун ухаан (AI) таны ажилд тусалж байна уу?', ['Тийм, өдөр бүр ашигладаг', 'Хааяа ашигладаг', 'Одоохондоо үгүй', 'Юу болохыг сайн мэдэхгүй']],
  ['Амралтын өдрөө юунд зарцуулах дуртай вэ?', ['Гэр бүлээрээ', 'Байгальд гарах', 'Спорт, фитнес', 'Гэртээ амрах']]
];
function pollToday() {
  const d = new Date(), id = `poll-${d.getFullYear()}${pad(d.getMonth() + 1)}${pad(d.getDate())}`;
  const n = Math.floor((new Date(d.getFullYear(), d.getMonth(), d.getDate()) - new Date(2026, 0, 1)) / 864e5);
  const p = POLLS[((n % POLLS.length) + POLLS.length) % POLLS.length];
  return { id, q: p[0], opts: p[1] };
}

/* ==========================================================
   5) ШУУРХАЙ АНХААРУУЛГА
   on:'auto' — сүүлийн 3 цагт нийтэлсэн хамгийн шинэ мэдээг автоматаар гаргана
   on:true   — доорх text/href-ийг гаргана · on:false — унтраана
   ========================================================== */
const BREAKING = { on: 'auto', hours: 3, text: '', href: '' };

/* ==========================================================
   3) ЦАГ АГААР · АГААРЫН ЧАНАР · ХАНШ
   ========================================================== */
const WCODE = c => c === 0 ? ['☀️', 'Цэлмэг'] : c <= 2 ? ['🌤', 'Багавтар үүлтэй'] : c === 3 ? ['☁️', 'Үүлэрхэг'] : c <= 48 ? ['🌫', 'Манантай'] : c <= 67 ? ['🌧', 'Бороотой'] : c <= 77 ? ['❄️', 'Цастай'] : c <= 82 ? ['🌦', 'Аадар'] : c <= 86 ? ['🌨', 'Цас орно'] : ['⛈', 'Аянгатай'];
const AQI = v => v <= 50 ? ['Сайн', '#3ddc84'] : v <= 100 ? ['Дунд зэрэг', '#ffd76a'] : v <= 150 ? ['Мэдрэг хүмүүст хортой', '#ff9f43'] : v <= 200 ? ['Эрүүл мэндэд хортой', '#ff5a5f'] : v <= 300 ? ['Маш хортой', '#b46bff'] : ['Аюултай', '#c0392b'];
async function cached(key, url, ttl, pick) {
  const c = LS.get(key, null);
  if (c && Date.now() - c.t < ttl) return c.v;
  try { const r = await fetch(url); if (!r.ok) throw 0; const v = pick(await r.json()); LS.set(key, { t: Date.now(), v }); return v; }
  catch (e) { return c ? c.v : null; }
}
async function loadInfo() {
  const el = $('#enInfo'); if (!el) return;
  const UB = 'latitude=47.9184&longitude=106.9177&timezone=Asia%2FUlaanbaatar';
  const [w, a, fx] = await Promise.all([
    cached('en_w', `https://api.open-meteo.com/v1/forecast?${UB}&current=temperature_2m,weather_code&daily=temperature_2m_max,temperature_2m_min&forecast_days=1`, 15 * 6e4,
      j => ({ t: j.current.temperature_2m, c: j.current.weather_code, hi: j.daily?.temperature_2m_max?.[0], lo: j.daily?.temperature_2m_min?.[0] })),
    cached('en_aq', `https://air-quality-api.open-meteo.com/v1/air-quality?${UB}&current=us_aqi,pm2_5`, 30 * 6e4, j => ({ aqi: j.current.us_aqi, pm: j.current.pm2_5 })),
    cached('en_fx', 'https://open.er-api.com/v6/latest/USD', 3 * 36e5, j => ({ usd: j.rates.MNT, cny: j.rates.MNT / j.rates.CNY, rub: j.rates.MNT / j.rates.RUB, eur: j.rates.MNT / j.rates.EUR }))
  ]);
  const parts = [];
  if (w) { const [ic, tx] = WCODE(w.c); parts.push(`<span class="ei" title="${tx}${w.hi != null ? ` · Өдөртөө ${Math.round(w.lo)}°…${Math.round(w.hi)}°` : ''}">${ic} УБ <b>${Math.round(w.t) > 0 ? '+' : ''}${Math.round(w.t)}°</b></span>`); }
  if (a && a.aqi != null) { const [tx, col] = AQI(a.aqi); parts.push(`<span class="ei" title="Агаарын чанарын индекс (AQI) · PM2.5: ${Math.round(a.pm)} мкг/м³"><i class="aqd" style="background:${col}"></i>Агаар <b>${Math.round(a.aqi)}</b> <small>${tx}</small></span>`); }
  if (fx) { const f = v => Math.round(v).toLocaleString('en-US'); parts.push(`<span class="ei" title="Зах зээлийн дундаж ханш (open.er-api.com). Албан ханшийг Монголбанкнаас шалгана уу.">$ <b>${f(fx.usd)}₮</b></span><span class="ei">€ <b>${f(fx.eur)}₮</b></span><span class="ei">¥ <b>${f(fx.cny)}₮</b></span><span class="ei">₽ <b>${fx.rub.toFixed(1)}₮</b></span>`); }
  el.innerHTML = parts.join('');
  el.classList.toggle('empty', !parts.length);
}

/* ==========================================================
   ХУУДАСНЫ БЛОКУУД
   ========================================================== */
function todayFive() {
  const list = news().filter(n => n.sub).slice(0, 5);
  if (!list.length) return '';
  return `<section class="t5"><div class="t5-head"><h2>Өнөөдрийн <em>5</em></h2><span>Өдрийн гол мэдээ · 1 минутад</span></div>
   <ol>${list.map((n, i) => `<li><a href="#news-${n.id}"><span class="t5-n">${i + 1}</span><span><b>${esc(n.title)}</b><small>${esc(firstSentence(n.sub))}</small></span></a></li>`).join('')}</ol></section>`;
}
function historyBox() {
  const h = historyToday(), e = h.list[0];
  return `<section class="xbox hist"><div class="xbox-h"><span>📜</span><h3>${h.exact ? 'Энэ өдөр түүхэнд' : 'Түүхэн өдөр ойртож байна'}</h3></div>
   ${h.list.map(x => `<div class="hist-i"><div class="hist-y">${x[1]}</div><div><small>${dateLabel(x[0])}${h.exact ? ' · ' + (new Date().getFullYear() - x[1]) + ' жилийн өмнө' : ''}</small><p>${esc(x[2])}</p></div></div>`).join('')}</section>`;
}
function pollBox() {
  const p = pollToday();
  return `<section class="xbox poll" data-poll="${p.id}"><div class="xbox-h"><span>🗳</span><h3>Өдрийн санал асуулга</h3></div>
   <p class="poll-q">${esc(p.q)}</p><div class="poll-o">${p.opts.map((o, i) => `<button type="button" data-i="${i}"><span class="pb"></span><span class="pt">${esc(o)}</span><span class="pp"></span></button>`).join('')}</div>
   <div class="poll-f">Нэг өдөр нэг асуулт · <span class="poll-n"></span></div></section>`;
}
async function mountPoll(root) {
  const el = root.querySelector('.poll'); if (!el) return;
  const id = el.dataset.poll, mine = LS.get('en_vote', {})[id];
  const show = async (voted) => {
    const c = await Count.get(id), tot = el.querySelectorAll('.poll-o button').length;
    let sum = 0; for (let i = 0; i < tot; i++) sum += c['a' + i] || 0;
    el.querySelectorAll('.poll-o button').forEach(b => {
      const i = +b.dataset.i, v = c['a' + i] || 0, pc = sum ? Math.round(v * 100 / sum) : 0;
      if (voted != null) { b.classList.add('done'); b.querySelector('.pb').style.width = pc + '%'; b.querySelector('.pp').textContent = pc + '%'; }
      b.classList.toggle('mine', voted === i);
    });
    el.querySelector('.poll-n').textContent = voted != null ? `${sum.toLocaleString()} хүн санал өгсөн` : 'Санал өгөөд үр дүнг хараарай';
  };
  el.querySelectorAll('.poll-o button').forEach(b => b.onclick = async () => {
    if (LS.get('en_vote', {})[id] != null) return;
    const i = +b.dataset.i, o = LS.get('en_vote', {}); o[id] = i; LS.set('en_vote', o);
    await Count.add(id, 'a' + i, 1); show(i);
  });
  show(mine ?? null);
}
function tipCTA() {
  return `<a class="xbox tipcta" href="#tip"><span>📩</span><div><h3>Мэдээлэл илгээх</h3><p>Таны орчинд юу болж байна? Зураг, бичлэгээ бидэнд илгээгээрэй.</p></div><em>→</em></a>`;
}
function homeExtras() {
  return `<div class="xrow"><div>${todayFive()}</div><div class="xcol">${historyBox()}${pollBox()}${tipCTA()}</div></div>`;
}

/* ---------- 8) Энэ мэдээ хэрэгтэй байсан уу ---------- */
function helpfulHTML(nid) {
  return `<div class="helpful" data-id="${nid}"><span class="hq">Энэ мэдээ танд хэрэгтэй байсан уу?</span>
   <button type="button" data-k="up">👍 Тийм</button><button type="button" data-k="down">👎 Үгүй</button><span class="hr"></span></div>`;
}
async function mountHelpful(nid) {
  const cm = $('#cmt'); if (!cm || $('.helpful')) return;
  cm.insertAdjacentHTML('beforebegin', helpfulHTML(nid));
  const el = $('.helpful'), id = 'help-' + nid, key = 'en_help';
  const show = async k => {
    const c = await Count.get(id), up = c.up || 0, dn = c.down || 0, s = up + dn;
    el.querySelectorAll('button').forEach(b => { b.disabled = true; b.classList.toggle('on', b.dataset.k === k); });
    el.querySelector('.hr').textContent = `Баярлалаа! ${s ? Math.round(up * 100 / s) + '% нь хэрэгтэй гэжээ' : ''}`;
  };
  el.querySelectorAll('button').forEach(b => b.onclick = async () => {
    const o = LS.get(key, {}); if (o[nid]) return; o[nid] = b.dataset.k; LS.set(key, o);
    await Count.add(id, b.dataset.k, 1); show(b.dataset.k);
  });
  const mine = LS.get(key, {})[nid]; if (mine) show(mine);
}

/* ---------- 7) Мэдээлэл илгээх хуудас ---------- */
const MAIL = 'development77779090@gmail.com', FBID = '61596689010537';
window.tipPage = function () {
  return `<div class="pg-hero" style="margin-top:28px"><div class="kicker">Enter News</div><h1>Мэдээлэл илгээх</h1>
   <p>Таны орчинд болж буй үйл явдал, асуудал, сонин хачин зүйлийг бидэнд мэдэгдээрэй. Зураг, бичлэгтэй бол илүү сайн. Шаардлагатай бол таны нэрийг нууцлана.</p></div>
  <section class="pg-sec tipwrap"><form class="cform" id="tipForm">
    <label>Таны нэр <small style="font-weight:400;color:#888">(заавал биш)</small><input name="name" placeholder="Нэр"></label>
    <label>Утас эсвэл имэйл<input name="from" required placeholder="Тантай холбогдох хаяг"></label>
    <label>Хаана болсон бэ?<input name="where" placeholder="Дүүрэг, хороо, газар"></label>
    <label>Хэзээ болсон бэ?<input name="when" placeholder="Өнөөдөр 14:00 гэх мэт"></label>
    <label class="full">Юу болсон бэ?<textarea name="msg" required placeholder="Болсон явдлыг товч бичнэ үү"></textarea></label>
    <label class="full">Зураг, бичлэг<input type="file" name="files" accept="image/*,video/*" multiple class="tipfile"><small style="font-weight:400;color:#777">Утаснаас: «Илгээх» дарахад Messenger, Gmail зэргээс сонгож файлтайгаа шууд илгээнэ. Компьютерээс: имэйл нээгдэх үед файлаа хавсаргана уу.</small></label>
    <label class="full chk"><input type="checkbox" name="anon"> Миний нэрийг нийтлэх үед нууцална уу</label>
    <div class="full" style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn btn-red" style="height:46px">📩 Илгээх</button>
      <a class="btn" style="height:46px;border:1px solid #111" href="https://m.me/${FBID}" target="_blank" rel="noopener">💬 Messenger-ээр бичих</a></div>
  </form>
  <div class="tipside"><h3>Юу илгээж болох вэ?</h3><ul><li>📸 Осол, гал түймэр, онцгой нөхцөл байдал</li><li>🏙 Зам, орчны асуудал, иргэдийн гомдол</li><li>🌟 Сайхан үйлс, амжилтын түүх</li><li>🎥 Сонирхолтой бичлэг, агшин</li></ul>
   <p>☎ <a href="tel:+97694222201">94222201</a><br>✉ ${MAIL}</p><p style="font-size:12px;color:#888">Илгээсэн мэдээллийг редакц шалгаж нягталсны дараа нийтэлнэ. Хувийн мэдээллийг гуравдагч этгээдэд дамжуулахгүй.</p></div></section>`;
};
async function sendTip(e) {
  e.preventDefault();
  const f = new FormData(e.target), files = [...(e.target.files.files || [])];
  const text = `[Enter News — Иргэний мэдээлэл]\nНэр: ${f.get('name') || '-'}${f.get('anon') ? ' (нууцлах)' : ''}\nХолбоо барих: ${f.get('from')}\nХаана: ${f.get('where') || '-'}\nХэзээ: ${f.get('when') || '-'}\n\n${f.get('msg')}`;
  if (files.length && navigator.canShare && navigator.canShare({ files })) {
    try { await navigator.share({ title: 'Enter News — мэдээлэл', text, files }); window.toast && toast('Баярлалаа! Мэдээллийг тань хүлээн авлаа.'); e.target.reset(); return; } catch (err) { if (err && err.name === 'AbortError') return; }
  }
  location.href = `mailto:${MAIL}?subject=${encodeURIComponent('[Enter News] Иргэний мэдээлэл')}&body=${encodeURIComponent(text + (files.length ? `\n\n(Хавсралт: ${files.map(x => x.name).join(', ')} — имэйлдээ хавсаргана уу)` : ''))}`;
  window.toast && toast(files.length ? 'Имэйл нээгдлээ. Зураг, бичлэгээ хавсаргаад илгээнэ үү.' : 'Имэйл нээгдлээ. «Илгээх» дарна уу.');
}

/* ---------- 5) Шуурхай анхааруулга ---------- */
function mountBreaking() {
  if ($('#enAlert') || !BREAKING.on) return;
  let text = BREAKING.text, href = BREAKING.href;
  if (BREAKING.on === 'auto') {
    const n = news().find(x => x.breaking) || news().map(x => [x, parseT(x.time)]).filter(x => x[1] && Date.now() - x[1] < BREAKING.hours * 36e5 && Date.now() >= x[1]).sort((a, b) => b[1] - a[1]).map(x => x[0])[0];
    if (!n) return; text = n.title; href = '#news-' + n.id;
  }
  if (!text || LS.get('en_alert_x', '') === text) return;
  const d = document.createElement('div'); d.id = 'enAlert'; d.setAttribute('role', 'alert');
  d.innerHTML = `<div class="wrap"><b class="al-tag"><i></i>ШУУРХАЙ МЭДЭЭ</b><a href="${esc(href || '#home')}">${esc(text)}</a><button aria-label="Хаах" title="Хаах">✕</button></div>`;
  const nav = $('#nav'); (nav || document.body.firstChild).after ? nav.after(d) : document.body.prepend(d);
  d.querySelector('button').onclick = () => { LS.set('en_alert_x', text); d.remove(); };
  d.querySelector('a').onclick = () => { LS.set('en_alert_x', text); d.remove(); };
}

/* ---------- 4) Enter дарж унш ---------- */
function enterPress() {
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href^="#news-"]');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.button || a.closest('.cb, #enAlert')) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    e.preventDefault();
    a.classList.add('en-press');
    const k = document.createElement('div'); k.className = 'en-key'; k.innerHTML = '<span>ENTER</span><b>↵</b>';
    document.body.appendChild(k);
    setTimeout(() => { location.hash = a.getAttribute('href').slice(1); }, 260);
    setTimeout(() => { k.remove(); a.classList.remove('en-press'); }, 700);
  }, true);
  // Гарын Enter товчоор сонгосон мэдээ рүү орох
  document.addEventListener('keydown', e => { if (e.key === 'Enter' && document.activeElement?.matches?.('a[href^="#news-"]')) { e.preventDefault(); document.activeElement.click(); } });
}

/* ---------- 12) Апп болгох (PWA) ---------- */
let installEvt = null;
function mountPWA() {
  if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('/sw.js').catch(() => {});
  const btn = $('#enInstall'); if (!btn) return;
  const standalone = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  if (standalone) { btn.remove(); return; }
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); installEvt = e; });
  btn.onclick = async () => {
    if (installEvt) { installEvt.prompt(); const r = await installEvt.userChoice; if (r.outcome === 'accepted') btn.remove(); installEvt = null; return; }
    const ios = /iphone|ipad|ipod/i.test(navigator.userAgent);
    showHelp(ios
      ? '<b>iPhone дээр апп болгох:</b><ol><li>Safari-аар enternews.mn-ийг нээнэ</li><li>Доорх <b>Share ⬆︎</b> товчийг дарна</li><li><b>«Add to Home Screen»</b> (Нүүр дэлгэцэнд нэмэх)-ийг сонгоно</li></ol>'
      : '<b>Утсан дээр апп болгох:</b><ol><li>Chrome-оор enternews.mn-ийг нээнэ</li><li>Баруун дээд <b>⋮</b> цэсийг дарна</li><li><b>«Install app»</b> эсвэл <b>«Add to Home screen»</b>-ийг сонгоно</li></ol><small>Компьютер дээр хаягийн мөрний баруун талын ⊕ тэмдгийг дарна.</small>');
  };
}
function showHelp(html) {
  let m = $('#enHelp'); if (m) m.remove();
  m = document.createElement('div'); m.id = 'enHelp';
  m.innerHTML = `<div class="hb"><img src="assets/icon-192.png" alt=""><div>${html}</div><button aria-label="Хаах">✕</button></div>`;
  document.body.appendChild(m);
  m.onclick = e => { if (e.target === m || e.target.tagName === 'BUTTON') m.remove(); };
}

/* ---------- Хуудас солигдох бүрт ---------- */
window.afterRoute = function (h) {
  const app = $('#app'); if (!app) return;
  if (h === 'home' || h === '') {
    const top = app.querySelector('section.top');
    if (top && !app.querySelector('.xrow')) { top.insertAdjacentHTML('afterend', homeExtras()); mountPoll(app); }
  }
  if (h.startsWith('news-')) mountHelpful(+h.slice(5));
  if (h === 'tip') { const f = $('#tipForm'); if (f) f.onsubmit = sendTip; }
};

/* ---------- Эхлэл ---------- */
function init() {
  const links = document.querySelector('.utility .links');
  const date = document.querySelector('#today');
  if (date && !$('#enInfo')) date.insertAdjacentHTML('afterend', '<div id="enInfo" class="empty"></div>');
  if (links && !$('#enInstall')) links.insertAdjacentHTML('afterbegin', '<a href="#tip" class="tiplink">📩 Мэдээлэл илгээх</a><button type="button" id="enInstall" class="instbtn">📲 Апп болгох</button>');
  const fl = [...document.querySelectorAll('footer h4')].find(x => x.textContent.trim() === 'Enter News');
  if (fl) fl.nextElementSibling.insertAdjacentHTML('beforeend', '<li><a href="#tip">Мэдээлэл илгээх</a></li>');
  loadInfo(); setInterval(loadInfo, 15 * 6e4);
  mountBreaking(); enterPress(); mountPWA();
  const h0 = location.hash.slice(1) || 'home';
  if (h0 === 'tip' && window.route) route(); else window.afterRoute(h0);
}
document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', init) : init();
})();
