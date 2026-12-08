// Bouwt de site: leest src/ en schrijft de pagina's rechtstreeks in de projectmap (index.html, fr/, img/ ...).
// Pas de gebouwde bestanden nooit met de hand aan: de volgende bouw overschrijft ze. De bron staat in src/.
// Welke bestanden gebouwd zijn, staat in .claude/gebouwd.json; alleen die worden bij een volgende bouw opgeruimd.
// Gebruik: ELECTRON_RUN_AS_NODE=1 "<pad naar VS Code>/Code.exe" .claude/build.js
const fs = require('fs');
const path = require('path');
const crypto = require('crypto');

const ROOT = path.resolve(__dirname, '..');
const SRC = path.join(ROOT, 'src');
const SITE = ROOT;
// mappen en bestanden waar de bouw nooit in schrijft of iets uit verwijdert
const BESCHERMD = ['src', '.claude', 'docs', '_ontwerp', '.superpowers', '.git', '.vscode', 'node_modules', 'OPLEVERING.md'];
const LIJST = path.join(__dirname, 'gebouwd.json');
const HOST = 'https://www.vanengelandbv.be';
const LANGS = ['nl', 'fr', 'en', 'de'];
const HTMLLANG = { nl: 'nl-BE', fr: 'fr-BE', en: 'en', de: 'de' };

const lees = (p) => fs.readFileSync(path.join(SRC, p), 'utf8');
const json = (p) => JSON.parse(lees(p));
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// ---------- teksten laden en vergelijken ----------
const teksten = {};
for (const l of LANGS) teksten[l] = json(`teksten/${l}.json`);
const gedeeld = json('teksten/gedeeld.json');

// lijsten apart bijhouden: een lege lijst heeft geen sleutels, maar moet wel in elke taal bestaan
function sleutels(o, voor = '', uit = [], lijsten = new Set()) {
  if (Array.isArray(o)) { lijsten.add(voor.slice(0, -1)); o.forEach((v, i) => sleutels(v, `${voor}${i}.`, uit, lijsten)); }
  else if (o && typeof o === 'object') for (const k of Object.keys(o)) sleutels(o[k], `${voor}${k}.`, uit, lijsten);
  else uit.push(voor.slice(0, -1));
  return uit;
}
const alle = new Set();
const per = {};
for (const l of LANGS) {
  const lijsten = new Set();
  per[l] = new Set(sleutels(teksten[l], '', [], lijsten));
  for (const pad of lijsten) per[l].add(`${pad} (lijst, mag leeg zijn: [])`);
  for (const k of per[l]) alle.add(k);
}
let ontbreekt = 0;
for (const l of LANGS) {
  const mis = [...alle].filter((k) => !per[l].has(k));
  if (mis.length) { ontbreekt += mis.length; console.error(`FOUT: ${l}.json mist ${mis.length} sleutel(s):\n  ${mis.join('\n  ')}`); }
}
if (ontbreekt) { console.error('\nNiets geschreven. Vul de ontbrekende sleutels aan en bouw opnieuw.'); process.exit(1); }

function haal(lang, sleutel) {
  let o = teksten[lang];
  for (const deel of sleutel.split('.')) {
    if (o == null || !(deel in Object(o))) throw new Error(`Tekst "${sleutel}" bestaat niet in ${lang}.json`);
    o = o[deel];
  }
  return o;
}

// ---------- pagina's en adressen ----------
const paginas = json('paginas.json');
const padVan = (id, lang) => {
  const p = paginas.find((x) => x.id === id);
  if (!p) throw new Error(`Onbekende pagina "${id}"`);
  return p.pad[lang] || p.pad.nl;
};
const url = (id, lang) => '/' + padVan(id, lang).replace(/index\.html$/, '');

// ---------- foto's ----------
const fotoPad = path.join(SRC, 'img', 'fotos.json');
const fotos = fs.existsSync(fotoPad) ? JSON.parse(fs.readFileSync(fotoPad, 'utf8')) : {};
function foto(naam, { alt = '', sizes = '100vw', klasse = '', eerst = false, direct = false } = {}) {
  const f = fotos[naam];
  if (!f) throw new Error(`Onbekende foto "${naam}". Voeg ze toe in .claude/fotos.json en zet ze om.`);
  const set = (ext) => f.breedtes.map((b) => `/img/${naam}-${b}.${ext} ${b}w`).join(', ');
  const midden = f.breedtes[Math.min(1, f.breedtes.length - 1)];
  const laden = eerst ? 'fetchpriority="high" decoding="async"' : direct ? 'decoding="async"' : 'loading="lazy" decoding="async"';
  return `<picture${klasse ? ` class="${klasse}"` : ''}><source type="image/webp" srcset="${set('webp')}" sizes="${sizes}">` +
    `<img src="/img/${naam}-${midden}.jpg" srcset="${set('jpg')}" sizes="${sizes}" alt="${esc(alt)}" width="${f.w}" height="${f.h}" ${laden}></picture>`;
}
const fotoUrl = (naam, breedte, ext = 'jpg') => {
  const f = fotos[naam];
  if (!f) throw new Error(`Onbekende foto "${naam}"`);
  const b = f.breedtes.includes(breedte) ? breedte : f.breedtes[f.breedtes.length - 1];
  return `/img/${naam}-${b}.${ext}`;
};

// ---------- versienummers ----------
const hash = (p) => (fs.existsSync(path.join(SRC, p)) ? crypto.createHash('sha1').update(fs.readFileSync(path.join(SRC, p))).digest('hex').slice(0, 8) : '0');
const v = { css: hash('style.css'), js: hash('style.js') };

// ---------- pagina's opbouwen (eerst alles in het geheugen) ----------
for (const k of Object.keys(require.cache)) if (k.startsWith(SRC)) delete require.cache[k];
const kader = require(path.join(SRC, 'delen', 'kader.js'));
const uit = [];
for (const p of paginas) {
  for (const lang of Object.keys(p.pad)) {
    const c = {
      lang, id: p.id, index: !!p.index, htmlLang: HTMLLANG[lang], host: HOST, langs: LANGS, v, g: gedeeld, paginas,
      t: (s) => haal(lang, s),
      tt: (l, s) => haal(l, s),
      url: (id, l = lang) => url(id, l),
      abs: (id, l = lang) => HOST + url(id, l),
      foto, fotoUrl, esc,
    };
    const inhoud = require(path.join(SRC, 'paginas', `${p.id}.js`))(c);
    uit.push({ pad: p.pad[lang], html: kader(c, inhoud) });
  }
}

// ---------- schrijven ----------
// We overschrijven wat er staat en ruimen achteraf alleen op wat een vorige bouw zelf geschreven had.
const geschreven = new Set();
const relatief = (d) => path.relative(ROOT, path.resolve(d)).split(path.sep).join('/');
const merk = (d) => {
  const r = relatief(d);
  if (r.startsWith('..') || BESCHERMD.includes(r.split('/')[0])) throw new Error(`De bouw mag niet schrijven naar ${r}`);
  geschreven.add(r);
};
const schrijf = (pad, inhoud) => { const d = path.join(SITE, pad); merk(d); fs.mkdirSync(path.dirname(d), { recursive: true }); fs.writeFileSync(d, inhoud); };
for (const u of uit) schrijf(u.pad, u.html);

function kopieer(van, naar, sla = () => false) {
  if (!fs.existsSync(van)) return;
  const st = fs.statSync(van);
  if (st.isDirectory()) { for (const f of fs.readdirSync(van)) kopieer(path.join(van, f), path.join(naar, f), sla); return; }
  if (sla(van)) return;
  merk(naar);
  fs.mkdirSync(path.dirname(naar), { recursive: true });
  fs.copyFileSync(van, naar);
}
kopieer(path.join(SRC, 'vast'), SITE);
kopieer(path.join(SRC, 'img'), path.join(SITE, 'img'), (p) => p.endsWith('fotos.json'));
kopieer(path.join(SRC, 'fonts'), path.join(SITE, 'fonts'), (p) => p.endsWith('.txt'));
kopieer(path.join(SRC, 'documenten'), path.join(SITE, 'documenten'));
for (const f of ['style.css', 'style.js', 'contact.php']) kopieer(path.join(SRC, f), path.join(SITE, f));

// ---------- sitemap ----------
// wijzigingsdatum per pagina: het jongste bronbestand dat de inhoud van die pagina bepaalt (niet de opmaak)
const gewijzigd = (bestand) => fs.statSync(path.join(SRC, bestand)).mtimeMs;
const gedeeldGewijzigd = Math.max(...['teksten/gedeeld.json', 'paginas.json', 'delen/kader.js', 'delen/stukken.js', 'delen/seo.js'].map(gewijzigd));
const lastmod = (id, lang) => new Date(Math.max(gedeeldGewijzigd, gewijzigd(`paginas/${id}.js`), gewijzigd(`teksten/${lang}.json`))).toISOString().slice(0, 10);
let sm = '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n';
for (const p of paginas.filter((x) => x.index)) {
  for (const lang of LANGS) {
    sm += `  <url>\n    <loc>${HOST}${url(p.id, lang)}</loc>\n    <lastmod>${lastmod(p.id, lang)}</lastmod>\n`;
    for (const l of LANGS) sm += `    <xhtml:link rel="alternate" hreflang="${HTMLLANG[l]}" href="${HOST}${url(p.id, l)}"/>\n`;
    sm += `    <xhtml:link rel="alternate" hreflang="x-default" href="${HOST}${url(p.id, 'nl')}"/>\n  </url>\n`;
  }
}
sm += '</urlset>\n';
schrijf('sitemap.xml', sm);

// ---------- opruimen: alleen bestanden die een vorige bouw geschreven had en die nu niet meer bestaan ----------
const vorige = fs.existsSync(LIJST) ? JSON.parse(fs.readFileSync(LIJST, 'utf8')) : [];
let opgeruimd = 0;
for (const r of vorige) {
  if (geschreven.has(r) || r.startsWith('..') || path.isAbsolute(r) || BESCHERMD.includes(r.split('/')[0])) continue;
  const d = path.join(ROOT, r);
  if (fs.existsSync(d) && fs.statSync(d).isFile()) { fs.unlinkSync(d); opgeruimd++; }
  const map = path.dirname(d);
  try { if (map !== ROOT && !fs.readdirSync(map).length) fs.rmdirSync(map); } catch (e) { /* map in gebruik: laat staan */ }
}
fs.writeFileSync(LIJST, JSON.stringify([...geschreven].sort(), null, 1) + '\n');

console.log(`Gebouwd: ${uit.length} pagina's in de projectmap (css ${v.css}, js ${v.js})${opgeruimd ? `, ${opgeruimd} oud bestand(en) opgeruimd` : ''}.`);
