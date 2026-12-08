# Website Plantenkwekerij Van Engeland: bouwplan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpower:subagent-driven-development (recommended) or superpower:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Een statische site van zes pagina's plus privacypagina in vier talen (28 pagina's en een 404) voor Plantenkwekerij Van Engeland, in het goedgekeurde ontwerp "het blok vertelt het verhaal", klaar om door Axel naar Combell te uploaden.

**Architecture:** Bronnen in `src/` (paginasjablonen als kleine JavaScript-modules, één tekstbestand per taal, één `style.css`, één `style.js`). Het script `.claude/build.js` schrijft alles naar `site/`. Het script `.claude/check.js` controleert `site/` en is de testreeks van dit project. Foto's worden één keer lokaal omgezet naar WebP en JPEG via `.claude/images.js` en de browser.

**Tech Stack:** HTML, CSS, JavaScript zonder framework of bibliotheken; Node 24 via VS Code zonder npm-pakketten; PHP alleen voor `contact.php`; PowerShell 5.1 voor het voorbeeld.

**Spec:** `docs/superpowers/specs/2026-12-08-van-engeland-website-design.md`. Visuele referentie: `_ontwerp/concept.html`. Lees beide voor je aan een taak begint.

## Global Constraints

- Node draait zo: `ELECTRON_RUN_AS_NODE=1 "/c/Users/axelw/AppData/Local/Programs/Microsoft VS Code/Code.exe" <script>` (hieronder kort `node`). Geen npm, geen installaties.
- Geen git-opdrachten. Axel commit zelf.
- `site/` wordt alleen door `build.js` geschreven; nooit met de hand aanpassen.
- Geen verzoeken naar andere domeinen in `site/` (geen Google Fonts, geen CDN, geen ingesloten kaart, geen analytics).
- Geen verzonnen feiten. Alleen wat in hoofdstuk 9 van het ontwerp staat. Onbevestigde gegevens staan op één plek: `src/teksten/gedeeld.json`, met de sleutel `teBevestigen` die ze opsomt.
- Kleuren, letters, marges en beweging: de waarden uit `_ontwerp/concept.html` (hoofdstuk 5 van het ontwerp). Rood wordt gemeten op het originele logo.
- Paginanamen en volgorde: Home, Over ons, Teelt en assortiment, Kwaliteit en certificaten, Vacatures, Contact. Menunamen: Over ons, Teelt, Kwaliteit, Vacatures, Contact.
- Adressen exact zoals de tabel in hoofdstuk 7 van het ontwerp.
- `<html lang>`: `nl-BE`, `fr-BE`, `en`, `de`. `x-default` wijst naar het Nederlands. Canonieke host: `https://www.vanengelandbv.be`.
- Alleen `transform` en `opacity` animeren. Zonder JavaScript en met `prefers-reduced-motion` is alle inhoud zichtbaar.
- Aanraakdoelen minstens 44 px; lopende tekst minstens 17 px; contrast minstens 4,5:1.

## Review Focus

1. **JavaScript uit:** elke pagina toont alle tekst en foto's; de opening toont de plant; het formulier verstuurt en eindigt op een leesbare bedankpagina. Test in taak 3 (klasse `js` op `<html>`) en taak 5.
2. **Lange Duitse en Franse woorden in reuzetitels op 375 px:** geen horizontaal scrollen, geen afgekapte tekst. Test in taak 6 met de browser op `/de/` en `/fr/`.
3. **Lage schermen (1366 × 650) en tabletbreedte (800 px):** titel, intro en stappen van de opening overlappen niet. Test in taak 3.
4. **Ontbrekende vertaling:** `build.js` stopt met de lijst van ontbrekende sleutels en schrijft geen halve site. Test in taak 1.
5. **Formulier met foute invoer:** leeg verplicht veld, ongeldig e-mailadres, geen toestemming, gevuld honeypot. De bezoeker krijgt een melding in zijn taal bij het formulier. PHP is hier niet uit te voeren; taak 5 controleert de code door ze na te lezen en meldt dat bij de oplevering.

---

## Bestanden

| Bestand | Verantwoordelijkheid |
|---|---|
| `.claude/build.js` | Leest `src/`, schrijft `site/`. Geen ontwerpkennis. |
| `.claude/check.js` | Controleert `site/`; eindigt met code 1 bij een fout. |
| `.claude/images.js` | Lokale server die foto's laat omzetten via de browser. |
| `.claude/fotos.json` | Welke bronfoto welke naam krijgt. |
| `.claude/launch.json` | Voorbeeld van de projectmap (8361) en van `site/` (8362). |
| `src/paginas.json` | De zeven pagina's met hun adres per taal. |
| `src/teksten/nl.json`, `fr.json`, `en.json`, `de.json` | Alle tekst per taal. |
| `src/teksten/gedeeld.json` | Taalonafhankelijke gegevens: telefoon, adres, mail, BTW, certificaat, coördinaten. |
| `src/delen/kader.js` | `<head>`, menu, voettekst rond elke pagina. |
| `src/paginas/<id>.js` | Eén module per pagina: `home`, `over-ons`, `teelt`, `kwaliteit`, `vacatures`, `contact`, `privacy`, `bedankt`, `404`. |
| `src/style.css`, `src/style.js` | Al het uiterlijk en gedrag. |
| `src/contact.php` | Verwerkt het formulier. |
| `src/img/`, `src/fonts/`, `src/documenten/`, `src/vast/` | Foto's, letters, het certificaat, en bestanden die ongewijzigd meegaan (`.htaccess`, `robots.txt`, favicons). |

---

### Task 1: Bouwscript, controlescript en het geraamte van 28 pagina's

**Files:**
- Create: `.claude/build.js`, `.claude/check.js`, `src/paginas.json`, `src/teksten/nl.json`, `fr.json`, `en.json`, `de.json`, `src/teksten/gedeeld.json`, `src/delen/kader.js`, `src/paginas/*.js` (elk voorlopig alleen een `<h1>`)
- Modify: `.claude/launch.json` (tweede instelling `van-engeland-site`, map `site`, poort 8362)
- Delete: `index.html`, `style.css`, `style.js` in de hoofdmap (leeg)

**Interfaces:**
- Produces: elke paginamodule exporteert `module.exports = (c) => string` met de inhoud van `<main>`. Het contextobject `c` heeft:
  - `c.lang` (`'nl'|'fr'|'en'|'de'`), `c.id` (pagina-id)
  - `c.t(sleutel)` geeft de tekst (puntnotatie, bv. `home.intro`); een lijst geeft een array terug
  - `c.g` de inhoud van `gedeeld.json`
  - `c.url(id, lang = c.lang)` geeft het pad vanaf de sitewortel, bv. `/fr/qualite-et-certificats.html`
  - `c.foto(naam, {alt, sizes, klasse, eerst})` geeft een `<picture>` (ingevuld in taak 2; tot dan een `<img>` zonder bron)
  - `c.esc(tekst)` ontsnapt HTML
- `src/paginas.json`: `[{ "id": "home", "pad": { "nl": "index.html", "fr": "fr/index.html", "en": "en/index.html", "de": "de/index.html" }, "index": true }, …]`; `privacy`, `bedankt` en `404` hebben `"index": false` (geen `hreflang`, niet in de sitemap, `noindex`). `404` heeft één pad voor alle talen.
- `build.js` zet achter `style.css` en `style.js` `?v=` plus de eerste acht tekens van de sha1 van het bestand.

- [ ] **Step 1: Schrijf `.claude/check.js`**

Controles, elk met een eigen regel in de uitvoer:
1. `site/` bevat exact de 28 paden uit hoofdstuk 7 van het ontwerp, de vier bedanktpagina's (`/bedankt.html`, `/fr/merci.html`, `/en/thank-you.html`, `/de/danke.html`) en `404.html`.
2. Elke interne `href` en `src` wijst naar een bestaand bestand.
3. Elke indexeerbare pagina heeft vier `hreflang`-links plus `x-default`, en de pagina's waarnaar ze wijzen wijzen terug.
4. Elke pagina heeft de juiste `lang`, precies één `<h1>`, een `<title>` van hoogstens 60 tekens, een beschrijving van hoogstens 150 tekens en een `canonical` op `https://www.vanengelandbv.be`.
5. Geen `http://` of `https://` naar een ander domein in `src`, `href` van `<link>`, of `url()` in de CSS. Uitzonderingen: gewone links in de tekst naar `globalgap.org`, `awwebdesign.be` en de routelink.
6. Elke `<img>` heeft `alt`, `width` en `height`.
7. Elk `application/ld+json`-blok is geldige JSON.
8. Geen `{{`, `undefined` of `[object Object]` in de HTML.

- [ ] **Step 2: Draai de controle en zie ze falen**

Run: `node .claude/check.js`
Expected: code 1, "site/ bestaat niet".

- [ ] **Step 3: Schrijf `.claude/build.js`, `src/paginas.json`, `src/delen/kader.js` en de tekstbestanden met minstens titel, beschrijving en `h1` per pagina per taal**

`build.js` vergelijkt eerst de sleutels van de vier taalbestanden. Bij een verschil: de ontbrekende sleutels per taal afdrukken, code 1, en `site/` niet aanraken. Daarna `site/` leegmaken, pagina's schrijven, `src/vast/`, `src/img/`, `src/fonts/`, `src/documenten/`, `style.css`, `style.js` en `contact.php` kopiëren en `sitemap.xml` schrijven met `xhtml:link` per taal.

- [ ] **Step 4: Test de taalcontrole**

Haal één sleutel uit `src/teksten/de.json`, run `node .claude/build.js`.
Expected: code 1, de sleutel staat in de uitvoer, `site/` is ongewijzigd. Zet de sleutel terug.

- [ ] **Step 5: Bouw en controleer**

Run: `node .claude/build.js && node .claude/check.js`
Expected: controles 1 tot 5, 7 en 8 slagen.

### Task 2: Letters, logo en foto's

**Files:**
- Create: `src/fonts/YoungSerif-Regular.woff2`, `src/fonts/InstrumentSans.woff2`, `src/fonts/OFL-YoungSerif.txt`, `src/fonts/OFL-InstrumentSans.txt`, `src/img/logo.png`, `src/img/*.webp`, `src/img/*.jpg`, `src/img/fotos.json`, `.claude/images.js`, `.claude/fotos.json`, `src/documenten/globalgap-certificaat-geldig-tot-2027-03-23.pdf`
- Modify: `.claude/build.js` (`c.foto`)

**Interfaces:**
- Consumes: `c.foto` uit taak 1.
- Produces: `src/img/fotos.json`: `{ "<naam>": { "w": 2000, "h": 1333, "breedtes": [800, 1400, 2000] } }`. Bestandsnamen `src/img/<naam>-<breedte>.webp` en `.jpg`. `c.foto(naam, {alt, sizes, klasse, eerst})` geeft `<picture>` met een WebP-`<source>` en een JPEG-`<img>` met `srcset`, `sizes`, `width`, `height`, en `loading="lazy" decoding="async"` tenzij `eerst` waar is (dan `fetchpriority="high"`). Een onbekende naam stopt de bouw.
- `.claude/fotos.json`: `{ "<naam>": <fotonummer> }`. Namen in het Nederlands en beschrijvend: `blok-1` (178), `blok-2` (177), `blok-3` (176), `blok-4` (175), `plantbak-kiemplanten` (151), `serre-slarijen` (133), `sla-bovenaf` (130), `sla-dichtbij` (131), `familie` (207), `persblokken-zaad` (196), en de foto's die de vervolgpagina's nodig hebben (ontwerp, hoofdstuk 6).

- [ ] **Step 1: Download de twee lettertypes** van fonts.gstatic.com (door Axel goedgekeurd), met de OFL-tekst erbij. Controleer dat beide bestanden met de bytes `wOF2` beginnen.
- [ ] **Step 2: Maak `src/img/logo.png` opnieuw** uit `_ontwerp/img/logo.jpg`: bijna-witte pixels doorzichtig, alle andere pixels hun oorspronkelijke kleur met volledige dekking, alleen de rand verzacht. Meet het meest voorkomende rood en noteer de hexwaarde bovenaan `src/style.css` als `--rood`.
- [ ] **Step 3: Schrijf `.claude/images.js`**: server op poort 8363 die de bronfoto's uit de twee wetransfer-mappen in `C:\Users\axelw\Downloads` aanbiedt, een pagina toont die elke foto uit `.claude/fotos.json` met `createImageBitmap(…, {resizeWidth, resizeQuality:'high'})` op 800, 1400 en 2000 px zet en als WebP (kwaliteit 0,8) en JPEG (0,82) terugstuurt, de bestanden in `src/img/` schrijft en `src/img/fotos.json` bijwerkt. Een foto die smaller is dan een breedte krijgt die breedte niet.
- [ ] **Step 4: Zet om** door de pagina in het browserpaneel te openen. Expected: de pagina meldt "klaar", `src/img/fotos.json` bevat elke naam uit `.claude/fotos.json`, geen bestand van 0 bytes, het grootste WebP-bestand is kleiner dan 450 kB.
- [ ] **Step 5: Kopieer het certificaat** uit `C:\Users\axelw\Downloads\GlobalGAP geldig tot 23 maart 2027.pdf`.
- [ ] **Step 6: Vul `c.foto` in, bouw en controleer.** Expected: `node .claude/check.js` slaagt volledig, ook controle 6.

### Task 3: Ontwerpsysteem en de homepage in het Nederlands

**Files:**
- Create: `src/style.css`, `src/style.js`
- Modify: `src/delen/kader.js`, `src/paginas/home.js`, `src/teksten/nl.json` (en dezelfde sleutels, voorlopig in het Nederlands, in de drie andere talen)

**Interfaces:**
- Produces: klassen en gedrag die taak 4 hergebruikt:
  - `.scene-foto` (schermvullende foto met tekst erover), `.scene-tekst`, `.titel-reus`, `.titel-groot`, `.label`, `.link-pijl`, `.pil`, `.rijen` (lijst met haarlijnen), `.vragen` (`<details>`-lijst)
  - `data-opkomst` (rustige opkomst), `data-zoom` (foto zoomt uit), `data-woorden` (woorden lichten op), `data-vast` (scène blijft staan; de voortgang staat als `--p` op het element)
  - `<html class="js">` wordt door een inline regel in `<head>` gezet; alle animatie-CSS hangt onder `.js`
- Menu: `kader.js` schrijft één `<nav>`; `style.js` verbergt de balk bij omlaag scrollen en toont ze bij omhoog scrollen; onder 900 px opent een knop het schermvullende menu (`aria-expanded`, Esc sluit, focus blijft binnen).

- [ ] **Step 1: Zet `_ontwerp/concept.html` over** naar `kader.js`, `home.js`, `style.css` en `style.js`: zelfde scènes, zelfde waarden, zelf gehoste letters via `@font-face` met `font-display: swap`, foto's via `c.foto`. De uitlijning van de vier blokfoto's (`--sc`, `--tx`, `--ty`) blijft ongewijzigd.
- [ ] **Step 2: Voeg toe wat het voorbeeld nog niet had:** het menugedrag, het schermvullende menu, de scène Veelgestelde vragen (alleen vragen met een antwoord uit hoofdstuk 9 van het ontwerp), de volledige voettekst met BTW-nummer, privacylink en de link naar https://www.awwebdesign.be/, een skiplink en zichtbare focus.
- [ ] **Step 3: Bouw en controleer.** Run: `node .claude/build.js && node .claude/check.js`. Expected: slaagt.
- [ ] **Step 4: Bekijk in de browser** op 375, 800, 1024, 1366 × 650, 1440 en 1920 px. Expected: geen horizontaal scrollen (`scrollWidth === clientWidth`), geen overlap in de opening, het blok groeit in vier stappen, geen fouten in de console, geen verzoek naar een ander domein in het netwerkoverzicht.
- [ ] **Step 5: Bekijk zonder JavaScript en met beperkte beweging.** Verwijder tijdelijk de klasse `js` via de console en zet `prefers-reduced-motion` aan. Expected: alle tekst en foto's zichtbaar, de opening toont de plant.

### Task 4: De vijf vervolgpagina's, privacy en 404 in het Nederlands

**Files:**
- Modify: `src/paginas/over-ons.js`, `teelt.js`, `kwaliteit.js`, `vacatures.js`, `contact.js`, `privacy.js`, `404.js`, `src/teksten/nl.json`, `src/style.css`, `.claude/fotos.json`

**Interfaces:**
- Consumes: de klassen en `data-`attributen uit taak 3; geen nieuwe scripts tenzij een pagina iets nodig heeft dat nergens anders voorkomt.
- Produces: in `nl.json` de lijst `vacatures.lijst` (leeg: `[]`) met per vacature `{ "titel", "soort", "tekst" }`, en `vragen.home`, `vragen.teelt` als lijsten van `{ "v", "a" }`.

- [ ] **Step 1: Bouw elke pagina** volgens hoofdstuk 6 van het ontwerp. Elke pagina opent met één groot beeld of één grote titel en eindigt met de gedeelde voettekst. Kies per plek de best passende foto uit de genoemde nummers, bekijk ze eerst op ware grootte.
- [ ] **Step 2: Vacatures.** Bij een lege `vacatures.lijst` verschijnt alleen de inleiding en "Spontaan solliciteren"; er staat geen lege lijst en geen tekst als "geen vacatures". Test door tijdelijk één proefvacature toe te voegen, te bouwen, te kijken, en ze weer te verwijderen.
- [ ] **Step 3: Kwaliteit en certificaten.** De gegevens komen uit `gedeeld.json`; de pdf-link wijst naar `/documenten/globalgap-certificaat-geldig-tot-2027-03-23.pdf`.
- [ ] **Step 4: Bouw, controleer en bekijk** elke pagina op 375 en 1440 px. Expected: `check.js` slaagt; geen horizontaal scrollen; elke pagina is vanaf minstens drie andere pagina's bereikbaar (menu en voettekst tellen mee).

### Task 5: Contactformulier

**Files:**
- Create: `src/contact.php`, `src/paginas/bedankt.js`
- Modify: `src/paginas/contact.js`, `src/style.js`, `src/teksten/*.json`, `src/vast/robots.txt`

**Interfaces:**
- Consumes: `C:\Users\axelw\OneDrive\WEBDEV\PORTFOLIO\contact.php` en het verzendscript in `PORTFOLIO\style.js` als vertrekpunt.
- Produces: velden `naam`, `bedrijf`, `email`, `telefoon`, `bericht`, `toestemming` (waarde `ja`), verborgen `taal`, honeypot `website`. Met `Accept: application/json` antwoordt het script `{ "success": bool, "message": string }`; zonder die kop stuurt het door naar de bedanktpagina van de taal (paden zoals in taak 1), of bij een fout terug naar het formulier met `?fout=<code>`. Ontvanger en afzender staan bovenaan het bestand als `$NAAR` en `$VAN`, beide op `vanengelandbv.be`.

- [ ] **Step 1: Schrijf `contact.php`** met de meldingen in vier talen in het bestand zelf, gekozen op het veld `taal` (alleen `nl`, `fr`, `en`, `de`; anders `nl`). Regeleinden uit kopvelden verwijderen. Een gevuld honeypot krijgt een schijnbaar geslaagd antwoord.
- [ ] **Step 2: Formulier en script.** Zichtbare labels, `autocomplete`, juiste `type`, melding onder het formulier in een `aria-live`-gebied, knop uitgeschakeld tijdens het versturen.
- [ ] **Step 3: Lees `contact.php` na** tegen punt 5 van Review Focus, regel per regel. PHP kan hier niet draaien; noteer dat voor de oplevering.
- [ ] **Step 4: Bouw en controleer.** Expected: `check.js` slaagt; in de browser toont het formulier bij een lege verzending de ingebouwde veldmeldingen.

### Task 6: Frans, Engels en Duits

**Files:**
- Modify: `src/teksten/fr.json`, `en.json`, `de.json`, `src/contact.php` (alleen als een melding ontbreekt)

- [ ] **Step 1: Vertaal alle sleutels.** Schrijf zoals een teler in die taal het zou zeggen, niet woord voor woord. Vaktermen: persblok = motte pressée (fr), soil block (en), Presstopf (de). Zet de vaktermen die de klant moet nalezen in `gedeeld.json` onder `teBevestigen`.
- [ ] **Step 2: Bouw en controleer.** Expected: `check.js` slaagt voor alle 28 pagina's.
- [ ] **Step 3: Bekijk `/fr/`, `/en/` en `/de/`** en elke vervolgpagina op 375 en 1440 px. Expected: geen horizontaal scrollen, geen afgekapte titels; waar een titel niet past, krijgt die taal een kortere titel, geen kleinere letter.
- [ ] **Step 4: Loop de taalknop na** op elke pagina. Expected: ze komt telkens op dezelfde pagina in de andere taal uit.

### Task 7: Vindbaarheid volgens `seo-geo-klantsite`

**Files:**
- Create: `src/vast/.htaccess`, `src/vast/robots.txt`, `src/vast/llms.txt`, favicons in `src/vast/`, `src/img/og.jpg` (1200 × 630), `.claude/vermeldingen.md`
- Modify: `src/delen/kader.js`, `.claude/build.js`, `src/teksten/*.json`

- [ ] **Step 1: Laad de skill `seo-geo-klantsite`** en voer ze uit binnen de grenzen van hoofdstuk 8 van het ontwerp: alles technisch volledig; geen prijzen, geen opgevulde tekst, geen klantuitspraken, geen pagina met algemene voorwaarden.
- [ ] **Step 2: JSON-LD** wordt in `kader.js` opgebouwd uit `gedeeld.json` en de zichtbare tekst: `WebSite`, het bedrijf met `@id`, `FAQPage` op Home en Teelt, `BreadcrumbList` op de vervolgpagina's.
- [ ] **Step 3: `.htaccess`** naar het model van `PORTFOLIO/.htaccess`: één 301 naar https en www, `/index.html` naar `/`, cachekoppen, beveiligingskoppen, `ErrorDocument 404 /404.html`. HSTS blijft uit commentaar tot Axel de doorverwijzingen bevestigd heeft.
- [ ] **Step 4: Draai de controle uit `references/audit.md`** van de skill en `node .claude/check.js`. Expected: beide zonder fouten.

### Task 8: Eindcontrole en oplevering

- [ ] **Step 1: Volledige bouw en controle.** Run: `node .claude/build.js && node .claude/check.js`. Expected: alles slaagt.
- [ ] **Step 2: Loop hoofdstuk 11 van het ontwerp punt per punt na** in de browser en noteer per punt het resultaat.
- [ ] **Step 3: Toetsenbord.** Tab door Home en Contact: focus altijd zichtbaar, menu opent en sluit, formulier volledig bedienbaar.
- [ ] **Step 4: Onafhankelijke nalezing** van `src/` en `site/` door een verse lezer tegen het ontwerpdocument; verwerk wat klopt.
- [ ] **Step 5: Schrijf `OPLEVERING.md`** in de hoofdmap: wat uploaden (`site/`), hoe een tekst, een vacature of het certificaat aan te passen en opnieuw te bouwen, wat de klant nog moet bevestigen (`teBevestigen`), en wat hier niet getest kon worden (het formulier).
