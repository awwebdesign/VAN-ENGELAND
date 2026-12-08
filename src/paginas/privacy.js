module.exports = (c) => {
  const { t, esc } = c;
  return `
<header class="intro">
  <h1 class="titel-groot">${esc(t('privacy.titel'))}</h1>
</header>
<section class="blok blok--krap">
  <div class="proza">
    <p class="dof">${esc(t('privacy.bijgewerkt'))}</p>
    ${t('privacy.delen').map((d) => `<h2>${esc(d.kop)}</h2>\n    ${d.tekst.map((p) => `<p>${esc(p)}</p>`).join('\n    ')}`).join('\n    ')}
  </div>
</section>
`;
};
