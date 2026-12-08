// Home: het blok vertelt het verhaal.
const { linkPijl, sceneFoto, teeltZin, certRijen, vragen } = require('../delen/stukken.js');

module.exports = (c) => {
  const { t, esc, foto, url } = c;
  const blok = (n, eerst) => foto(`blok-${n}`, { alt: '', sizes: '(max-width: 640px) 64vw, 36vw', eerst, direct: !eerst });

  return `
<section class="opening" data-vast data-groei>
  <div class="opening-vast">
    <h1 class="opening-titel">
      <span class="w w1">${esc(t('home.h1a'))}</span>
      <span class="opening-fig" aria-hidden="true">${blok(1, true)}${blok(2)}${blok(3)}${blok(4)}</span>
      <span class="w w2">${esc(t('home.h1b'))}</span>
    </h1>
    <div class="opening-voet">
      <div class="opening-intro">
        <p>${esc(t('home.intro'))}</p>
        <a class="pil" href="${url('contact')}#aanvraag">${esc(t('alg.aanvragen'))}</a>
      </div>
      <ol class="stadia label" aria-label="${esc(t('home.stadiaLabel'))}">
        ${t('home.stadia').map((s) => `<li>${esc(s)}</li>`).join('')}
      </ol>
    </div>
  </div>
</section>

<section class="uitspraak" data-vast>
  <div class="uitspraak-vast">
    <div class="uitspraak-beeld">${foto('plantbak-kiemplanten', { alt: t('home.plantbakAlt'), sizes: '100vw' })}</div>
    <p data-woorden>${esc(t('home.uitspraak'))}</p>
  </div>
</section>

${sceneFoto(c, 'serre-slarijen', { alt: t('home.serreAlt'), klasse: 'scene-foto--donker', binnen: `<div class="scene-onder">
    <b>${esc(t('home.serreGetal'))}</b>
    <p data-opkomst>${esc(t('home.serreTekst'))}</p>
  </div>` })}

<section class="blok">
  <div class="twee">
    <div>
      <h2 class="label" data-opkomst>${esc(t('home.teeltTitel'))}</h2>
      <p class="zin" data-opkomst>${teeltZin(c)}</p>
      <p class="legende" data-opkomst>${esc(t('home.legende'))}</p>
    </div>
    <aside class="kleef">
      <figure class="beeld beeld--staand" data-zoom>${foto('sla-bovenaf', { alt: t('home.slaBovenAlt'), sizes: '(max-width: 900px) 100vw, 36vw' })}</figure>
      <p data-opkomst>${linkPijl(url('teelt'), esc(t('home.teeltLink')))}</p>
    </aside>
  </div>
</section>

${sceneFoto(c, 'sla-dichtbij', { alt: t('home.slaAlt'), klasse: 'scene-foto--laag', pos: '50% 100%', binnen: `<p class="scene-boven titel" data-opkomst>${esc(t('home.slaZin'))}</p>` })}

<section class="blok">
  <figure class="beeld beeld--breed" data-zoom>${foto('familie', { alt: t('home.famAlt'), sizes: '100vw' })}</figure>
  <div class="twee" style="margin-top:clamp(2rem,4vw,3.5rem)">
    <h2 class="titel-groot" data-opkomst>${esc(t('home.famTitel'))}</h2>
    <div class="maat" data-opkomst>
      <p>${esc(t('home.famTekst'))}</p>
      ${linkPijl(url('over-ons'), esc(t('home.famLink')))}
    </div>
  </div>
</section>

<section class="studio">
  <figure class="studio-beeld">${foto('persblokken-zaad', { alt: t('home.kwalAlt'), sizes: '(max-width: 900px) 100vw, 50vw' })}</figure>
  <div class="studio-tekst">
    <p class="label" data-opkomst>${esc(t('home.kwalLabel'))}</p>
    <h2 class="titel" data-opkomst>${esc(t('home.kwalTitel'))}</h2>
    ${certRijen(c)}
    <p data-opkomst>${linkPijl(url('kwaliteit'), esc(t('home.kwalLink')))}</p>
  </div>
</section>

<section class="blok">
  <div class="twee twee--gelijk">
    <h2 class="titel-groot" data-opkomst>${esc(t('home.vragenTitel'))}</h2>
    ${vragen(c, t('vragen.home'))}
  </div>
</section>
`;
};
