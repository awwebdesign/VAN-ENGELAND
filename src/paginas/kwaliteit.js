const { intro, teeltLijst, certRijen, linkPijl } = require('../delen/stukken.js');

module.exports = (c) => {
  const { t, esc, foto, g } = c;
  return `
${intro(c, { label: t('kwal.label'), titel: t('kwal.titel'), tekst: t('kwal.intro') })}

<section class="studio">
  <figure class="studio-beeld">${foto('vier-blokken', { alt: t('kwal.openingAlt'), sizes: '(max-width: 900px) 100vw, 50vw', eerst: true })}</figure>
  <div class="studio-tekst">
    <h2 class="titel" data-opkomst>${esc(t('kwal.certTitel'))}</h2>
    ${certRijen(c, true)}
    <p data-opkomst>${linkPijl(g.certificaat.pdf, esc(t('cert.download')), ' type="application/pdf"')}</p>
    <p data-opkomst style="margin-top:.25rem"><a class="tekstlink tekstlink--los" href="${g.certificaat.valideer}" rel="noopener">${esc(t('cert.valideer'))}</a></p>
  </div>
</section>

<section class="blok">
  <div class="twee">
    <h2 class="titel-groot" data-opkomst>${esc(t('kwal.teeltenTitel'))}</h2>
    <div class="maat" data-opkomst><p>${esc(t('kwal.teeltenTekst'))}</p></div>
  </div>
  <div style="margin-top:clamp(2.5rem,6vw,5rem)">${teeltLijst(c)}</div>
</section>

<section class="om">
  <figure class="om-beeld" data-zoom>${foto('nazicht', { alt: t('kwal.serreAlt'), sizes: '(max-width: 900px) 100vw, 50vw' })}</figure>
  <div class="om-tekst">
    <h2 class="titel" data-opkomst>${esc(t('kwal.serreTitel'))}</h2>
    <p data-opkomst>${esc(t('kwal.serreTekst'))}</p>
  </div>
</section>
`;
};
