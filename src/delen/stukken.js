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

// de vijftien teelten als één zin; wintertelen krijgen een rood puntje
function teeltZin(c) {
  const delen = c.g.teelten.map((x, i) => {
    const naam = c.t(`teelten.${x.id}`);
    const tekst = i === 0 ? hoofdletter(naam) : naam;
    return x.winter
      ? `<span class="w">${c.esc(tekst)}<span class="sr"> (${c.esc(c.t('alg.winter'))})</span></span>`
      : c.esc(tekst);
  });
  const laatste = delen.pop();
  return `${delen.join(', ')} ${c.esc(c.t('alg.en'))} ${laatste}.`;
}

// de vijftien teelten als lijst met haarlijnen
const teeltLijst = (c) => `<ul class="lijst" data-opkomst>
${c.g.teelten.map((x) => `  <li>${c.esc(hoofdletter(c.t(`teelten.${x.id}`)))}${x.hoofd ? `<span>${c.esc(c.t('alg.hoofd'))}</span>` : x.winter ? `<span>${c.esc(c.t('alg.winter'))}</span>` : ''}</li>`).join('\n')}
</ul>`;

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

module.exports = { hoofdletter, linkPijl, intro, sceneFoto, teeltZin, teeltLijst, certRijen, vragen };
