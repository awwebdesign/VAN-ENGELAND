// Maakt van de gebouwde Nederlandse pagina's losse bestanden die je naar een gsm kunt sturen:
// opmaak, script, lettertypes en foto's zitten in het bestand zelf, er is geen server nodig.
// Gebruik: node .claude/gsm.js   (na een bouw). Resultaat in _ontwerp/gsm/.
// Alleen om te bekijken: het formulier, de taalknop en het certificaat werken hier niet.
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const UIT = path.join(ROOT, '_ontwerp', 'gsm');
const PAGINAS = {
  'index.html': 'van-engeland-1-home.html',
  'over-ons.html': 'van-engeland-2-over-ons.html',
  'teelt-en-assortiment.html': 'van-engeland-3-teelt-en-assortiment.html',
  'kwaliteit-en-certificaten.html': 'van-engeland-4-kwaliteit-en-certificaten.html',
  'vacatures.html': 'van-engeland-5-vacatures.html',
  'contact.html': 'van-engeland-6-contact.html',
};
const MIME = { '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.woff2': 'font/woff2' };
const data = (rel) => {
  const p = path.join(ROOT, rel.replace(/^\//, '').split('?')[0]);
  return `data:${MIME[path.extname(p)]};base64,${fs.readFileSync(p).toString('base64')}`;
};

// h: de html van een gebouwde pagina; extraCss en extraJs komen er achteraan bij (voor een proef)
function los(h, naam, extraCss = '', extraJs = '') {
  const css = (fs.readFileSync(path.join(ROOT, 'style.css'), 'utf8') + extraCss).replace(/url\((\/fonts\/[^)]+)\)/g, (m, u) => `url(${data(u)})`);
  const js = fs.readFileSync(path.join(ROOT, 'style.js'), 'utf8') + extraJs;
  h = h.replace(/<link rel="stylesheet" href="\/style\.css[^"]*">/, () => `<style>${css}</style>`);
  h = h.replace(/<script src="\/style\.js[^"]*" defer><\/script>/, () => `<script>${js.replace(/<\/script/g, '<\\/script')}</script>`);
  h = h.replace(/<link rel="(preload|icon|apple-touch-icon|manifest|canonical|alternate)"[^>]*>\n?/g, '');
  h = h.replace(/<meta property="og:[^>]*>\n?|<meta name="twitter:[^>]*>\n?|<script type="application\/ld\+json">[\s\S]*?<\/script>\n?/g, '');
  h = h.replace('<meta name="viewport"', '<meta name="robots" content="noindex">\n<meta name="viewport"');
  // foto's: één maat (800 px breed, WebP) in het bestand zelf
  h = h.replace(/<source type="image\/webp"[^>]*>/g, '');
  h = h.replace(/<img src="\/img\/([a-z0-9-]+)-\d+\.jpg" srcset="[^"]*" sizes="[^"]*"/g, (m, foto) => `<img src="${data(`/img/${foto}-800.webp`)}"`);
  h = h.replace(/src="\/img\/logo\.png"/g, () => `src="${data('/img/logo.png')}"`);
  // links naar de andere pagina's wijzen naar de andere losse bestanden; de rest gaat nergens heen
  h = h.replace(/href="\/([^"#]*)(#[^"]*)?"/g, (m, pad, anker = '') => {
    const p = pad === '' ? 'index.html' : pad;
    return PAGINAS[p] ? `href="${PAGINAS[p]}${anker}"` : 'href="#"';
  });
  h = h.replace('action="/contact.php"', 'action="#" onsubmit="return false"');
  if (/(src|href|url\()=?"?\/(img|fonts|style)/.test(h)) throw new Error(`${naam}: er wijst nog iets naar de server`);
  return h;
}

module.exports = { los, ROOT, UIT };

if (require.main === module) {
  fs.mkdirSync(UIT, { recursive: true });
  for (const [bron, doel] of Object.entries(PAGINAS)) {
    const h = los(fs.readFileSync(path.join(ROOT, bron), 'utf8'), bron);
    fs.writeFileSync(path.join(UIT, doel), h);
    console.log(`${doel}  ${(h.length / 1024 / 1024).toFixed(2)} MB`);
  }
}
