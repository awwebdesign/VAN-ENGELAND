// Stukken die op meer dan één pagina terugkomen.
const hoofdletter = (s) => s.charAt(0).toUpperCase() + s.slice(1);

// onderstreepte link met pijltje
const linkPijl = (href, tekst, extra = '') => `<a class="link-pijl" href="${href}"${extra}><span>${tekst}</span></a>`;

// opening van een vervolgpagina: klein label, reuzetitel, korte intro
const intro = (c, { label, titel, tekst }) => `<header class="intro">
  <p class="label" data-opkomst>${c.esc(label)}</p>
  <h1 class="titel-reus" data-opkomst>${c.esc(titel)}</h1>
  ${tekst ? `<div class="intro-onder"><p data-opkomst>${c.esc(tekst)}</p></div>` : ''}
</header>`;

// schermvullende foto
const sceneFoto = (c, naam, { alt, klasse = '', pos = '', eerst = false, binnen = '' }) =>
  `<section class="scene-foto ${klasse}" data-zoom${pos ? ` style="--pos:${pos}"` : ''}>
  ${c.foto(naam, { alt, sizes: '100vw', eerst })}
  ${binnen}
</section>`;

// een groot getal op een foto. --n = aantal tekens (voor één regel), --k = de langste helft als het op een smal
// scherm over twee regels moet: de opmaak rekent daarmee de lettergrootte uit, zodat het altijd past
function getal(c, tekst, { tel = false } = {}) {
  const w = tekst.split(' ');
  let k = tekst.length;
  for (let i = 1; i < w.length; i++) k = Math.min(k, Math.max(w.slice(0, i).join(' ').length, w.slice(i).join(' ').length));
  // met tel telt het eerste getal op vanaf nul (style.js); schermlezers krijgen de volledige tekst
  const binnen = tel
    ? `<span class="sr">${c.esc(tekst)}</span><span aria-hidden="true">${c.esc(tekst).replace(/\d+/, (n) => `<span data-tel="${n}">${n}</span>`)}</span>`
    : c.esc(tekst);
  return `<b style="--n:${tekst.length};--k:${k}">${binnen}</b>`;
}

// naam van een teelt: in het assortiment heet "kool" bijvoorbeeld "koolsoorten" (verzamelnaam);
// op het certificaat blijft de naam zoals die daar staat
const teeltNaam = (c, x, cert) => c.t(`teelten.${cert ? x.id : (x.assortiment || x.id)}`);

// de teelten als één zin; de zin eindigt met "op maat"
function teeltZin(c) {
  const delen = c.g.teelten.map((x, i) => c.esc(i === 0 ? hoofdletter(teeltNaam(c, x)) : teeltNaam(c, x)));
  const laatste = delen.pop();
  return `${delen.join(', ')} ${c.esc(c.t('alg.en'))} ${laatste}. <span class="zin-maat">${c.esc(c.t('home.opMaat'))}</span>`;
}

// de teelten in groepen: het hoofdproduct en de andere teelten. Hoe belangrijker, hoe groter.
// Met fotos (teeltpagina): het hoofdproduct als één grote foto met de naam erover, de andere teelten
// met een foto ernaast, en een rij "het hele jaar door". Met cert (kwaliteitspagina): de namen van het certificaat.
function teeltGroepen(c, { fotos = false, cert = false } = {}) {
  const { t, esc, g } = c;
  // --n = aantal letters van de langste naam: de opmaak rekent daarmee de lettergrootte uit,
  // zodat ook lange namen in een andere taal binnen hun kolom blijven
  const namen = (lijst) => `<ul class="teelten-namen" style="--n:${Math.max(...lijst.map((x) => teeltNaam(c, x, cert).length))}">${lijst.map((x) => `<li>${esc(hoofdletter(teeltNaam(c, x, cert)))}</li>`).join('')}</ul>`;
  const hoofd = g.teelten.filter((x) => x.hoofd);
  const rest = g.teelten.filter((x) => !x.hoofd);
  const beeld = (naam, alt, sizes) => (fotos ? `<figure class="teelten-foto" data-zoom>${c.foto(naam, { alt, sizes })}</figure>` : '');
  const groep = (klasse, label, tekst, midden, foto) => `  <div class="teelten-groep teelten-groep--${klasse}" data-opkomst>
    <div class="teelten-kop"><h3 class="label">${esc(label)}</h3>${tekst ? `<p>${esc(tekst)}</p>` : ''}</div>
    ${midden}${foto ? `\n    ${foto}` : ''}
  </div>`;
  const eerste = fotos
    ? `  <div class="teelten-hoofd">
    ${beeld('sla-bovenaf', t('home.slaBovenAlt'), '100vw')}
    <div><h3 class="label">${esc(t('alg.hoofd'))}</h3>${namen(hoofd)}</div>
    <p>${esc(t('home.slaZin'))}</p>
  </div>`
    : groep('hoofd', t('alg.hoofd'), t('home.slaZin'), namen(hoofd), '');
  const naast = '(max-width: 900px) 100vw, 30vw';
  return `<div class="teelten${fotos ? ' teelten--fotos' : ''}">
${eerste}
${groep('rest', t('alg.ookAssortiment'), cert ? '' : t('alg.koolTekst'), namen(rest), beeld('plantbakken-soorten', t('teelt.restFotoAlt'), naast))}${fotos ? `
${groep('jaar', t('alg.jaarLabel'), '', `<p class="teelten-zin">${esc(t('alg.jaarTekst'))}</p>`, beeld('kiemplantjes', t('teelt.winterFotoAlt'), naast))}` : ''}
</div>`;
}

// gegevens van het certificaat
function certRijen(c, volledig = false) {
  const k = c.g.certificaat;
  const rij = (dt, dd) => `<div><dt>${c.esc(dt)}</dt><dd>${dd}</dd></div>`;
  return `<dl class="rijen" data-opkomst>
  ${volledig ? rij(c.t('cert.geldigVan'), c.esc(c.t('cert.van'))) : ''}
  ${rij(c.t('cert.geldigTot'), c.esc(c.t('cert.tot')))}
  ${rij(c.t('cert.ggn'), k.ggn)}
  ${volledig ? rij(c.t('cert.nummer'), k.nr) : ''}
  ${rij(c.t('cert.instelling'), c.esc(k.instelling))}
  ${volledig ? rij(c.t('cert.norm'), c.esc(c.t('cert.normTekst'))) : ''}
</dl>`;
}

// veelgestelde vragen
const vragen = (c, lijst) => `<div class="vragen" data-opkomst>
${lijst.map((x) => `  <details><summary>${c.esc(x.v)}</summary><p>${c.esc(x.a)}</p></details>`).join('\n')}
</div>`;

module.exports = { hoofdletter, linkPijl, intro, sceneFoto, getal, teeltZin, teeltGroepen, certRijen, vragen };
