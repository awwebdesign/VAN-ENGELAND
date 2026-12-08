// Alles voor zoekmachines en AI in de <head>: favicons, Open Graph en gestructureerde gegevens (JSON-LD).
// De gegevens komen uit teksten/gedeeld.json en uit de zichtbare tekst, zodat ze nooit uit elkaar lopen.
const OGLOCALE = { nl: 'nl_BE', fr: 'fr_BE', en: 'en_GB', de: 'de_DE' };

function bedrijf(c) {
  const g = c.g;
  const uren = (dagen, open, dicht) => ({ '@type': 'OpeningHoursSpecification', dayOfWeek: dagen, opens: open, closes: dicht });
  const week = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
  return {
    '@type': 'LocalBusiness',
    '@id': `${c.host}/#bedrijf`,
    name: g.naam,
    description: c.t('meta.home.beschrijving'),
    url: `${c.host}/`,
    image: `${c.host}/img/og.jpg`,
    logo: `${c.host}/img/logo.png`,
    telephone: g.telLink,
    email: g.mail,
    foundingDate: String(g.sinds),
    vatID: g.btw.replace(/[\s.]/g, ''),
    identifier: { '@type': 'PropertyValue', propertyID: 'KBO', value: g.kbo },
    address: { '@type': 'PostalAddress', streetAddress: g.straat, postalCode: g.postcode, addressLocality: g.gemeente, addressCountry: g.land },
    geo: { '@type': 'GeoCoordinates', latitude: g.geo.lat, longitude: g.geo.lng },
    openingHoursSpecification: [uren(week, '08:00', '12:00'), uren(week, '13:00', '18:00'), uren(['Saturday'], '08:00', '12:00')],
  };
}

const faq = (lijst) => ({ '@type': 'FAQPage', mainEntity: lijst.map((x) => ({ '@type': 'Question', name: x.v, acceptedAnswer: { '@type': 'Answer', text: x.a } })) });

const kruimels = (c) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: c.t('pagina.home'), item: c.abs('home') },
    { '@type': 'ListItem', position: 2, name: c.t(`pagina.${c.id}`), item: c.abs(c.id) },
  ],
});

function graaf(c) {
  const verwijs = { '@id': `${c.host}/#bedrijf` };
  if (c.id === 'home') {
    return [
      { '@type': 'WebSite', '@id': `${c.host}/#website`, url: `${c.host}/`, name: c.g.naam, inLanguage: c.htmlLang, publisher: verwijs },
      bedrijf(c),
      faq(c.t('vragen.home')),
    ];
  }
  const g = [bedrijf(c), kruimels(c)];
  if (c.id === 'teelt') {
    g.push({ '@type': 'Service', name: c.t('pagina.teelt'), description: c.t('meta.teelt.beschrijving'), provider: verwijs, url: c.abs('teelt') });
    g.push(faq(c.t('vragen.teelt')));
  }
  return g;
}

exports.kop = (c, { titel, beschrijving }) => {
  const e = c.esc;
  const regels = [
    '<link rel="icon" href="/favicon.ico" sizes="48x48">',
    '<link rel="icon" href="/favicon.svg" type="image/svg+xml">',
    '<link rel="icon" href="/favicon-32.png" type="image/png" sizes="32x32">',
    '<link rel="apple-touch-icon" href="/apple-touch-icon.png">',
    '<link rel="manifest" href="/site.webmanifest">',
  ];
  if (!c.index) return regels.join('\n');
  regels.push(
    '<meta property="og:type" content="website">',
    `<meta property="og:site_name" content="${e(c.g.naam)}">`,
    `<meta property="og:title" content="${e(titel)}">`,
    `<meta property="og:description" content="${e(beschrijving)}">`,
    `<meta property="og:url" content="${c.abs(c.id)}">`,
    `<meta property="og:locale" content="${OGLOCALE[c.lang]}">`,
    ...c.langs.filter((l) => l !== c.lang).map((l) => `<meta property="og:locale:alternate" content="${OGLOCALE[l]}">`),
    `<meta property="og:image" content="${c.host}/img/og.jpg">`,
    '<meta property="og:image:width" content="1200">',
    '<meta property="og:image:height" content="630">',
    `<meta property="og:image:alt" content="${e(c.t('home.famAlt'))}">`,
    '<meta name="twitter:card" content="summary_large_image">',
    `<meta name="twitter:title" content="${e(titel)}">`,
    `<meta name="twitter:description" content="${e(beschrijving)}">`,
    `<meta name="twitter:image" content="${c.host}/img/og.jpg">`,
    `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graaf(c) }).replace(/</g, '\\u003c')}</script>`,
  );
  return regels.join('\n');
};
