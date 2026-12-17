# Website Plantenkwekerij Van Engeland: ontwerp

Datum: 8 december 2026. Opdrachtgever: Axel Willockx (AW Webdesign). Klant: Plantenkwekerij Van Engeland.

Dit document beschrijft wat er gebouwd wordt en waarom. Een bouwer moet er een plan uit kunnen maken zonder Axel opnieuw te bevragen. Het goedgekeurde voorbeeld staat in `_ontwerp/concept.html` en is de visuele referentie voor alles hieronder.

## 1. Waarom

Plantenkwekerij Van Engeland kweekt jonge groenteplanten in persblok voor professionele telers. De huidige site (vanengelandbv.be) is sinds 2016 niet meer aangepast: ze werkt slecht op gsm, toont een verlopen certificaat, heeft een lege homepage en een e-mailadres dat naar een ander domein verwijst.

De nieuwe site moet **nieuwe klanten opleveren**: een teler die de site opent, moet binnen een paar seconden zien wat Van Engeland maakt, vertrouwen krijgen (familiebedrijf, schaal, geldig certificaat) en makkelijk contact kunnen opnemen. Dat moet ook lukken voor Franstalige, Engelstalige en Duitstalige telers.

Pakket: Business Site, tot 6 pagina's, vaste prijs. Hosting bij Combell. Axel uploadt de site zelf; niets staat online tot hij dat zegt.

## 2. Doelen, niet-doelen, anti-doelen

**Doelen**
- Aanvragen opleveren via telefoon, mail en contactformulier.
- Vindbaar zijn in Google en in AI-zoekmachines, in vier talen.
- Even goed werken op gsm als op computer.
- Een ontwerp dat alleen bij Van Engeland past.

**Niet-doelen**
- Geen webshop, geen klantenportaal, geen prijslijsten.
- Geen CMS. Axel doet het onderhoud via de bronbestanden.
- Geen blog of nieuws.
- Geen cookies, analytics of ingesloten diensten van derden, dus ook geen cookiebanner.

**Anti-doelen** (de site is mislukt als dit gebeurt, ook als ze technisch werkt)
- Ze ziet eruit als een ingekleurd sjabloon ("AI slop"): menu met knop, titel links en foto rechts, een rij cijfers in vakjes, genummerde kaartjes, foto's in kadertjes. Axel heeft een eerste voorstel om precies die reden afgekeurd.
- Animaties die de aandacht opeisen of het scrollen overnemen.
- Verzonnen feiten: geen cijfers, jaartallen, namen, reviews of beloftes die niet van de klant of uit het certificaat komen.
- Vertalingen die alleen in de browser wisselen en dus niet gevonden worden.

## 3. Randvoorwaarden

- **Techniek:** gewone HTML, CSS en JavaScript, zoals Axels andere sites. Geen framework. Enige servercode: `contact.php`.
- **Deze pc:** Node, Python en ImageMagick zijn niet geïnstalleerd. Node draait wel via VS Code: `ELECTRON_RUN_AS_NODE=1 "C:\Users\axelw\AppData\Local\Programs\Microsoft VS Code\Code.exe" script.js` (Node 24, zonder npm-pakketten). PowerShell 5.1 is beschikbaar.
- **Voorbeeld bekijken:** `.claude/launch.json` start `.claude/serve.ps1` op poort 8361.
- **Git:** de map is geen git-repo. Er wordt niets gecommit of gepusht tenzij Axel erom vraagt.
- **Bronmateriaal:** 236 bedrijfsfoto's (ca. 13 MB per stuk) in twee wetransfer-mappen in `C:\Users\axelw\Downloads`; het certificaat `GlobalGAP geldig tot 23 maart 2027.pdf` in dezelfde map; het logo alleen als JPG van de oude site (vrijgemaakte PNG in `_ontwerp/img/logo.png`).
- **Verplichte foto's** (door Axel gekozen): 207, 196, 151, 131, 130.
- **Talen:** Nederlands, Frans, Engels, Duits, met een taalknop.

## 4. Aanpakken

### Talen (gekozen door Axel)
- **A. Eigen adres per taal, uit één sjabloon (gekozen).** Eén sjabloon per pagina, één tekstbestand per taal, een script schrijft alle pagina's. Elke taal wordt gevonden; een wijziging gebeurt op één plek.
- B. Eén adres, tekst wisselt in de browser (zoals AIDI). Afgevallen: zoekmachines zien alleen Nederlands.
- C. Elke pagina vier keer met de hand. Afgevallen: elke wijziging vier keer, met kans op fouten.

### Ontwerp (gekozen door Axel na een voorbeeld)
- Eerst voorgelegd en **afgekeurd**: drie richtingen (Persblok, Serre, Kist) die elk een klassieke opbouw inkleurden.
- **Gekozen: "het blok vertelt het verhaal".** De homepage is een reeks schermvullende scènes. Ze opent met één persblok dat tijdens het scrollen groeit van leeg blok tot plant. Uitgewerkt in `_ontwerp/concept.html`.

### Beweging (keuze van de bouwer, door Axel gezien in het voorbeeld)
- Eigen, klein script dat aan de scrollpositie gekoppeld is. Geen GSAP of Lenis: de effecten zijn eenvoudig genoeg en zo blijft de site licht.

## 5. Ontwerpsysteem

Alles hieronder staat al in `_ontwerp/concept.html`; neem de waarden daar over.

**Kleur**
- Papier `#f3f3f1`, wit `#fbfbfa`, inkt `#171512`, potgrond `#141210`, gedempt `#6b6862`, haarlijn `rgba(23,21,18,.16)`.
- Rood is het enige accent: het logo, de puntjes bij wintertelen, en links bij aanwijzen. Nooit als vlak of knopkleur. De accentkleur wordt gemeten op het originele logo (de JPG van de oude site) zodat logo en accent exact hetzelfde rood hebben; het voorbeeld gebruikt voorlopig `#cc0a0a`. De vrijgemaakte PNG in `_ontwerp/` heeft het rood licht verschoven en wordt opnieuw gemaakt zonder kleurverschuiving. Een vectorlogo van de klant vervangt dit zodra het er is.
- Studiofoto's op wit staan op een verloop van `#e7e9ec` naar `#f7f7f6` en lopen via `mix-blend-mode: multiply` over in de pagina.

**Letters**
- Titels: Young Serif (één gewicht). Tekst: Instrument Sans (400, 500, 600). Beide OFL, zelf gehost als woff2, geen Google-koppeling op de echte site. De twee bestanden worden eenmalig gedownload van Google Fonts (fonts.gstatic.com): `YoungSerif-Regular.woff2` (ongeveer 30 kB) en de variabele `InstrumentSans.woff2` (ongeveer 60 kB), met hun licentietekst erbij in `src/fonts/`.
- Kleine labels: Instrument Sans 500, hoofdletters, spatiëring `.16em`. Spaarzaam gebruiken, niet boven elke sectie.
- Titels zijn groot en vloeiend geschaald met `clamp()`; lopende tekst minstens 17 px.

**Opbouw**
- Eén idee per scherm. Foto's schermvullend of tot aan de paginamarge, nooit in kaartjes met rand of schaduw.
- Weinig knoppen: één omlijnde pilknop per scherm hoogstens, verder onderstreepte links met een pijltje.
- Paginamarge `clamp(1.25rem, 4.2vw, 4.5rem)`.

**Beweging**
- Opkomst: 18 px omhoog en infaden, 0,9 s, `cubic-bezier(.22,.7,.2,1)`.
- Foto's zoomen rustig uit van 1,12 naar 1 terwijl ze door beeld schuiven.
- Homepage-opening: het scherm blijft staan over 270 vh; vier foto's faden na elkaar in; onderaan lopen vier stappen mee.
- Uitspraak op de plantbak: de woorden lichten één voor één op tijdens het scrollen.
- Alleen `transform` en `opacity`. Met `prefers-reduced-motion` staat alles uit en is de eindtoestand zichtbaar.
- Zonder JavaScript is alle inhoud zichtbaar (animatieklassen alleen actief als het script draait).

**Menu**
- Bovenaan: logo links; rechts de paginalinks en de taalcodes NL FR EN DE (huidige taal onderstreept, geen vlaggetjes). Volgorde en korte menunamen: Over ons, Teelt, Kwaliteit, Vacatures, Contact. De volledige paginanamen staan in de paginatitels en in het schermvullende menu.
- Bij omlaag scrollen verdwijnt het menu; bij omhoog scrollen komt het terug als smalle balk op papierkleur.
- Onder 900 px: logo, taalcodes en een menuknop die een schermvullend menu opent met de links in de titelletter, het telefoonnummer en de talen. Sluiten met Esc, focus blijft binnen het menu.

**Voettekst** (op elke pagina)
- Herzien op 8 dec 2026 nadat Axel de eerste versie "te weinig" vond; hij keurde het voorstel "de site eindigt in de grond" goed aan de hand van een proefpagina.
- Opent met foto 151 (persblokken met kiemplantjes van bovenaf) over de volle breedte, die naar onder overloopt in potgrondzwart. Daarop het label en het telefoonnummer in reuzecijfers als bellink. De foto zoomt licht mee bij het scrollen.
- Daaronder een rij met de zin van het aanvraagformulier en een witte knop "Planten aanvragen" naar het formulier. Die rij staat niet op de contactpagina zelf.
- Dan links de zes pagina's in de titelletter (rood puntje bij de huidige pagina; onder 900 px een lijst met haarlijnen) en rechts adres met routebeschrijving, openingsuren met de sluitingsdagen, mail, talen en een blok over het GlobalG.A.P.-certificaat met link naar Kwaliteit en certificaten.
- Onderaan: naam, "Familiebedrijf sinds 1987", BTW-nummer, privacylink en "Website door AW Webdesign" met link naar https://www.awwebdesign.be/.
- Alle tekst komt uit bestaande, al gebruikte zinnen en gegevens; de geldigheidsdatum komt uit dezelfde bron als op de certificaatpagina.
- Andere manieren die zijn afgewogen: alleen meer kolommen toevoegen aan de bestaande zwarte voettekst (lost "te kaal" niet op) en een reuzewoordmerk onderaan zoals op Axels eigen sites (concurreert met het reuzenummer, dat hier de oproep is).

## 6. Pagina's

De zes pagina's die Axel met de klant heeft afgesproken, in deze volgorde: Home, Over ons, Teelt en assortiment, Kwaliteit en certificaten, Vacatures, Contact. Daarbovenop een privacypagina. Alles in vier talen. Elke pagina opent met één groot beeld of één grote titel, in dezelfde taal als de homepage.

### Home
Zoals `_ontwerp/concept.html`, in deze volgorde:
1. Opening "Van zaad tot plant" met het groeiende blok (foto's 178, 177, 176, 175, uitgelijnd met de waarden uit het voorbeeld), korte intro, knop "Planten aanvragen" naar het contactformulier.
2. Uitspraak op foto 151.
3. De serre: foto 133 met "± 5 ha".
4. De vijftien teelten als één zin, foto 130, link naar Teelt en assortiment. Herzien op 10 dec 2026 (door Axel goedgekeurd als proef): de vier wintertelen staan in het rood in plaats van met een rood stipje erachter (dat las als een drukfout); naast het label staat de sleutel "Ook als winterteelt"; onder de zin staat voluit welke teelten dat zijn; de zin eindigt op een eigen regel met "Op maat gekweekt." (voor de klant heel belangrijk).
5. Foto 131 met het hoofdproduct. Herzien op 10 dec 2026: witte tekst onderaan op de foto met een donker verloop, label "Hoofdproduct", "Sla" in reuzeletters en de zin ernaast. De zwarte zin bovenaan vond Axel onprofessioneel.
6. Familie: foto 207, link naar Over ons. Daaronder, toegevoegd op 10 dec 2026: de reviews van Google. Links de score (4,4 / 5) met de datum en een link naar Google, zonder het aantal reviews (keuze van Axel); rechts de vijf reviews die een tekst hebben, met de naam, in de taal waarin ze geschreven zijn. Geen sterren in de gestructureerde gegevens.
7. Kwaliteit: foto 196 met de certificaatgegevens, link naar Kwaliteit en certificaten.
8. Veelgestelde vragen: een rustige lijst met haarlijnen, elke vraag openklapbaar (`<details>`), geen kaartjes. Deze scène staat niet in het voorbeeld en komt erbij voor de vindbaarheid (zie hoofdstuk 8).
9. Voettekst.

### Teelt en assortiment
- Opening: plantbak van bovenaf (foto 147 of 123) met de paginatitel.
- "Zo kweken we": het verloop in beeld met de procesfoto's, in de volgorde persen (002), zaaien (048), opkweken in de serre (108 of 144), klaar voor vertrek (024). Korte bijschriften; geen termijnen of technische cijfers die niet bevestigd zijn.
- Assortiment, herzien op 10 dec 2026 (door Axel goedgekeurd als proef; samen met het familieverhaal het belangrijkste van de site): titel "Vijftien teelten, op maat gekweekt." met ernaast de zin over op bestelling en op maat en de knop "Planten aanvragen". Daaronder drie groepen, hoe belangrijker hoe groter: het hoofdproduct als één grote foto (130) met "Sla" erover; "Ook als winterteelt" (andijvie, selder, venkel, paksoi) met foto 155; "Ook in ons assortiment" (de tien andere) met foto 152. Een foto per teelt kan niet: uit de bedrijfsfoto's valt niet af te leiden welke teelt erop staat. De lettergrootte rekent met de langste naam, zodat lange namen in een andere taal binnen hun kolom blijven.
  - Overwogen: de lijst met haarlijnen en kleine labels (te onduidelijk, afgewezen), drie groepen in letters alleen (eerst voorgesteld; Axel vroeg foto's), drie kaarten naast elkaar (leest als sjabloon).
- Voor welke teeltwijze: vollegrond, glas en hydrocultuur.
- Behandeling bij het zaaien (Phytodrip), toegevoegd op 17 dec 2026 en op vraag van Axel dezelfde dag uitgewerkt tot een eigen scène (door hem goedgekeurd als proef): de enige donkere scène op de pagina, met foto 001 (pas geperste blokken met het kuiltje voor het zaad) die in de grondkleur overloopt, het label, "Phytodrip" in reuzeletters, de kernzin in de titelletter, drie regels (tegen, wanneer, middel) en de aanvraagknop. Overwogen: titel met alinea ernaast (stond er eerst, te onopvallend) en foto links met tekst rechts (dat patroon komt op deze pagina al vier keer voor).
- Veelgestelde vragen over teelt en bestellen, in dezelfde vorm als op de homepage.
- Afsluiter met link naar contact.

### Kwaliteit en certificaten
- Opening: studiofoto (179 of 196).
- Wat GlobalG.A.P. is, in twee zinnen.
- Gegevens: geldig van 24 maart 2026 tot 23 maart 2027, GGN 4052852474009, certificaat nr. 62012, TÜV NORD INTEGRA, norm IFA Plants (Plant Propagation Material).
- Download van de pdf en een link naar https://www.globalgap.org/validate.
- De vijftien gecertificeerde teelten, in dezelfde drie groepen als op Teelt en assortiment maar zonder foto's.

### Over ons
- Opening: groepsfoto in de serre (212 of 201).
- Het verhaal in drie momenten: 1987 gestart op het ouderlijke tuinbouwbedrijf in de Varestraat in Sint-Katelijne-Waver; 1992 uitgebreid naar de Slameuterstraat in Onze-Lieve-Vrouw-Waver; vandaag ongeveer vijf hectare serre.
- Foto 207 groot. Namen en functies alleen als de klant ze aanlevert.

### Vacatures
- Opening: mensen aan het werk in de serre (bijvoorbeeld foto 164, 165, 022 of 025) met de paginatitel.
- Korte inleiding over werken bij Van Engeland, alleen met bevestigde feiten: familiebedrijf, ongeveer vijf hectare serre, Onze-Lieve-Vrouw-Waver.
- Openstaande vacatures als rustige lijst met haarlijnen: functietitel, soort werk (voltijds, deeltijds, seizoen) en een korte omschrijving. De vacatures staan in het tekstbestand per taal, zodat Axel er later zelf één toevoegt of weghaalt.
- Er worden geen vacatures verzonnen. Zolang de klant er geen heeft aangeleverd, toont de pagina alleen het blok "Spontaan solliciteren".
- Spontaan solliciteren: telefoon en mail als links, plus een verwijzing naar het contactformulier.
- `JobPosting` in de JSON-LD alleen voor echte, aangeleverde vacatures.

### Contact
- Grote titel met telefoonnummer en mailadres als links.
- Adres met een link naar de routebeschrijving (geen ingesloten kaart), openingsuren.
- Formulier: naam, bedrijf, e-mail, telefoon, bericht, verplicht vakje voor de privacyverklaring. Verstuurt zonder herladen en toont de melding onder het formulier.
- Beeld: de vrachtwagen (042) of de serre.

### Privacy
- Korte privacyverklaring per taal, `noindex`. Opbouw overnemen van `CROMBRUGGEN/privacy.html` en aanpassen aan deze site (alleen het contactformulier verwerkt gegevens).

### 404
- Eén eenvoudige pagina met de vier talen onder elkaar, `noindex`.

## 7. Talen en adressen

Nederlands staat in de hoofdmap, de andere talen in een eigen map. Adressen eindigen op `.html`, zoals op Axels andere sites, en zijn vertaald.

| Pagina | NL | FR | EN | DE |
|---|---|---|---|---|
| Home | `/` | `/fr/` | `/en/` | `/de/` |
| Teelt | `/teelt-en-assortiment.html` | `/fr/culture-et-assortiment.html` | `/en/crops-and-range.html` | `/de/kulturen-und-sortiment.html` |
| Kwaliteit en certificaten | `/kwaliteit-en-certificaten.html` | `/fr/qualite-et-certificats.html` | `/en/quality-and-certificates.html` | `/de/qualitaet-und-zertifikate.html` |
| Vacatures | `/vacatures.html` | `/fr/offres-d-emploi.html` | `/en/jobs.html` | `/de/stellenangebote.html` |
| Over ons | `/over-ons.html` | `/fr/a-propos.html` | `/en/about.html` | `/de/ueber-uns.html` |
| Contact | `/contact.html` | `/fr/contact.html` | `/en/contact.html` | `/de/kontakt.html` |
| Privacy | `/privacy.html` | `/fr/confidentialite.html` | `/en/privacy.html` | `/de/datenschutz.html` |

- De taalknop gaat naar dezelfde pagina in de andere taal.
- Geen automatische doorverwijzing op browsertaal.
- `<html lang>` per taal: `nl-BE`, `fr-BE`, `en`, `de`.
- Elke pagina heeft `hreflang` naar de vier talen en `x-default` naar het Nederlands, en een eigen `canonical`.
- De vertalingen schrijft de bouwer; vaktermen (persblok, opkweek, wintertelen) gaan ter controle naar de klant.

## 8. Techniek

**Mappen**
- `src/` bronnen: paginasjablonen, gedeelde stukken (kop, menu, voettekst), `teksten/nl.json`, `fr.json`, `en.json`, `de.json`, `style.css`, `style.js`, `contact.php`.
- De gebouwde site staat rechtstreeks in de projectmap (`index.html`, `fr/`, `img/` ...), zoals bij Axels andere sites. Gewijzigd op 8 december 2026 op vraag van Axel; eerst was dit een submap `site/`. De bestanden worden volledig door het script geschreven; nooit met de hand aanpassen. `.claude/gebouwd.json` somt ze op.
- `.claude/` hulpmiddelen: `build.js` (het script), `serve.ps1`, `launch.json` (met een tweede instelling die `site/` toont op poort 8362).
- `_ontwerp/` het voorbeeld; hoort niet bij de site.
- De drie lege bestanden in de hoofdmap (`index.html`, `style.css`, `style.js`) vervallen.

**Script (`.claude/build.js`)**
- Gewone Node zonder pakketten. Leest sjablonen en teksten, schrijft alle pagina's naar `site/`, kopieert de vaste bestanden, zet een versienummer achter `style.css` en `style.js`, en schrijft `sitemap.xml` met de taalvarianten.
- Stopt met een duidelijke fout als een tekstsleutel in een taal ontbreekt.

**Foto's**
- Per foto drie breedtes (ongeveer 800, 1400 en 2000 px) in WebP met een JPEG als terugval, met `width`, `height`, `srcset` en `sizes`. Eerste beeld van elke pagina met voorrang laden, de rest `loading="lazy"`.
- Er staat geen WebP-omzetter op deze pc. De bouwer kiest hoe hij omzet zonder iets te installeren zonder toestemming; een lokale omzetting via de browser (canvas naar WebP) is een bruikbare weg.
- Alt-teksten per taal.

**Formulier (`contact.php`)**
- Overnemen van `PORTFOLIO/contact.php`: `mail()`, afzender op het eigen domein, antwoordadres van de bezoeker, honeypot-veld, verplichte toestemming, antwoord als JSON, werkt ook zonder JavaScript.
- Meldingen in de taal van de pagina.
- Twee aanpassingen tegenover het origineel: zonder JavaScript krijgt de bezoeker een gewone bedankpagina in plaats van JSON, en het honeypot-veld krijgt een andere naam dan `company`, omdat het formulier een echt veld "bedrijf" heeft.

**Hosting**
- `.htaccess` zoals in PORTFOLIO: één doorverwijzing naar https en www, `/index.html` naar `/`, cache- en beveiligingskoppen, eigen 404.
- Het certificaat staat als `site/documenten/globalgap-certificaat-geldig-tot-2027-03-23.pdf`.

**Vindbaarheid**
Na de bouw wordt Axels eigen werkwijze `seo-geo-klantsite` uitgevoerd. Waar die werkwijze en dit document botsen, geldt dit document. Concreet:
- **Volledig volgens de werkwijze:** alles per pagina (titel, beschrijving, één h1, canonical, Open Graph, favicons, skiplink, alt-teksten), JSON-LD (`WebSite`, het bedrijf met `@id`, adres, coördinaten 51.049 en 4.572 uit het certificaat, openingsuren, telefoon, KBO-nummer; `FAQPage` en `BreadcrumbList` waar ze van toepassing zijn), `sitemap.xml` met de taalvarianten, `robots.txt` met Axels inhoudssignalen, `llms.txt`, `.htaccess`, 404 en juridische pagina's met `noindex`, de controle uit `references/audit.md`, en het werkdocument voor Google Business Profile in `.claude/`.
- **Aangepast voor deze klant (voorstel van de bouwer, door Axel te bevestigen):**
  - Veelgestelde vragen op Home en op Teelt en assortiment, alleen met antwoorden uit hoofdstuk 9. Vragen die de klant moet beantwoorden (levertermijn, leveringsgebied, minimumafname, blokmaten) komen er pas bij als het antwoord er is.
  - De homepage krijgt zoveel tekst als de bevestigde feiten toelaten; er wordt niet opgevuld om 1.000 woorden te halen.
  - Geen prijzen: het is B2B en op bestelling. De site zegt dat de prijs op aanvraag is.
  - Klantuitspraken alleen als de klant ze aanlevert, woordelijk.
  - Een pagina met algemene voorwaarden alleen als de klant voorwaarden heeft; ze telt dan als juridische pagina, zoals de privacypagina, bovenop de zes afgesproken pagina's.
- De werkwijze schrijft Vlaams-Nederlands voor; hier geldt dat voor de Nederlandse versie, en de andere drie talen volgen dezelfde regels in hun eigen taal.

## 9. Inhoud en feiten

**Bevestigd** (uit Axels voorbereiding, de oude site of het certificaat)
- Familiebedrijf, gestart in 1987 in de Varestraat in Sint-Katelijne-Waver, sinds 1992 in de Slameuterstraat 9, 2861 Onze-Lieve-Vrouw-Waver.
- Serre van ongeveer 5 hectare, teelt in persblok, op maat van de klant.
- Van de klant zelf (Wouter Van Engeland, mail van 12 dec 2026): het btw-nummer klopt; alleen verkoop aan professionele telers; sla wordt met gepilleerd zaad gezaaid, kool, paksoi, peterselie en andere kruiden meestal niet; de planten blijven van zaaien tot levering in de eigen plantbakken en de chauffeur neemt de lege bakken van de vorige levering mee; geperst en gezaaid is op de blokfoto's hetzelfde, de kleinste plantjes zijn gekiemd en de grootste plantklaar; er zijn nu geen vacatures; in 2026 ongeveer 150 miljoen plantjes gezaaid; klanten in België, Nederland, Duitsland en Zwitserland, andere landen bespreekbaar, ook al geleverd in Slovenië.
- Feedback van de klant van 17 dec 2026, door Axel toegezegd en verwerkt: het derde stadium bij de blokken heet "Groeien"; "kool" is een verzamelnaam, in het assortiment staat "koolsoorten" (het certificaat splitst het op, daar blijft "kool"); de kwekerij kan veel meer dan de vijftien gecertificeerde teelten opkweken, op vraag van de teler, en de site zegt dus niet meer "vijftien teelten" als omschrijving van het aanbod; "winterteelt" was onduidelijk: alle teelten worden het hele jaar door gekweekt en enkele soorten, zoals andijvie, staan in de wintermaanden in de verwarmde en belichte afdeling, dus de aparte wintergroep en de rode woorden op home zijn weg; de familiefoto's (201, 207, 228) zijn weg, in afwachting van een foto uit de beginjaren; nieuw op de teeltpagina: behandeling tegen bladluis bij het zaaien met Phytodrip (een druppel insecticide bij het zaadje, momenteel Closer), andere behandelingen bespreekbaar.
- Hoofdproduct sla en sla-alternatieven, voor vollegrond, glas en hydrocultuur.
- Wintertelen: andijvie, selder, venkel en paksoi, met extra verwarming en belichting.
- Klanten zijn professionele telers.
- Telefoon 015 76 03 28. Open maandag tot vrijdag 8u–12u en 13u–18u, zaterdag 8u–12u, zon- en feestdagen gesloten.
- GlobalG.A.P.: zie pagina Kwaliteit en certificaten. Vijftien teelten: sla, andijvie, radicchio, rucola, selder, knolselder, venkel, paksoi, bloemkool, broccoli, kool, courgette, pompoen, rode biet, peterselie.

**Aannames van de bouwer, door Axel te bevestigen bij de klant** (in de teksten gemarkeerd tot ze bevestigd zijn)
- E-mailadres `info@vanengelandbv.be` (door de klant gevraagd op 17 dec 2026; van 8 tot 17 dec stond hier op vraag van Axel `info@vanengelandbvba.be`; eerst stond hier het adres zonder "ba").
- BTW-nummer BE 0448.077.345 (uit openbare bronnen).
- De site komt op `https://www.vanengelandbv.be/`.
- Er komt geen naam van een contactpersoon op de site zolang de klant daar niet om vraagt (Axels voorbereiding noemt Wouter Van Engeland).
- Naam in de voettekst, de privacyverklaring en de JSON-LD: "Plantenkwekerij Van Engeland" met adres en BTW-nummer. De rechtsvorm (het certificaat zegt nog "bvba", de KBO "besloten vennootschap") wordt alleen vermeld als de klant ze bevestigt.

**Open, zonder invloed op de bouw**
- Vacatures: welke functies er openstaan, met per functie een titel, het soort werk en een korte omschrijving. De pagina wordt hoe dan ook gebouwd; de lijst vult zich zodra de klant ze aanlevert.
- Namen en functies bij de familiefoto.
- Een vectorversie van het logo.
- Nalezen van de vaktermen in het Frans, Engels en Duits.

## 10. Wat de bouwer zelf beslist

- Exacte maten, breekpunten en fijnafstelling van de scènes op de vervolgpagina's, binnen het systeem van hoofdstuk 5.
- Welke van de genoemde foto's het best werkt per plek, en bijkomende foto's uit de reeks waar een pagina er nood aan heeft.
- De precieze formulering van de teksten, zolang er geen feit bij komt dat niet in hoofdstuk 9 staat.
- De opbouw van sjablonen en tekstbestanden.

## 11. Klaar wanneer

- Alle 28 pagina's (zes inhoudspagina's en de privacypagina, in vier talen) en de 404 bestaan in `site/`, zonder dode links, en elke taalknop komt op de juiste pagina uit.
- Nagekeken op 375, 800, 1024, 1366 × 650, 1440 en 1920 px: geen horizontaal scrollen, geen overlappende tekst.
- Nagekeken zonder JavaScript en met `prefers-reduced-motion`: alle inhoud zichtbaar.
- Toetsenbord: zichtbare focus, menu en formulier volledig bedienbaar; aanraakdoelen minstens 44 px.
- Geen verzoeken naar andere domeinen, geen fouten in de console.
- Het formulier is op de pc niet te testen (geen PHP); dat gebeurt na het uploaden. Dat wordt bij de oplevering zo gemeld.
