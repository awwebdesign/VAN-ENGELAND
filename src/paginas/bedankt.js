const { linkPijl } = require('../delen/stukken.js');

module.exports = (c) => {
  const { t, esc, url } = c;
  return `
<header class="intro" style="min-height:70vh">
  <h1 class="titel-reus">${esc(t('bedankt.titel'))}</h1>
  <div class="intro-onder"><p>${esc(t('bedankt.tekst'))}</p></div>
  <p style="margin-top:2.5rem">${linkPijl(url('home'), esc(t('bedankt.terug')))}</p>
</header>
`;
};
