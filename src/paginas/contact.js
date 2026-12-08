const { sceneFoto, linkPijl } = require('../delen/stukken.js');

module.exports = (c) => {
  const { t, esc, url, g } = c;
  const tel = c.lang === 'nl' ? g.tel : g.telInt;
  const ster = '<span aria-hidden="true"> *</span>';
  return `
<header class="intro">
  <p class="label" data-opkomst>${esc(t('contact.label'))}</p>
  <h1 class="titel-groot" data-opkomst>${esc(t('contact.titel'))}</h1>
  <div style="margin-top:clamp(2.5rem,6vw,5rem)" data-opkomst>
    <a class="groot-link" href="tel:${g.telLink}">${tel}</a>
    <a class="groot-link" href="mailto:${g.mail}">${g.mail}</a>
  </div>
  <div class="gegevens" data-opkomst>
    <div><p class="label">${esc(t('contact.adres'))}</p><p>${esc(g.straat)}<br>${g.postcode} ${esc(g.gemeente)}${c.lang === 'nl' ? '' : `<br>${esc(t('voet.land'))}`}</p></div>
    <div><p class="label">${esc(t('contact.open'))}</p><p>${esc(t('contact.uren1'))}<br>${esc(t('contact.uren2'))}<br>${esc(t('alg.gesloten'))}</p></div>
    <div><p class="label">${esc(t('alg.route'))}</p><p>${linkPijl(g.route.replace(/&/g, '&amp;'), esc(t('alg.route')), ' rel="noopener"')}</p></div>
  </div>
</header>

<section class="blok blok--wit" id="aanvraag">
  <div class="twee twee--gelijk">
    <div>
      <h2 class="titel-groot" data-opkomst>${esc(t('contact.formTitel'))}</h2>
      <div class="maat" style="margin-top:1.75rem" data-opkomst><p>${esc(t('contact.formTekst'))}</p></div>
    </div>
    <form class="formulier" action="/contact.php" method="post" data-formulier data-bezig="${esc(t('contact.bezig'))}" data-fout="${esc(t('contact.fout'))}">
      <input type="hidden" name="taal" value="${c.lang}">
      <div class="veld"><label for="f-naam">${esc(t('contact.naam'))}${ster}</label><input id="f-naam" name="naam" type="text" autocomplete="name" required></div>
      <div class="veld"><label for="f-bedrijf">${esc(t('contact.bedrijf'))}</label><input id="f-bedrijf" name="bedrijf" type="text" autocomplete="organization"></div>
      <div class="veld"><label for="f-email">${esc(t('contact.email'))}${ster}</label><input id="f-email" name="email" type="email" autocomplete="email" required></div>
      <div class="veld"><label for="f-telefoon">${esc(t('contact.telefoon'))}</label><input id="f-telefoon" name="telefoon" type="tel" autocomplete="tel"></div>
      <div class="veld veld--breed"><label for="f-bericht">${esc(t('contact.bericht'))}${ster}</label><textarea id="f-bericht" name="bericht" rows="5" required></textarea></div>
      <div class="valstrik" aria-hidden="true"><label for="f-website">Website</label><input id="f-website" name="website" type="text" tabindex="-1" autocomplete="off"></div>
      <label class="vink"><input type="checkbox" name="toestemming" value="ja" required><span>${esc(t('contact.toestemming'))} <a class="tekstlink" href="${url('privacy')}">${esc(t('contact.toestemmingLink'))}</a>${ster}</span></label>
      <div class="formulier-voet">
        <button class="pil" type="submit">${esc(t('contact.verstuur'))}</button>
        <span class="dof">* ${esc(t('contact.verplicht'))}</span>
      </div>
      <p class="melding" role="status" aria-live="polite"></p>
    </form>
  </div>
</section>

${sceneFoto(c, 'straat', { alt: t('contact.beeldAlt'), klasse: 'scene-foto--laag', pos: '60% 50%' })}
`;
};
