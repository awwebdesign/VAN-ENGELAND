// Controleert de gebouwde site in de projectmap. Eindigt met code 1 bij een fout.
// Welke bestanden bij de site horen, staat in .claude/gebouwd.json (geschreven door build.js).
// Gebruik: node .claude/check.js
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const SITE = ROOT;
const LIJST = path.join(__dirname, 'gebouwd.json');
const HOST = 'https://www.vanengelandbv.be';
const LANGS = { nl: 'nl-BE', fr: 'fr-BE', en: 'en', de: 'de' };
// Domeinen waar een gewone link in de tekst naartoe mag gaan (exacte hostnaam).
const EXTERN_OK = ['www.globalgap.org', 'www.awwebdesign.be', 'www.google.com'];
// De adressen uit hoofdstuk 7 van het ontwerp, hier vast opgeschreven: zo valt een tikfout in paginas.json op.
const VERWACHT = [
  'index.html', 'over-ons.html', 'teelt-en-assortiment.html', 'kwaliteit-en-certificaten.html', 'vacatures.html', 'contact.html', 'privacy.html',
  'fr/index.html', 'fr/a-propos.html', 'fr/culture-et-assortiment.html', 'fr/qualite-et-certificats.html', 'fr/offres-d-emploi.html', 'fr/contact.html', 'fr/confidentialite.html',
  'en/index.html', 'en/about.html', 'en/crops-and-range.html', 'en/quality-and-certificates.html', 'en/jobs.html', 'en/contact.html', 'en/privacy.html',
  'de/index.html', 'de/ueber-uns.html', 'de/kulturen-und-sortiment.html', 'de/qualitaet-und-zertifikate.html', 'de/stellenangebote.html', 'de/kontakt.html', 'de/datenschutz.html',
  'bedankt.html', 'fr/merci.html', 'en/thank-you.html', 'de/danke.html', '404.html',
];
// Het palet uit het ontwerp. Elke andere kleur in style.css is een fout.
const PALET = [
  '#f3f3f1', '#fbfbfa', '#171512', '#141210', '#b82f28', '#65625c',      // papier, wit, inkt, grond, rood, dof
  '#e7e9ec', '#f1f2f2', '#f7f7f6', '#e9ebee', '#f6f6f5',                  // verloop achter de studiofoto's
  '#a8a39a', '#dedad2', '#a39e94', '#fff', '#000',                        // tekst op de donkere voettekst, wit, masker
];

const fouten = [];
const fout = (nr, waar, wat) => fouten.push(`[${nr}] ${waar}: ${wat}`);

if (!fs.existsSync(LIJST)) {
  console.error('FOUT: er is nog niet gebouwd (.claude/gebouwd.json ontbreekt). Bouw eerst met node .claude/build.js');
  process.exit(1);
}

const paginas = JSON.parse(fs.readFileSync(path.join(ROOT, 'src', 'paginas.json'), 'utf8'));

const rel = (p) => path.relative(SITE, p).split(path.sep).join('/');
// alleen de bestanden van de site zelf, niet de bronnen ernaast
const alles = JSON.parse(fs.readFileSync(LIJST, 'utf8')).map((r) => path.join(SITE, r));
for (const p of alles) if (!fs.existsSync(p)) { console.error(`FOUT: ${rel(p)} staat in gebouwd.json maar bestaat niet. Bouw opnieuw.`); process.exit(1); }
const htmls = alles.filter((p) => p.endsWith('.html')).map(rel).sort();

// 1 · exact de verwachte pagina's
const uitPaginas = [];
for (const p of paginas) for (const pad of Object.values(p.pad)) uitPaginas.push(pad);
for (const v of VERWACHT) {
  if (!uitPaginas.includes(v)) fout(1, 'paginas.json', `adres uit het ontwerp ontbreekt: ${v}`);
  if (!htmls.includes(v)) fout(1, v, 'pagina ontbreekt');
}
for (const h of htmls) if (!VERWACHT.includes(h)) fout(1, h, 'onverwachte pagina');

// hulp: pad van een url binnen de site
function doel(url, vanaf) {
  let u = url.split('#')[0].split('?')[0];
  if (u === '') return null;
  if (!u.startsWith('/')) u = path.posix.join(path.posix.dirname('/' + vanaf), u);
  if (u.endsWith('/')) u += 'index.html';
  return u.replace(/^\//, '');
}
// 'bestaat' betekent: hoort bij de gebouwde site (een bronbestand in src/ telt niet)
const vanSite = new Set(alles.map(rel));
const bestaat = (p) => vanSite.has(p);
const padVan = new Map(); // pad -> {id, lang}
for (const p of paginas) for (const [lang, pad] of Object.entries(p.pad)) padVan.set(pad, { id: p.id, lang, index: !!p.index });
const urlVan = (pad) => HOST + '/' + pad.replace(/index\.html$/, '');
// van een volledig adres op de eigen host naar het bestand in site/
const bestandVan = (url) => { let p = url.slice(HOST.length + 1).split('#')[0].split('?')[0]; if (p === '' || p.endsWith('/')) p += 'index.html'; return p; };

const hreflangs = new Map();
const langVan = new Map();
const gebruikt = new Set(); // bestanden in img/ waar een pagina naar verwijst

for (const h of htmls) {
  const html = fs.readFileSync(path.join(SITE, h), 'utf8');
  const info = padVan.get(h);
  if (!info) continue;

  // 2 · interne links en bronnen
  const refs = [...html.matchAll(/\s(?:href|src|action|poster)="([^"]*)"/g)].map((m) => m[1]);
  const srcsets = [...html.matchAll(/\ssrcset="([^"]*)"/g)].flatMap((m) => m[1].split(',').map((s) => s.trim().split(/\s+/)[0]));
  for (const r of [...refs, ...srcsets]) {
    if (/^(mailto:|tel:|#|data:)/.test(r)) continue;
    if (/^https?:\/\//.test(r)) continue;
    const d = doel(r, h);
    if (d && !bestaat(d)) fout(2, h, `dode link of bron: ${r}`);
    if (d && d.startsWith('img/')) gebruikt.add(d);
  }

  // 5 · niets laden van een ander domein
  const laad = [
    ...[...html.matchAll(/<(?:img|script|source|iframe|video|audio)\b[^>]*\ssrc(?:set)?="(https?:\/\/[^"]*)"/g)].map((m) => m[1]),
    ...[...html.matchAll(/<link\b[^>]*\shref="(https?:\/\/[^"]*)"[^>]*>/g)].filter((m) => !/rel="(canonical|alternate)"/.test(m[0])).map((m) => m[1]),
  ];
  for (const l of laad) fout(5, h, `laadt van een ander domein: ${l}`);
  for (const m of html.matchAll(/<a\b[^>]*\shref="(https?:\/\/[^"]*)"/g)) {
    let host = '';
    try { host = new URL(m[1].replace(/&amp;/g, '&')).hostname; } catch (e) { /* ongeldig adres */ }
    if (!EXTERN_OK.includes(host)) fout(5, h, `onverwachte externe link: ${m[1]}`);
  }

  // 4 · kop van de pagina
  const lang = (html.match(/<html[^>]*\slang="([^"]*)"/) || [])[1];
  langVan.set(h, lang);
  const verwachteLang = info.id === '404' ? 'nl-BE' : LANGS[info.lang];
  if (lang !== verwachteLang) fout(4, h, `lang is "${lang}", verwacht "${verwachteLang}"`);
  const h1 = (html.match(/<h1[\s>]/g) || []).length;
  if (h1 !== 1) fout(4, h, `${h1} keer <h1>, verwacht 1`);
  const title = (html.match(/<title>([^<]*)<\/title>/) || [])[1] || '';
  if (!title) fout(4, h, 'geen <title>');
  const titelTekst = title.replace(/&amp;/g, '&');
  if (titelTekst.length > 60) fout(4, h, `<title> telt ${titelTekst.length} tekens (max 60): ${titelTekst}`);
  const besch = (html.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
  if (!besch) fout(4, h, 'geen beschrijving');
  if (besch.replace(/&amp;/g, '&').length > 150) fout(4, h, `beschrijving telt ${besch.length} tekens (max 150)`);
  const canon = (html.match(/<link rel="canonical" href="([^"]*)"/) || [])[1];
  if (info.index) {
    if (canon !== urlVan(h)) fout(4, h, `canonical is "${canon}", verwacht "${urlVan(h)}"`);
    if (/<meta name="robots" content="[^"]*noindex/.test(html)) fout(4, h, 'indexeerbare pagina heeft noindex');
    // deelafbeelding moet bestaan
    const og = (html.match(/<meta property="og:image" content="([^"]*)"/) || [])[1];
    if (!og) fout(9, h, 'geen og:image');
    else if (!og.startsWith(HOST + '/') || !bestaat(bestandVan(og))) fout(9, h, `og:image bestaat niet: ${og}`);
    else gebruikt.add(bestandVan(og));
  } else if (!/<meta name="robots" content="[^"]*noindex/.test(html)) fout(4, h, 'niet-indexeerbare pagina mist noindex');

  // 3 · hreflang
  if (info.index) {
    const alt = new Map([...html.matchAll(/<link rel="alternate" hreflang="([^"]*)" href="([^"]*)"/g)].map((m) => [m[1], m[2]]));
    for (const code of [...Object.values(LANGS), 'x-default']) if (!alt.has(code)) fout(3, h, `hreflang ${code} ontbreekt`);
    hreflangs.set(h, alt);
  }

  // 6 · afbeeldingen
  for (const m of html.matchAll(/<img\b[^>]*>/g)) {
    for (const attr of ['alt', 'width', 'height']) if (!new RegExp(`\\s${attr}="`).test(m[0])) fout(6, h, `<img> zonder ${attr}: ${m[0].slice(0, 90)}`);
  }

  // 7 · JSON-LD: geldige JSON, en adressen op de eigen host moeten bestaan
  for (const m of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    let data = null;
    try { data = JSON.parse(m[1]); } catch (e) { fout(7, h, `ongeldige JSON-LD: ${e.message}`); continue; }
    (function zoek(o, sleutel) {
      if (typeof o === 'string') {
        if (o.startsWith(HOST + '/') && !o.includes('#') && !bestaat(bestandVan(o))) fout(7, h, `JSON-LD verwijst naar iets dat niet bestaat: ${o}`);
        if (o.startsWith(HOST + '/img/')) gebruikt.add(bestandVan(o));
        if (sleutel === 'serviceType' && o.length > 60) fout(7, h, `serviceType is een hele zin (${o.length} tekens)`);
      } else if (Array.isArray(o)) o.forEach((x) => zoek(x, sleutel));
      else if (o && typeof o === 'object') for (const k of Object.keys(o)) zoek(o[k], k);
    })(data, '');
    // het bedrijf is in elke taal hetzelfde ding: zelfde @id, zelfde url
    for (const n of data['@graph'] || []) {
      if (n['@id'] === `${HOST}/#bedrijf` && n.url && n.url !== `${HOST}/`) fout(7, h, `het bedrijf heeft url ${n.url}, verwacht ${HOST}/`);
    }
  }

  // 11 · voettekst: de zes pagina's, de route, het certificaat en (behalve op Contact) de aanvraagknop
  const voet = (html.match(/<footer class="eind">[\s\S]*?<\/footer>/) || [''])[0];
  if (!voet) fout(11, h, 'geen voettekst');
  else {
    const adres = (id) => '/' + paginas.find((p) => p.id === id).pad[info.lang].replace(/index\.html$/, '');
    const nav = (voet.match(/<nav class="eind-nav"[\s\S]*?<\/nav>/) || [''])[0];
    for (const id of ['home', 'over-ons', 'teelt', 'kwaliteit', 'vacatures', 'contact']) if (!nav.includes(`href="${adres(id)}"`)) fout(11, h, `paginalijst in de voettekst mist ${id}`);
    if ((nav.match(/aria-current="page"/g) || []).length > 1) fout(11, h, 'meer dan één huidige pagina in de voettekst');
    if (!voet.includes('href="https://www.google.com/maps/')) fout(11, h, 'voettekst mist de routebeschrijving');
    if (!/<div class="eind-cert">/.test(voet)) fout(11, h, 'voettekst mist het certificaat');
    const knop = voet.includes(`href="${adres('contact')}#aanvraag"`);
    if (info.id === 'contact' && knop) fout(11, h, 'aanvraagknop in de voettekst hoort niet op Contact');
    if (info.id !== 'contact' && !knop) fout(11, h, 'voettekst mist de aanvraagknop');
    if (!/<div class="eind-beeld"[^>]*><picture>/.test(voet)) fout(11, h, 'voettekst mist de foto');
  }

  // 12 · teelten en reviews: hoofdproduct en de andere teelten, "op maat" zichtbaar, reviews zonder aantal
  if (/class="lijst"/.test(html)) fout(12, h, 'de oude teeltenlijst staat er nog');
  if (info.id === 'teelt' || info.id === 'kwaliteit') {
    const lijsten = [...html.matchAll(/<ul class="teelten-namen"[^>]*>([\s\S]*?)<\/ul>/g)].map((m) => (m[1].match(/<li>/g) || []).length);
    if (lijsten.join('+') !== '1+14') fout(12, h, `teelten staan als ${lijsten.join('+') || 'niets'}, verwacht 1+14`);
    const fotos = (html.match(/<figure class="teelten-foto"/g) || []).length;
    if (info.id === 'teelt' && fotos !== 3) fout(12, h, `${fotos} foto's bij de teelten, verwacht 3`);
  }
  if (info.id === 'teelt' && !new RegExp(`<div class="maat" data-opkomst><p>[^<]+</p><a class="pil" href="[^"]*#aanvraag"`).test(html)) fout(12, h, 'de teelten missen de zin over op maat met de aanvraagknop');
  if (info.id === 'home') {
    if (!/<span class="zin-maat">[^<]+<\/span>/.test(html)) fout(12, h, 'de zin met de teelten eindigt niet met "op maat"');
    if (/class="label sleutel"|<span class="w">/.test(html)) fout(12, h, 'de wintertelen staan nog apart aangeduid');
    if (/scene-boven/.test(html) || !/<div class="scene-onder scene-hoofd">/.test(html)) fout(12, h, 'de sla-scène heeft de nieuwe opbouw niet');
    const stemmen = (html.match(/<section class="blok blok--wit stemmen">[\s\S]*?<\/section>/) || [''])[0];
    const aantal = (stemmen.match(/<figure><blockquote[^>]*><p>[^<]+<\/p><\/blockquote><figcaption class="label">[^<]+<\/figcaption><\/figure>/g) || []).length;
    if (aantal !== 5) fout(12, h, `${aantal} reviews, verwacht 5`);
    if (/\b16\b/.test(stemmen.replace(/<[^>]+>/g, ' '))) fout(12, h, 'het aantal reviews staat er nog');
    if (!stemmen.includes('href="https://www.google.com/maps/')) fout(12, h, 'de reviews missen de link naar Google');
    if (info.lang !== 'nl' && !/<blockquote lang="nl">/.test(stemmen)) fout(12, h, 'de reviews missen lang="nl"');
  }

  // 13 · feedback van de klant (17 dec 2026): juist e-mailadres, geen familiefoto's, vier verschillende stadia,
  //      "het hele jaar door" in plaats van winterteelt, koolsoorten in het assortiment, behandelingen op de teeltpagina
  if (/vanengelandbvba\.be/.test(html)) fout(13, h, 'het oude e-mailadres (bvba) staat er nog');
  if (/\/img\/(familie|familie-serre|door-de-serre)-/.test(html)) fout(13, h, 'er staat nog een familiefoto op');
  for (const lijst of html.matchAll(/<ol class="(?:stadia|band-stappen) label"[^>]*>([\s\S]*?)<\/ol>/g)) {
    const labels = [...lijst[1].matchAll(/<li>([^<]+)<\/li>/g)].map((m) => m[1]);
    if (labels.length !== 4 || new Set(labels).size !== 4) fout(13, h, `de vier stadia zijn niet verschillend: ${labels.join(', ')}`);
  }
  if (info.id === 'teelt') {
    if (!/<div class="teelten-groep teelten-groep--jaar"/.test(html)) fout(13, h, 'de rij "het hele jaar door" ontbreekt');
    // de behandeling bij het zaaien is een eigen scène: foto, naam, kernzin, drie regels en de aanvraagknop
    const drip = (html.match(/<section class="drip">[\s\S]*?<\/section>/) || [''])[0];
    if (!drip) fout(13, h, 'de scène over de behandeling bij het zaaien ontbreekt');
    else {
      if (!/<figure class="drip-beeld"[^>]*><picture>/.test(drip)) fout(13, h, 'de Phytodrip-scène mist de foto');
      if (!/<h2 class="drip-naam"[^>]*>Phytodrip<\/h2>/.test(drip)) fout(13, h, 'de Phytodrip-scène mist de naam');
      if (!/<p class="drip-zin"[^>]*>[^<]+<\/p>/.test(drip)) fout(13, h, 'de Phytodrip-scène mist de kernzin');
      const rijen = (drip.match(/<div><dt>[^<]+<\/dt><dd>[^<]+<\/dd><\/div>/g) || []).length;
      if (rijen !== 3) fout(13, h, `${rijen} regels in de Phytodrip-scène, verwacht 3`);
      if (!/<a class="pil pil--licht" href="[^"]*#aanvraag"/.test(drip)) fout(13, h, 'de Phytodrip-scène mist de aanvraagknop');
    }
  }

  // 8 · resten van sjablonen
  const zonderScript = html.replace(/<script[\s\S]*?<\/script>/g, '');
  for (const rest of ['{{', '}}', '{tot}', 'undefined', '[object Object]', 'NaN']) if (zonderScript.includes(rest)) fout(8, h, `bevat "${rest}"`);
}

// 3 · hreflang wijst terug, en naar een pagina in de taal die erbij staat
for (const [h, alt] of hreflangs) {
  for (const [code, url] of alt) {
    if (!url.startsWith(HOST + '/')) { fout(3, h, `hreflang ${code} wijst buiten de site: ${url}`); continue; }
    const pad = bestandVan(url);
    const terug = hreflangs.get(pad);
    if (!terug) { fout(3, h, `hreflang ${code} wijst naar ${pad}, die geen hreflang heeft`); continue; }
    if (![...terug.values()].includes(urlVan(h))) fout(3, h, `${pad} wijst niet terug`);
    const taalDoel = langVan.get(pad);
    const verwachteTaal = code === 'x-default' ? 'nl-BE' : code;
    if (taalDoel !== verwachteTaal) fout(3, h, `hreflang ${code} wijst naar ${pad}, maar die pagina is in "${taalDoel}"`);
  }
}

// 5 en 10 · CSS: niets van buiten, en alleen kleuren uit het palet
for (const css of alles.filter((p) => p.endsWith('.css'))) {
  const t = fs.readFileSync(css, 'utf8');
  for (const m of t.matchAll(/url\(\s*['"]?(https?:\/\/[^'")]+)/g)) fout(5, rel(css), `laadt van een ander domein: ${m[1]}`);
  for (const m of t.matchAll(/@import\s+[^;]+/g)) fout(5, rel(css), `@import: ${m[0]}`);
  for (const m of t.matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/g)) {
    if (/^(data:|https?:)/.test(m[1])) continue;
    const d = doel(m[1], rel(css));
    if (d && !bestaat(d)) fout(2, rel(css), `dode bron: ${m[1]}`);
  }
  const zonderCommentaar = t.replace(/\/\*[\s\S]*?\*\//g, '');
  const kleuren = new Set([...zonderCommentaar.matchAll(/#[0-9a-fA-F]{3,8}\b/g)].map((m) => m[0].toLowerCase()));
  for (const k of kleuren) if (!PALET.includes(k)) fout(10, rel(css), `kleur buiten het palet: ${k}`);
}

// 6 · foto's die niemand gebruikt
for (const f of alles.map(rel).filter((p) => p.startsWith('img/'))) {
  if (!gebruikt.has(f)) fout(6, f, 'staat in site/img maar geen pagina gebruikt dit bestand');
}

// 9 · sitemap: precies de indexeerbare pagina's, elk met vijf taalverwijzingen, en alles bestaat
const smPad = path.join(SITE, 'sitemap.xml');
if (!fs.existsSync(smPad)) fout(9, 'sitemap.xml', 'ontbreekt');
else {
  const sm = fs.readFileSync(smPad, 'utf8');
  const blokken = sm.split('<url>').slice(1);
  const locs = blokken.map((b) => (b.match(/<loc>([^<]*)<\/loc>/) || [])[1]);
  const moet = [...padVan].filter(([, i]) => i.index).map(([pad]) => urlVan(pad));
  for (const u of moet) if (!locs.includes(u)) fout(9, 'sitemap.xml', `ontbreekt: ${u}`);
  for (const u of locs) if (!moet.includes(u)) fout(9, 'sitemap.xml', `hoort er niet in: ${u}`);
  for (const b of blokken) {
    const loc = (b.match(/<loc>([^<]*)<\/loc>/) || [])[1];
    const links = [...b.matchAll(/<xhtml:link rel="alternate" hreflang="[^"]*" href="([^"]*)"/g)].map((m) => m[1]);
    if (links.length !== 5) fout(9, 'sitemap.xml', `${loc} heeft ${links.length} taalverwijzingen, verwacht 5`);
    for (const l of [loc, ...links]) if (!l || !l.startsWith(HOST + '/') || !bestaat(bestandVan(l))) fout(9, 'sitemap.xml', `adres bestaat niet: ${l}`);
    if (!/<lastmod>\d{4}-\d{2}-\d{2}<\/lastmod>/.test(b)) fout(9, 'sitemap.xml', `${loc} mist een geldige lastmod`);
  }
}

const perNr = {};
for (const f of fouten) { const nr = f.match(/^\[(\d+)\]/)[1]; perNr[nr] = (perNr[nr] || 0) + 1; }
const namen = { 1: "pagina's", 2: 'links en bronnen', 3: 'hreflang', 4: 'kop van de pagina', 5: 'andere domeinen', 6: 'afbeeldingen', 7: 'JSON-LD', 8: 'sjabloonresten', 9: 'sitemap en deelafbeelding', 11: 'voettekst', 12: 'teelten en reviews', 13: 'feedback van de klant', 10: 'kleuren' };
for (const nr of Object.keys(namen)) console.log(`${perNr[nr] ? 'FOUT' : 'ok  '} ${nr.padStart(2)} · ${namen[nr]}${perNr[nr] ? ` (${perNr[nr]})` : ''}`);
if (fouten.length) {
  // zelfde fout op veel pagina's: één regel met het aantal
  const groep = new Map();
  for (const f of fouten) { const m = f.match(/^(\[\d+\]) ([^:]+): (.*)$/s); const k = `${m[1]} ${m[3]}`; if (!groep.has(k)) groep.set(k, []); groep.get(k).push(m[2]); }
  console.log('');
  let n = 0;
  for (const [k, waar] of groep) { if (n++ >= 40) { console.log(`… en nog ${groep.size - 40} soorten`); break; } console.log(`${k}  (${waar.length}×, bv. ${waar[0]})`); }
  process.exit(1);
}
console.log(`\n${htmls.length} pagina's nagekeken, geen fouten.`);
