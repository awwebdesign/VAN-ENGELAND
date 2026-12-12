const { intro, sceneFoto, getal, linkPijl } = require('../delen/stukken.js');

module.exports = (c) => {
  const { t, esc, foto, url } = c;
  return `
${intro(c, { label: t('over.label'), titel: t('over.titel'), tekst: t('over.intro') })}

${sceneFoto(c, 'familie-serre', { alt: t('over.openingAlt'), klasse: 'scene-foto--laag', pos: '50% 35%', eerst: true })}

<section class="blok">
  <div class="jaren">
    ${t('over.jaren').map((j) => `<div data-opkomst><b>${esc(j.jaar)}</b><p>${esc(j.tekst)}</p></div>`).join('\n    ')}
  </div>
</section>

${sceneFoto(c, 'serre-overzicht', { alt: t('over.serreAlt'), klasse: 'scene-foto--donker', binnen: `<div class="scene-onder">
    ${getal(c, t('over.serreGetal'), { tel: true })}
    <p data-opkomst>${esc(t('over.serreTekst'))}</p>
  </div>` })}

<section class="blok">
  <figure class="beeld beeld--breed" data-zoom>${foto('familie', { alt: t('over.mensenAlt'), sizes: '100vw' })}</figure>
  <div class="twee" style="margin-top:clamp(2rem,4vw,3.5rem)">
    <h2 class="titel-groot" data-opkomst>${esc(t('over.mensenTitel'))}</h2>
    <div class="maat" data-opkomst><p>${esc(t('over.mensenTekst'))}</p></div>
  </div>
</section>

<section class="om">
  <figure class="om-beeld" data-zoom>${foto('door-de-serre', { alt: t('over.bezoekAlt'), sizes: '(max-width: 900px) 100vw, 50vw' })}</figure>
  <div class="om-tekst">
    <h2 class="titel" data-opkomst>${esc(t('over.bezoekTitel'))}</h2>
    <p data-opkomst>${esc(t('over.bezoekTekst'))}</p>
    <p data-opkomst style="margin-top:1.75rem">${linkPijl(url('contact'), esc(t('over.bezoekLink')))}</p>
  </div>
</section>
`;
};
