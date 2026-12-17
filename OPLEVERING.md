# Plantenkwekerij Van Engeland: oplevering

Gebouwd op 8 december 2026. Dit document is voor Axel; het hoort niet bij de site.

## Wat uploaden

De site staat rechtstreeks in de projectmap `VAN ENGELAND`, naast de bronnen. Upload naar de hoofdmap van het domein bij Combell:

- alle bestanden in de hoofdmap: `index.html` en de andere `.html`-pagina's, `style.css`, `style.js`, `contact.php`, `.htaccess` (verborgen bestand), `robots.txt`, `sitemap.xml`, `llms.txt`, `site.webmanifest` en de favicons;
- de mappen `fr/`, `en/`, `de/`, `img/`, `fonts/` en `documenten/`.

**Niet uploaden:** `src/`, `docs/`, `.claude/`, `.superpowers/`, `_ontwerp/` en `OPLEVERING.md`. De volledige lijst van wat bij de site hoort staat in `.claude/gebouwd.json`. Gaan de bronmappen toch mee, dan maakt `.htaccess` ze onbereikbaar.

Controleer na het uploaden:

1. `http://vanengelandbv.be`, `http://www.vanengelandbv.be` en `https://vanengelandbv.be` geven elk **één** doorverwijzing naar `https://www.vanengelandbv.be/`.
2. Het contactformulier op elke taal: een echte verzending, een verzending zonder toestemming, en één met JavaScript uit.
3. De oude adressen `/over-ons/`, `/contact/` en `/documenten/` komen op de nieuwe pagina's uit.
4. Pas daarna de HSTS-regel in `.htaccess` uit commentaar halen (in `src/vast/.htaccess`, dan opnieuw bouwen).

## Wat hier niet getest kon worden

- **Het contactformulier.** Er staat geen PHP op deze pc. `contact.php` is nagelezen, niet uitgevoerd.
- **De doorverwijzingen in `.htaccess`.** Die werken alleen op de server.
- **Snelheidsmeting met PageSpeed Insights.** Kan pas als de site online staat.
- **Beperkte beweging** is nagebootst door de CSS-regels toe te passen, niet met de echte instelling van het besturingssysteem.

## Nog te bevestigen bij de klant

Bevestigd door Wouter Van Engeland op 12 dec 2026: het btw-nummer, alleen verkoop aan professionele telers, "onze eigen plantbakken", en dat er nu geen vacatures zijn (spontaan solliciteren mag). Die punten staan hieronder niet meer.

Feedback van Wouter Van Engeland van 17 dec 2026, verwerkt: het derde stadium heet "Groeien"; "koolsoorten" is de verzamelnaam in het assortiment (op het certificaat blijft "kool" staan); naast de vijftien gecertificeerde teelten kweekt de kwekerij op vraag nog veel meer; alle teelten het hele jaar door, enkele soorten zoals andijvie staan in de winter in de verwarmde en belichte afdeling; de familiefoto's zijn weg; nieuw stuk over de behandeling tegen bladluis bij het zaaien (Phytodrip, momenteel Closer); het e-mailadres is `info@vanengelandbv.be`.

De lijst staat ook in `src/teksten/gedeeld.json` onder `teBevestigen`.

- **Adres van de site** `https://www.vanengelandbv.be/` (met www).
- **Formulier**: mailt naar `info@vanengelandbv.be` en verstuurt vanaf `no-reply@vanengelandbv.be`. Na het uploaden testen of die mail aankomt.
- **Foto's op Over ons en bij "Een familiebedrijf" op home**: de familiefoto's zijn vervangen door foto's van de serre en de plantbakken. De klant zoekt nog een foto uit de beginjaren en denkt na over meer inhoud voor de historiek; die komt er dan bij.
- **Behandeling bij het zaaien**: het insecticide (Closer) staat er als "momenteel". Navragen als het verandert.
- **Phytodrip-scène op de teeltpagina**: de foto toont de pas geperste blokken met het kuiltje voor het zaad, niet het druppelen zelf; een foto van Phytodrip zat niet bij de bedrijfsfoto's. Nieuwe woorden in fr, en, de: Tegen / Wanneer / Middel (*Contre, Quand, Produit* / *Against, When, Product* / *Gegen, Wann, Mittel*). Mee laten nalezen.
- **Nieuwe zinnen in fr, en, de** na de feedback van 17 dec: "het hele jaar door", de koolsoorten, "nog veel meer op vraag van de teler", de behandeling bij het zaaien en het stadium "Groeien" (*En croissance* / *Growing* / *Wachsen*). Mee laten nalezen.
- **Rechtsvorm**: staat nergens op de site.
- **Het derde stadium bij de vier blokken** heet nu "In opkweek" (*En élevage* / *Growing on* / *In Anzucht*). De klant zei dat geperst en gezaaid hetzelfde is, dat de kleinste plantjes gekiemd zijn en de grootste plantklaar. Het woord voor het stadium daartussen heb ik zelf gekozen: laat hem dat nalezen.
- **Nieuwe zinnen in fr, en, de** na de antwoorden van de klant: gepilleerd zaad, de plantbakken en de chauffeur, 150 miljoen plantjes, de landen en de vraag "In welke landen leveren jullie?". Mee laten nalezen.
- **150 miljoen plantjes** geldt voor 2026 en staat met dat jaartal op de site. Volgend jaar opnieuw navragen.
- **Vaktermen in de vertalingen**: persblok = *motte pressée* (fr), *soil block* (en), *Erdpresstopf* (de). Laat de klant of een anderstalige teler de pagina's Home en Teelt nalezen.
- **Logo**: vrijgemaakt uit de JPG van de oude site. Een vectorbestand van de klant is scherper; `favicon.svg` is nu een SVG met een PNG erin.
- **Nieuwe woorden in de voettekst** (fr, en, de): "Pages / Seiten", "Qualité / Quality / Qualität", de zin over het certificaat en "Entreprise familiale depuis 1987 / Family business since 1987 / Familienbetrieb seit 1987". Mee laten nalezen.
- **Namen van teelten in de vertalingen**: andijvie = scarole (fr), pompoen = potiron (fr), selder = Stangensellerie (de).
- **Reviews op de homepage**: de vijf Google-reviews die een tekst hebben, overgenomen op 10 dec 2026, met de score 4,4 op 5. Twee ingrepen in de tekst: de tikfout "groetenplanten" werd "groenteplanten", en de emoji bij "Den beste plantenkwekerij van Vlaanderen" is weggelaten. Laat de klant beslissen of de volledige namen op de site mogen (anders alleen voornaam of initialen).
- **De score van Google veroudert**: 4,4 en "Stand op 10 december 2026" af en toe nakijken.
- **Nieuwe woorden bij de teelten en reviews** (fr, en, de): "Ook als winterteelt", "Ook in ons assortiment", "Op maat gekweekt" (*Élevées sur mesure* / *Raised to your specification* / *Nach Ihren Wünschen gezogen*) en de woorden rond de reviews. Mee laten nalezen.
- **Op maat**: de site zegt "op bestelling, op maat van uw teelt", zonder uit te leggen wat op maat precies inhoudt. Wil de klant dat concreter (eigen zaad, ras, leverdatum), dan zijn zijn woorden nodig.

## Iets aanpassen

Pas de gebouwde bestanden in de hoofdmap (`index.html`, `style.css`, `style.js`, de mappen `fr/`, `en/`, `de/` ...) nooit rechtstreeks aan: de volgende bouw overschrijft ze. Pas de bron aan in `src/` en bouw opnieuw:

```powershell
powershell -ExecutionPolicy Bypass -File .claude\bouw.ps1
```

Dat bouwt de site en draait de controle (bestaan alle pagina's, dode links, taalkoppelingen, niets van een ander domein). Bekijken kan via het voorbeeld `van-engeland` (poort 8361), of met Live Server in VS Code op `index.html` in de hoofdmap.

| Wat | Waar |
|---|---|
| Een tekst | `src/teksten/nl.json`, `fr.json`, `en.json`, `de.json` (dezelfde sleutel in alle vier; de bouw stopt als er één ontbreekt) |
| Telefoon, adres, mail, BTW, certificaatgegevens | `src/teksten/gedeeld.json` (mail ook in `src/contact.php` en `src/vast/llms.txt`) |
| De reviews of de score van Google | `src/teksten/gedeeld.json` onder `reviews` (score, link en de lijst met `tekst` en `wie`); de datum eronder bij `home.reviewsStand` in de vier taalbestanden. Lege lijst `[]` = geen reviews op de homepage. |
| Een vacature toevoegen | In elk taalbestand bij `vac.lijst`: `{ "titel": "…", "soort": "Voltijds", "tekst": "…" }`. Lege lijst `[]` = alleen "Spontaan solliciteren". |
| Een nieuw certificaat | Pdf in `src/documenten/`, pad en datums in `gedeeld.json` (`certificaat`), de datum in tekst bij `cert.van` en `cert.tot` in de vier taalbestanden, en in `src/vast/llms.txt` |
| Een foto toevoegen | Nummer en naam in `.claude/fotos.json`, dan `.claude/images.js` starten en `http://localhost:8363/` openen in een browser |
| Opmaak en gedrag | `src/style.css` en `src/style.js` |
| Een pagina-opbouw | `src/paginas/<pagina>.js`; kop, menu en voettekst in `src/delen/kader.js` |

## Voorvertoning op GitHub Pages

De repo `awwebdesign/VAN-ENGELAND` zet bij elke push naar `main` een voorvertoning op `https://awwebdesign.github.io/VAN-ENGELAND/` (`.github/workflows/pages.yml`). Eén keer instellen op GitHub: **Settings → Pages → Build and deployment → Source: GitHub Actions**.

- De site zelf vertrekt vanaf de hoofdmap (`/style.css`, `/img/...`), zoals Combell dat nodig heeft. `.claude/pages.js` maakt voor GitHub Pages een kopie waarin alle paden `/VAN-ENGELAND` voor zich krijgen. De bestanden in de projectmap veranderen daar niet door.
- Elke pagina van de voorvertoning krijgt `noindex`, zodat ze niet in Google komt.
- Het formulier toont er de melding "Het versturen is niet gelukt": GitHub Pages voert geen PHP uit. De doorverwijzingen uit `.htaccess` werken er ook niet. Beide test je op Combell.
- `.github/`, `.nojekyll` en `.gitignore` hoeven niet mee naar Combell.

## Wat er staat

- 6 pagina's (Home, Over ons, Teelt en assortiment, Kwaliteit en certificaten, Vacatures, Contact) plus privacy en een bedankpagina, in het Nederlands, Frans, Engels en Duits, en één 404.
- Elke taal heeft eigen adressen, `hreflang` en een eigen vermelding in `sitemap.xml`.
- Geen cookies, geen analytics, geen bronnen van andere domeinen. Lettertypes en foto's staan lokaal.
- `robots.txt`, `sitemap.xml`, `llms.txt`, gestructureerde gegevens (bedrijf, veelgestelde vragen, kruimelpad), favicons en een deelafbeelding.
- Het werkdocument voor Google Bedrijfsprofiel en andere vermeldingen staat in `.claude/vermeldingen.md`.
