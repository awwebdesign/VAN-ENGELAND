const { linkPijl } = require('../delen/stukken.js');
const HTMLLANG = { nl: 'nl-BE', fr: 'fr-BE', en: 'en', de: 'de' };

// Eén pagina voor alle talen: de server weet niet welke taal de bezoeker wou.
module.exports = (c) => {
  const { tt, esc, url } = c;
  return `
<header class="intro">
  <h1 class="titel-reus">404</h1>
</header>
<section class="blok blok--krap">
  <div class="vier-talen">
    ${c.langs.map((l) => `<div lang="${HTMLLANG[l]}">
      <p class="titel-klein">${esc(tt(l, 'nietgevonden.titel'))}</p>
      <p class="dof">${esc(tt(l, 'nietgevonden.tekst'))}</p>
      <p>${linkPijl(url('home', l), esc(tt(l, 'nietgevonden.terug')))}</p>
    </div>`).join('\n    ')}
  </div>
</section>
`;
};
