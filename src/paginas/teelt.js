const { intro, sceneFoto, teeltGroepen, vragen } = require('../delen/stukken.js');

module.exports = (c) => {
  const { t, esc, foto, url } = c;
  const beelden = ['persen', 'zaaien', 'opkweek', 'vertrek'];
  return `
${intro(c, { label: t('teelt.label'), titel: t('teelt.titel'), tekst: t('teelt.intro') })}

${sceneFoto(c, 'plantbak-sla', { alt: t('teelt.openingAlt'), klasse: 'scene-foto--laag', eerst: true })}

<section class="blok blok--krap" style="padding-bottom:clamp(2rem,4vw,3.5rem)">
  <h2 class="titel-groot" data-opkomst>${esc(t('teelt.stappenTitel'))}</h2>
</section>
${t('teelt.stappen').map((s, i) => `<section class="om${i % 2 ? ' om--om' : ''}">
  <figure class="om-beeld" data-zoom>${foto(beelden[i], { alt: s.alt, sizes: '(max-width: 900px) 100vw, 50vw' })}</figure>
  <div class="om-tekst">
    <p class="label dof" style="margin-bottom:1.25rem">${i + 1} / ${beelden.length}</p>
    <h3 class="titel" data-opkomst>${esc(s.titel)}</h3>
    <p data-opkomst>${esc(s.tekst)}</p>
  </div>
</section>`).join('\n')}

<section class="band">
  <figure data-opkomst>${foto('stadia', { alt: t('teelt.stadiaAlt'), sizes: '(max-width: 1500px) 100vw, 1400px' })}</figure>
  <ol class="band-stappen label" aria-hidden="true">${t('home.stadia').map((s) => `<li>${esc(s)}</li>`).join('')}</ol>
</section>

<section class="blok">
  <div class="twee">
    <h2 class="titel-groot" data-opkomst>${esc(t('teelt.assortimentTitel'))}</h2>
    <div class="maat" data-opkomst><p>${esc(t('teelt.assortimentTekst'))}</p><a class="pil" href="${url('contact')}#aanvraag">${esc(t('alg.aanvragen'))}</a></div>
  </div>
  ${teeltGroepen(c, { fotos: true })}
</section>

<section class="blok blok--wit">
  <div class="twee">
    <h2 class="titel-groot" data-opkomst>${esc(t('teelt.wijzeTitel'))}</h2>
    <div class="maat" data-opkomst><p>${esc(t('teelt.wijzeTekst'))}</p></div>
  </div>
</section>

<section class="drip">
  <div class="drip-top">
    <figure class="drip-beeld" data-zoom>${foto('pers-blokken', { alt: t('teelt.behAlt'), sizes: '100vw' })}</figure>
    <p class="label" data-opkomst>${esc(t('teelt.behLabel'))}</p>
    <h2 class="drip-naam" data-opkomst>${esc(t('teelt.behNaam'))}</h2>
  </div>
  <div class="drip-onder">
    <p class="drip-zin" data-opkomst>${esc(t('teelt.behZin'))}</p>
    <div data-opkomst>
      <dl class="rijen">
        ${t('teelt.behRijen').map((r) => `<div><dt>${esc(r.dt)}</dt><dd>${esc(r.dd)}</dd></div>`).join('\n        ')}
      </dl>
      <p>${esc(t('teelt.behTekst'))}</p>
      <a class="pil pil--licht" href="${url('contact')}#aanvraag">${esc(t('alg.aanvragen'))}</a>
    </div>
  </div>
</section>

<section class="blok">
  <div class="twee twee--gelijk">
    <h2 class="titel-groot" data-opkomst>${esc(t('teelt.vragenTitel'))}</h2>
    ${vragen(c, t('vragen.teelt'))}
  </div>
</section>

<section class="blok blok--wit">
  <div class="twee">
    <h2 class="titel-groot" data-opkomst>${esc(t('teelt.slotTitel'))}</h2>
    <div class="maat" data-opkomst>
      <p>${esc(t('teelt.slotTekst'))}</p>
      <a class="pil" href="${url('contact')}#aanvraag">${esc(t('alg.aanvragen'))}</a>
    </div>
  </div>
</section>
`;
};
