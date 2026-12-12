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

// de vijftien teelten als één zin; wintertelen staan in het rood, de zin eindigt met "op maat"
function teeltZin(c) {
  const delen = c.g.teelten.map((x, i) => {
    const naam = c.t(`teelten.${x.id}`);
    const tekst = i === 0 ? hoofdletter(naam) : naam;
    return x.winter
      ? `<span class="w">${c.esc(tekst)}<span class="sr"> (${c.esc(c.t('alg.winter'))})</span></span>`
      : c.esc(tekst);
  });
  const laatste = delen.pop();
  return `${delen.join(', ')} ${c.esc(c.t('alg.en'))} ${laatste}. <span class="zin-maat">${c.esc(c.t('home.opMaat'))}</span>`;
}

// de vijftien teelten in drie groepen: hoofdproduct, ook als winterteelt, de rest.
// Hoe belangrijker, hoe groter. Met fotos (teeltpagina) krijgt het hoofdproduct één grote foto
// met de naam erover en de twee andere groepen een foto ernaast.
function teeltGroepen(c, { fotos = false } = {}) {
  const { t, esc, g } = c;
  // --n = aantal letters van de langste naam: de opmaak rekent daarmee de lettergrootte uit,
  // zodat ook lange namen in een andere taal binnen hun kolom blijven
  const namen = (lijst) => `<ul class="teelten-namen" style="--n:${Math.max(...lijst.map((x) => t(`teelten.${x.id}`).length))}">${lijst.map((x) => `<li>${esc(hoofdletter(t(`teelten.${x.id}`)))}</li>`).join('')}</ul>`;
  const hoofd = g.teelten.filter((x) => x.hoofd);
  const winter = g.teelten.filter((x) => x.winter);
  const rest = g.teelten.filter((x) => !x.hoofd && !x.winter);
  const beeld = (naam, alt, sizes) => (fotos ? `<figure class="teelten-foto" data-zoom>${c.foto(naam, { alt, sizes })}</figure>` : '');
  const groep = (klasse, label, tekst, lijst, foto) => `  <div class="teelten-groep teelten-groep--${klasse}" data-opkomst>
    <div class="teelten-kop"><h3 class="label">${esc(label)}</h3>${tekst ? `<p>${esc(tekst)}</p>` : ''}</div>
    ${namen(lijst)}${foto ? `\n    ${foto}` : ''}
  </div>`;
  const eerste = fotos
    ? `  <div class="teelten-hoofd">
    ${beeld('sla-bovenaf', t('home.slaBovenAlt'), '100vw')}
    <div><h3 class="label">${esc(t('alg.hoofd'))}</h3>${namen(hoofd)}</div>
    <p>${esc(t('home.slaZin'))}</p>
  </div>`
    : groep('hoofd', t('alg.hoofd'), t('home.slaZin'), hoofd, '');
  const naast = '(max-width: 900px) 100vw, 30vw';
  return `<div class="teelten${fotos ? ' teelten--fotos' : ''}">
${eerste}
${groep('winter', t('alg.ookWinter'), t('alg.winterTekst'), winter, beeld('kiemplantjes', t('teelt.winterFotoAlt'), naast))}
${groep('rest', t('alg.ookAssortiment'), '', rest, beeld('plantbakken-soorten', t('teelt.restFotoAlt'), naast))}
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
