const { intro, sceneFoto, linkPijl } = require('../delen/stukken.js');

module.exports = (c) => {
  const { t, esc, foto, url, g } = c;
  const lijst = t('vac.lijst');
  const tel = c.lang === 'nl' ? g.tel : g.telInt;
  return `
${intro(c, { label: t('vac.label'), titel: t('vac.titel'), tekst: t('vac.intro') })}

${sceneFoto(c, 'aan-de-band', { alt: t('vac.openingAlt'), klasse: 'scene-foto--laag', eerst: true })}
${lijst.length ? `
<section class="blok">
  <h2 class="label" data-opkomst>${esc(t('vac.lijstTitel'))}</h2>
  <ul class="vacatures">
    ${lijst.map((v) => `<li data-opkomst><div><h3>${esc(v.titel)}</h3><p class="label">${esc(v.soort)}</p></div><p>${esc(v.tekst)}</p></li>`).join('\n    ')}
  </ul>
</section>` : ''}

<section class="blok${lijst.length ? ' blok--wit' : ''}">
  <div class="twee">
    <h2 class="titel-groot" data-opkomst>${esc(t('vac.spontaanTitel'))}</h2>
    <div class="maat" data-opkomst>
      ${lijst.length ? '' : `<p>${esc(t('vac.geen'))}</p>`}
      <p>${esc(t('vac.spontaanTekst'))}</p>
      <p><a class="tekstlink" href="tel:${g.telLink}">${tel}</a><br><a class="tekstlink" href="mailto:${g.mail}">${g.mail}</a></p>
      ${linkPijl(url('contact') + '#aanvraag', esc(t('vac.spontaanLink')))}
    </div>
  </div>
</section>

<section class="duo">
  <figure class="beeld beeld--liggend" data-zoom>${foto('etiketteren', { alt: t('vac.werkAlt1'), sizes: '(max-width: 900px) 100vw, 50vw' })}</figure>
  <figure class="beeld beeld--liggend" data-zoom>${foto('stapelen', { alt: t('vac.werkAlt2'), sizes: '(max-width: 900px) 100vw, 50vw' })}</figure>
</section>
`;
};
