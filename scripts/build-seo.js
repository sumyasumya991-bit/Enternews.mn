#!/usr/bin/env node
/* Enter News — SEO ба Facebook preview хуудсууд үүсгэгч
   ---------------------------------------------------------------
   Мэдээ нэмсэн бүрийн дараа ажиллуулна:   node scripts/build-seo.js

   Юу хийдэг вэ:
   1) index.html доторх N жагсаалтаас мэдээ бүрт  news/<id>/index.html  хуудас үүсгэнэ.
      Энэ хуудсанд мэдээний гарчиг, товч агуулга, зураг Facebook / Messenger / X-ийн
      preview-д зориулсан тагаар бичигдэнэ. Хүн нээхэд шууд  /#news-<id>  руу шилжинэ.
      Google ч мэдээний бичвэрийг энэ хуудаснаас уншиж индексжүүлнэ.
   2) sitemap.xml-ийг шинэчилнэ (Google-д бүх мэдээний жагсаалт).
   Устгагдсан мэдээний хуудсыг автоматаар цэвэрлэнэ. */
'use strict';
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.join(__dirname, '..');
const SITE = 'https://enternews.mn';
const html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');

/* ---- N жагсаалтыг уншина ---- */
const start = html.indexOf('\nlet N=[') + 1;
if (start < 1) throw new Error('index.html дотор "let N=[" олдсонгүй');
const end = html.indexOf('\n];', start);
const N = vm.runInNewContext(html.slice(start + 6, end + 3).replace(/;$/, ''), {});
const CATS = {};
const cm = /const CATS=\[([\s\S]*?)\];/.exec(html);
if (cm) for (const m of cm[1].matchAll(/id:'(\w+)',\s*name:'([^']+)'/g)) CATS[m[1]] = m[2];

/* ---- туслах функцууд ---- */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clip = (s, n) => { s = String(s || '').replace(/\s+/g, ' ').trim(); return s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, '') + '…' : s; };
const abs = u => !u ? '' : /^https?:\/\//.test(u) ? u : SITE + '/' + String(u).replace(/^\.?\//, '');
const isoDate = t => { const m = /(\d{4})\.(\d{2})\.(\d{2})\s+(\d{2}):(\d{2})/.exec(t || ''); return m ? `${m[1]}-${m[2]}-${m[3]}T${m[4]}:${m[5]}:00+08:00` : ''; };
const paras = b => String(b || '').trim().split(/\n\s*\n/).map(p => p.trim()).filter(Boolean);

function page(n) {
  const url = `${SITE}/news/${n.id}/`;
  const target = `/#news-${n.id}`;
  const title = n.title;
  const desc = clip(n.sub || paras(n.body)[0] || 'Enter News — Нэг товшилтоор дэлхийг мэд', 200);
  const img = abs(n.img) || `${SITE}/assets/og-image.jpg`;
  const date = isoDate(n.time);
  const section = CATS[n.cat] || '';
  const ld = {
    '@context': 'https://schema.org', '@type': 'NewsArticle',
    headline: clip(title, 110), description: desc, image: [img],
    mainEntityOfPage: url, inLanguage: 'mn', articleSection: section || undefined,
    datePublished: date || undefined, dateModified: date || undefined,
    author: { '@type': 'Organization', name: n.author || 'Enter News' },
    publisher: { '@type': 'NewsMediaOrganization', name: 'Enter News', logo: { '@type': 'ImageObject', url: `${SITE}/assets/icon-512.png` } }
  };
  const body = paras(n.body).map(p => p.startsWith('«') ? `<blockquote>${esc(p)}</blockquote>` : `<p>${esc(p)}</p>`).join('\n');
  return `<!DOCTYPE html>
<html lang="mn">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)} — Enter News</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Enter News">
<meta property="og:locale" content="mn_MN">
<meta property="og:url" content="${url}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="${esc(img)}">
<meta property="og:image:alt" content="${esc(title)}">
${date ? `<meta property="article:published_time" content="${date}">\n` : ''}${section ? `<meta property="article:section" content="${esc(section)}">\n` : ''}<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="${esc(img)}">
<link rel="icon" type="image/svg+xml" href="/assets/favicon.svg">
<script type="application/ld+json">${JSON.stringify(ld).replace(/</g, '\\u003c')}</script>
<script>location.replace(${JSON.stringify(target)});</script>
<noscript><meta http-equiv="refresh" content="0; url=${target}"></noscript>
<style>body{font-family:Inter,system-ui,sans-serif;max-width:760px;margin:40px auto;padding:0 20px;line-height:1.7;color:#141414}a{color:#e41e26}img{max-width:100%}blockquote{border-left:4px solid #e41e26;margin:0;padding-left:16px;font-weight:700}</style>
</head>
<body>
<p><a href="/">Enter News</a>${section ? ` / ${esc(section)}` : ''}</p>
<article>
<h1>${esc(title)}</h1>
<p><b>${esc(n.sub || '')}</b></p>
<img src="${esc(img)}" alt="${esc(title)}">
${body}
<p><small>${esc(n.author || 'Enter News')}${n.time ? ' · ' + esc(n.time) : ''}</small></p>
</article>
<p><a href="${target}">Мэдээг Enter News дээр унших →</a></p>
</body>
</html>
`;
}

/* ---- хуудсуудыг бичнэ ---- */
const outDir = path.join(ROOT, 'news');
fs.mkdirSync(outDir, { recursive: true });
const ids = new Set();
for (const n of N) {
  if (!n || !n.id || !n.title) continue;
  ids.add(String(n.id));
  const d = path.join(outDir, String(n.id));
  fs.mkdirSync(d, { recursive: true });
  fs.writeFileSync(path.join(d, 'index.html'), page(n));
}
for (const d of fs.readdirSync(outDir)) {
  if (/^\d+$/.test(d) && !ids.has(d)) fs.rmSync(path.join(outDir, d), { recursive: true, force: true });
}

/* ---- sitemap.xml ---- */
const today = new Date().toISOString().slice(0, 10);
const urls = [`  <url><loc>${SITE}/</loc><lastmod>${today}</lastmod><changefreq>hourly</changefreq><priority>1.0</priority></url>`];
for (const n of N) {
  if (!n || !n.id || !n.title) continue;
  const d = isoDate(n.time);
  urls.push(`  <url><loc>${SITE}/news/${n.id}/</loc>${d ? `<lastmod>${d.slice(0, 10)}</lastmod>` : ''}<priority>0.8</priority></url>`);
}
fs.writeFileSync(path.join(ROOT, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);

console.log(`✓ ${ids.size} мэдээний preview хуудас, sitemap.xml шинэчлэгдлээ`);
