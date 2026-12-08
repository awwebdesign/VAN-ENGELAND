// Maakt een kopie van de gebouwde site die in een submap werkt: de voorvertoning op GitHub Pages
// staat op awwebdesign.github.io/VAN-ENGELAND/, terwijl de site zelf (voor Combell) vanaf de hoofdmap vertrekt.
// Gebruik: node .claude/pages.js <basis> <uitmap>     bv. node .claude/pages.js /VAN-ENGELAND _site
// De gebouwde bestanden in de projectmap blijven onaangeroerd. Wordt aangeroepen door .github/workflows/pages.yml.
// In de kopie: alle paden krijgen de basis ervoor, elke pagina krijgt noindex (de voorvertoning mag niet in Google),
// en contact.php en .htaccess gaan niet mee (GitHub Pages voert geen PHP uit en leest geen .htaccess).
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const basis = (process.argv[2] || '').replace(/\/+$/, '');
const uit = path.resolve(process.argv[3] || '_site');
if (basis && !/^\/[A-Za-z0-9._~/-]+$/.test(basis)) { console.error(`Ongeldige basis: ${basis}`); process.exit(1); }
if (uit === ROOT || ROOT.startsWith(uit + path.sep)) { console.error('De uitmap mag niet de projectmap zelf zijn.'); process.exit(1); }

const NIET_MEE = /(^|\/)\.htaccess$|\.php$/;
const bestanden = JSON.parse(fs.readFileSync(path.join(__dirname, 'gebouwd.json'), 'utf8')).filter((f) => !NIET_MEE.test(f));

const html = (h) => {
  h = h.replace(/\b(href|src|action)="\/(?!\/)/g, (m, a) => `${a}="${basis}/`);
  h = h.replace(/\bsrcset="([^"]*)"/g, (m, lijst) => `srcset="${lijst.replace(/(^|,\s*)\/(?!\/)/g, (n, voor) => `${voor}${basis}/`)}"`);
  h = h.replace(/<meta name="robots"[^>]*>\n?/g, '');
  return h.replace('<meta name="viewport"', '<meta name="robots" content="noindex, nofollow">\n<meta name="viewport"');
};
const css = (s) => s.replace(/url\((['"]?)\/(?!\/)/g, (m, q) => `url(${q}${basis}/`);
const manifest = (s) => s.replace(/"(src|start_url|scope)":\s*"\/(?!\/)/g, (m, sleutel) => `"${sleutel}": "${basis}/`);
const OMZET = { '.html': html, '.css': css, '.webmanifest': manifest };

fs.rmSync(uit, { recursive: true, force: true });
for (const f of bestanden) {
  const doel = path.join(uit, f);
  fs.mkdirSync(path.dirname(doel), { recursive: true });
  const om = OMZET[path.extname(f)];
  if (om) fs.writeFileSync(doel, om(fs.readFileSync(path.join(ROOT, f), 'utf8')));
  else fs.copyFileSync(path.join(ROOT, f), doel);
}

// ---------- controle: wijst alles naar een bestand dat in de kopie zit? ----------
const fouten = [];
const bestaat = new Set(bestanden);
const lokaal = (ref, bron) => {
  if (!ref.startsWith('/') || ref.startsWith('//')) return;
  if (basis && !(ref === basis || ref.startsWith(basis + '/'))) { fouten.push(`${bron}: ${ref} mist de basis`); return; }
  let p = decodeURIComponent(ref.slice(basis.length).split(/[?#]/)[0]).replace(/^\//, '');
  if (p === '' || p.endsWith('/')) p += 'index.html';
  if (!bestaat.has(p) && !NIET_MEE.test(p)) fouten.push(`${bron}: ${ref} bestaat niet in de kopie`);
};
for (const f of bestanden) {
  const ext = path.extname(f);
  if (!OMZET[ext]) continue;
  const s = fs.readFileSync(path.join(uit, f), 'utf8');
  if (ext === '.html') {
    for (const m of s.matchAll(/\b(?:href|src|action)="([^"]*)"/g)) lokaal(m[1], f);
    for (const m of s.matchAll(/\bsrcset="([^"]*)"/g)) for (const deel of m[1].split(',')) lokaal(deel.trim().split(/\s+/)[0], f);
    for (const m of s.matchAll(/url\((['"]?)([^)'"]+)\1\)/g)) lokaal(m[2], f);
    if (!s.includes('<meta name="robots" content="noindex, nofollow">')) fouten.push(`${f}: noindex ontbreekt`);
  } else if (ext === '.css') {
    for (const m of s.matchAll(/url\((['"]?)([^)'"]+)\1\)/g)) lokaal(m[2], f);
  } else {
    for (const m of s.matchAll(/"(?:src|start_url|scope)":\s*"([^"]*)"/g)) lokaal(m[1], f);
  }
}
if (fouten.length) {
  console.error(`Pages-kopie: ${fouten.length} fout(en)`);
  for (const f of fouten.slice(0, 40)) console.error(`  ${f}`);
  process.exit(1);
}
console.log(`Pages-kopie klaar: ${bestanden.length} bestanden in ${uit}, basis "${basis || '/'}"`);
