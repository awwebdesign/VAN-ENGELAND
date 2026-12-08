// Het kader rond elke pagina: <head>, menu en voettekst.
const TAALNAAM = { nl: 'Nederlands', fr: 'Français', en: 'English', de: 'Deutsch' };
const HTMLLANG = { nl: 'nl-BE', fr: 'fr-BE', en: 'en', de: 'de' };
const MENU = ['over-ons', 'teelt', 'kwaliteit', 'vacatures', 'contact'];
let seo = null;
try { seo = require('./seo.js'); } catch (e) { if (e.code !== 'MODULE_NOT_FOUND') throw e; }

module.exports = (c, inhoud) => {
  const { t, g, esc } = c;
  const titel = t(`meta.${c.id}.titel`);
  const beschrijving = t(`meta.${c.id}.beschrijving`);
  // de taalknop gaat naar dezelfde pagina in de andere taal; op de 404 naar de homepage van die taal
  const anders = (l) => (c.id === '404' ? c.url('home', l) : c.url(c.id, l));
  const tel = c.lang === 'nl' ? g.tel : g.telInt;

  const kop = [
    c.index ? `<link rel="canonical" href="${c.abs(c.id)}">` : '<meta name="robots" content="noindex, follow">',
    ...(c.index ? [
      ...c.langs.map((l) => `<link rel="alternate" hreflang="${HTMLLANG[l]}" href="${c.abs(c.id, l)}">`),
      `<link rel="alternate" hreflang="x-default" href="${c.abs(c.id, 'nl')}">`,
    ] : []),
    seo ? seo.kop(c, { titel, beschrijving }) : '',
  ].filter(Boolean).join('\n');

  const talen = (klasse) => `<div class="${klasse}" role="group" aria-label="${esc(t('nav.taal'))}">` + c.langs.map((l) =>
    `<a href="${anders(l)}" lang="${HTMLLANG[l]}" hreflang="${HTMLLANG[l]}"${l === c.lang ? ' aria-current="true"' : ''}><abbr title="${TAALNAAM[l]}">${l.toUpperCase()}</abbr></a>`).join('') + '</div>';

  return `<!DOCTYPE html>
<html lang="${c.htmlLang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titel)}</title>
<meta name="description" content="${esc(beschrijving)}">
${kop}
<meta name="theme-color" content="#f3f3f1">
<link rel="preload" href="/fonts/YoungSerif-Regular.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/fonts/InstrumentSans.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/style.css?v=${c.v.css}">
<script>document.documentElement.classList.add('js')</script>
</head>
<body class="p-${c.id}">
<a class="skip-link" href="#main">${esc(t('nav.skip'))}</a>

<header class="kop" data-kop>
  <a class="kop-logo" href="${c.url('home')}" aria-label="${esc(g.naam)}, ${esc(t('nav.home'))}"><img src="/img/logo.png" alt="${esc(g.naam)}" width="1067" height="222"></a>
  <nav class="kop-nav" aria-label="${esc(t('nav.hoofdmenu'))}">
    ${MENU.map((id) => `<a href="${c.url(id)}"${id === c.id ? ' aria-current="page"' : ''}>${esc(t(`nav.kort.${id}`))}</a>`).join('')}
  </nav>
  ${talen('kop-taal')}
  <button class="kop-knop" type="button" aria-expanded="false" aria-controls="menu"><span data-open>${esc(t('nav.menu'))}</span><span data-dicht hidden>${esc(t('nav.sluit'))}</span></button>
</header>

<div class="menu" id="menu" hidden>
  <nav aria-label="${esc(t('nav.hoofdmenu'))}">
    <a href="${c.url('home')}"${c.id === 'home' ? ' aria-current="page"' : ''}>${esc(t('pagina.home'))}</a>
    ${MENU.map((id) => `<a href="${c.url(id)}"${id === c.id ? ' aria-current="page"' : ''}>${esc(t(`pagina.${id}`))}</a>`).join('\n    ')}
  </nav>
  <div class="menu-voet">
    <a class="menu-tel" href="tel:${g.telLink}">${tel}</a>
    ${talen('menu-taal')}
  </div>
</div>

<main id="main">
${inhoud}
</main>

<footer class="eind">
  <div class="eind-top">
    <div class="eind-beeld" data-zoom>${c.foto('plantbak-kiemplanten', { alt: '', sizes: '100vw' })}</div>
    <p class="label" data-opkomst>${esc(t('voet.vraag'))}</p>
    <a class="eind-tel${tel === g.tel ? '' : ' eind-tel--lang'}" href="tel:${g.telLink}" data-opkomst>${tel}</a>
  </div>
${c.id === 'contact' ? '' : `
  <div class="eind-vraag">
    <p>${esc(t('contact.formTekst'))}</p>
    <a class="pil pil--licht" href="${c.url('contact')}#aanvraag">${esc(t('alg.aanvragen'))}</a>
  </div>
`}
  <div class="eind-midden">
    <nav class="eind-nav" aria-label="${esc(t('voet.paginas'))}">
      <p class="label">${esc(t('voet.paginas'))}</p>
      <ul>
        ${['home', ...MENU].map((id) => `<li><a href="${c.url(id)}"${id === c.id ? ' aria-current="page"' : ''}>${esc(t(`pagina.${id}`))}</a></li>`).join('\n        ')}
      </ul>
    </nav>
    <div class="eind-rooster">
      <div><p class="label">${esc(t('voet.adres'))}</p><p>${esc(g.straat)}<br>${g.postcode} ${esc(g.gemeente)}${c.lang === 'nl' ? '' : `<br>${esc(t('voet.land'))}`}</p><p><a class="link-pijl" href="${g.route.replace(/&/g, '&amp;')}" rel="noopener"><span>${esc(t('alg.route'))}</span></a></p></div>
      <div><p class="label">${esc(t('voet.open'))}</p><p>${esc(t('voet.uren1'))}<br>${esc(t('voet.uren2'))}<br>${esc(t('alg.gesloten'))}</p></div>
      <div><p class="label">${esc(t('voet.mail'))}</p><p><a href="mailto:${g.mail}">${g.mail}</a></p></div>
      <div><p class="label">${esc(t('voet.taal'))}</p><p class="eind-talen">${c.langs.map((l) => `<a href="${anders(l)}" lang="${HTMLLANG[l]}" hreflang="${HTMLLANG[l]}"${l === c.lang ? ' aria-current="true"' : ''}>${TAALNAAM[l]}</a>`).join(' ')}</p></div>
      <div class="eind-cert"><p class="label">${esc(t('voet.kwaliteit'))}</p><p>${esc(t('voet.cert').replace('{tot}', t('cert.tot')))}</p><p><a class="link-pijl" href="${c.url('kwaliteit')}"><span>${esc(t('pagina.kwaliteit'))}</span></a></p></div>
    </div>
  </div>
  <div class="eind-voet">
    <span>© ${new Date().getFullYear()} ${esc(g.naam)} · ${esc(t('voet.sinds'))} · ${esc(t('voet.btw'))} ${g.btw}</span>
    <span><a href="${c.url('privacy')}">${esc(t('pagina.privacy'))}</a> · ${esc(t('voet.maker'))} <a href="${g.maker.url}" rel="noopener">${esc(g.maker.naam)}</a></span>
  </div>
</footer>

<script src="/style.js?v=${c.v.js}" defer></script>
</body>
</html>
`;
};
