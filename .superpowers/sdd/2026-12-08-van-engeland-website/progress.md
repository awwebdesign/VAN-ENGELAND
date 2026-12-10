# SDD ledger — plan: docs/superpowers/plans/2026-12-08-van-engeland-website.md

Setup: Ruling: geen git-worktree, geen commits, geen task-start/task-done-scripts — de map is geen git-repo en het ontwerp (hoofdstuk 3) zegt dat Axel zelf commit — kost als fout: geen per-taak-diff voor de eindlezer; die leest dan src/ en site/ in hun geheel.
Pre-flight: T1 produceert c.t/c.url/c.foto/c.esc/c.g → T2 vult c.foto in → T3, T4 gebruiken ze: consistent.
Pre-flight: T3 bouwt de scène Veelgestelde vragen op Home, maar het plan laat `vragen.home` pas in T4 ontstaan. Ruling: `vragen.home` en `vragen.teelt` ontstaan in T3 — de homepage heeft ze nodig — kost als fout: niets.
Pre-flight: T5 maakt `bedankt.js`, T1 maakt alle paginamodules als stomp: consistent (T5 vult in).
Task 1: Ruling: stap 5 verwacht dat controle 2 (links en bronnen) slaagt, maar kader.js verwijst al naar letters, logo, style.css en style.js die pas in T2 en T3 bestaan — controle 2 mag tot en met T3 falen op exact die vijf bronnen — kost als fout: niets, T3 sluit het.
Task 1: complete (geen commits; tests: node .claude/build.js && node .claude/check.js → 33 pagina's, controles 1,3,4,5,6,7,8 ok, 2 faalt alleen op /fonts/*, /img/logo.png, /style.css, /style.js; taalcontrole: sleutel weg uit de.json → code 1, site/ niet geschreven)
Task 2: Ruling: WebP-kwaliteit voor de breedte 2000 verlaagd van 0,8 naar 0,72 — drie foto's waren groter dan de grens van 450 kB uit het plan — kost als fout: iets zachtere grote foto's; terug te draaien in .claude/images.js en opnieuw omzetten met ?alles=1.
Task 2: Ruling: --rood is #b82f28 (gemeten op de JPG van het oude logo: 61.941 pixels #b83028), niet #cc0a0a uit het voorbeeld — het ontwerp vraagt het rood van het logo — kost als fout: één regel in src/style.css.
Task 2: Ruling: build.js wist site/ niet meer in één keer maar overschrijft en ruimt daarna op wat niet bij de bouw hoort — OneDrive gaf EPERM op het verwijderen van de map — kost als fout: niets, zelfde resultaat.
Task 2: complete (tests: node .claude/build.js && node .claude/check.js → 33 pagina's, alle 8 controles ok; 27 foto's in src/img/fotos.json, 148 bestanden, grootste WebP < 450 kB, lettertypes beginnen met wOF2)
Task 3: Ruling: vervolgpagina's openen met een reuzetitel op papier en daaronder een schermvullende foto, niet met tekst over de foto — het logo (rood en zwart) is op een donkere foto niet leesbaar in de kop — kost als fout: de opening van vervolgpagina's is rustiger dan die van Home.
Task 3: Ruling: de uitspraak op Home is "Elke plant begint bij ons in een blok geperste potgrond" (zonder "eigen") — sommige teelten worden met meerdere zaden per blok gezaaid en dat is niet bevestigd — kost als fout: niets.
Task 3: complete (tests: build + check → 8/8 ok; browser 375, 800, 1024, 1366×650, 1440, 1920: overflow 0, geen overlap in de opening; zonder js-klasse: 14/14 opkomst zichtbaar, plant zichtbaar, opening 1× schermhoogte; regels voor beperkte beweging nagebootst: idem; menu opent, Esc sluit, focus terug op de knop; geen bron van een ander domein; geen aanraakdoel < 44 px; kop verdwijnt bij omlaag en komt als balk terug bij omhoog)
Task 4: Ruling: de genummerde contourcijfers bij "Zo kweken we" vervangen door een klein label "1 / 4" — de cijfers van Young Serif zijn laag en oogden zwak — kost als fout: niets.
Task 4: complete (tests: build + check → 8/8 ok; breedtetest 375, 800 en 1440 px op alle 9 Nederlandse pagina's: overflow 0; proefvacature getoond en weer verwijderd; lege lijst toont alleen inleiding en Spontaan solliciteren)
Task 5: Ruling: bij een fout zonder JavaScript toont contact.php zelf een eenvoudige pagina met de melding en een link terug, in plaats van terug te sturen met ?fout=… — die melding zou zonder JavaScript nooit zichtbaar worden — kost als fout: de foutpagina heeft geen menu.
Task 5: complete (tests: build + check → 8/8 ok; contact.php nagelezen: leeg verplicht veld, ongeldig e-mailadres, geen toestemming → melding 'velden' (422); gevuld honeypot → schijnbaar geslaagd; mail() mislukt → melding 'versturen' (500); lijsten in plaats van tekstvelden worden genegeerd; kopvelden zonder regeleinden. PHP kan hier niet draaien: niet uitgevoerd.)
Task 6: Ruling: buiten het Nederlands toont de site het telefoonnummer als +32 15 76 03 28 — Franse, Engelse en Duitse telers bellen vanuit het buitenland — kost als fout: Belgische Franstaligen zien het lange nummer.
Task 6: Ruling: de openingstitel staat in het Frans op 74 % en in het Duits op 70 % van de Nederlandse grootte — "De la graine / à la plante" en "Vom Samen / zur Pflanze" liepen anders buiten beeld — kost als fout: iets kleinere titel in die talen.
Task 6: complete (tests: build + check → 8/8 ok; alle 33 pagina's op 375 px: overflow 0, geen woord dat midden in een titel breekt, geen aanraakdoel < 44 px; opening in vier talen op 375, 800, 1366×650 en 1440: binnen beeld, geen overlap; taalknop op 32 pagina's wijst naar dezelfde pagina en terug)
Task 7: Ruling: .htaccess stuurt de adressen van de oude WordPress-site (/over-ons/, /contact/, /documenten/, oude pdf) door naar de nieuwe pagina's — staat niet in het plan, maar anders geven bestaande links en zoekresultaten een 404 — kost als fout: vier regels in src/vast/.htaccess.
Task 7: Ruling: favicon.svg is een SVG met de PNG van het beeldmerk erin — er is geen vectorlogo en de controle van de werkwijze vraagt een SVG-favicon — kost als fout: vervangen zodra de klant een vectorlogo bezorgt.
Task 7: complete (tests: build + check → 8/8 ok; controle uit references/audit.md op de 24 indexeerbare pagina's in vier talen: geen issues, geen dode links, elke pagina ≥ 3 inkomende links)
Task 8: stap 1-3 en 5 klaar (bouw.ps1 → build + check 8/8 ok, exit 0; toetsenbord op Contact: 30 focusbare onderdelen, alle met zichtbare focus, valstrik niet in de tabvolgorde, skiplink eerst; OPLEVERING.md geschreven). Stap 4 (onafhankelijke nalezing) loopt.
Final review: verse lezer (general-purpose, model opus), oordeel "ready after fixes".
Final: fixed liggende gsm: titel over de intro op 812×375, 667×375, 768×500 — openingstest (8 schermmaten × nl/de/fr, overlap, buiten beeld, intro ≥ 17 px) RED→GREEN, suite 8/8
Final: fixed toetsenbordfocus op verborgen kop — kop--weg gezet, Tab ingedrukt: klasse weg, focus op het logo RED→GREEN, suite 8/8
Final: fixed uitspraak op Home onleesbaar voor schermlezers (aria-label op <p>) — test: geen aria-label, wel .sr met de volledige zin RED→GREEN, suite 8/8
Final: fixed zonder JavaScript geen menu op gsm (hergradeerd van Minor naar Important: bezoeker kan Vacatures niet bereiken) — test zonder scripts op 375 px: link naar Vacatures zichtbaar, knop verborgen, overflow 0 RED→GREEN, suite 8/8
Final: fixed teksten (hergradeerd naar Important: zichtbare taalfout en telfout) — teksttest 9 beweringen RED→GREEN: "veertien andere teelten" weg in vier talen, Gemüsebauern, belofte "altijd op deze pagina" weg, "glass/unter Glas" weg, teBevestigen aangevuld met vaktermen, teeltnamen en tekst bij de procesfoto's; suite 8/8
Final: fixed intro van de opening op gsm was 15,2 px (grens 17 px) — openingstest RED→GREEN; op gsm lager dan 700 px valt de introzin weg en blijft de knop
Final: Ruling: "in een aparte afdeling met extra verwarming en belichting" en "geen verkoop aan particulieren" blijven staan — het eerste komt van de oude site, het tweede uit Axels voorbereiding; beide staan nu in teBevestigen — kost als fout: de klant moet twee zinnen schrappen.
Final: Ruling: de kleinere openingstitel in het Frans en Duits blijft (plan vroeg een kortere titel, geen kleinere letter) — "De la graine / à la plante" en "Vom Samen / zur Pflanze" zijn al de kortste goede vertaling — kost als fout: Axel kiest een andere titel in fr.json of de.json en zet --k terug op 1.
Final: Ruling: 320 px breed, afdrukstijlen en een limiet op het aantal formulierverzendingen blijven buiten beschouwing — staan niet in het ontwerp en het effect is klein — kost als fout: een heel oude gsm scrolt enkele pixels opzij.
Final: Ruling: geen finishing-a-development-branch en de werkmap .superpowers/ blijft staan — er is geen git-repo, dus dit logboek is het enige verslag — kost als fout: een map van 1 bestand extra.
Final: minor (deferred): twee kleuren buiten het palet (lichter rood bij aanwijzen in de voettekst, groen voor de geslaagde formuliermelding)
Final: minor (deferred): de teruggekomen kopbalk is even hoog als de gewone kop, niet smaller
Final: minor (deferred): check.js: controle 1 haalt de verwachte paden uit paginas.json zelf; hreflang-taal van de doelpagina, og:image en sitemap-adressen worden niet nagekeken; externe links via een deelreeks
Final: minor (deferred): build.js: een ontbrekende lege lijst geeft een stack trace in plaats van de nette lijst; lastmod is bij elke bouw de bouwdatum
Final: minor (deferred): JSON-LD: het bedrijf heeft per taal een andere url en beschrijving onder dezelfde @id; serviceType bevat een hele zin
Final: minor (deferred): de vier stapnamen in de opening zijn op gsm 9,9 px
Final: minor (deferred): de foto 'vrachtwagen' is omgezet maar wordt nergens gebruikt
Task 8: complete (tests: bouw.ps1 → build + check 8/8 ok, exit 0; teksttest 9/9; openingstest 8 maten × 3 talen ok; alle 33 pagina's op 375 px: overflow 0, geen aanraakdoel < 44 px, één h1; console zonder fouten)
Na de oplevering (op vraag van Axel): de zeven uitgestelde punten weggewerkt.
- check.js strenger: vaste adreslijst uit het ontwerp, hreflang-taal van de doelpagina, externe links op exacte hostnaam, og:image en JSON-LD-adressen bestaan, sitemap (precies de indexeerbare pagina's, vijf taalverwijzingen, lastmod), kleuren alleen uit het palet, geen ongebruikte foto's. RED: huidige site faalde op 6, 7 en 10; bewust gebroken hreflang, sitemap en externe link werden gevangen. GREEN: 10/10.
- kleuren: geslaagde formuliermelding in inkt, aanwijzen van het telefoonnummer in de voettekst via opacity. Controle 10 RED→GREEN.
- kopbalk: 72 px → 48 px als ze terugkomt (gemeten).
- stapnamen in de opening: 9,9 px → 11,2 px, op gsm in twee rijen van twee; openingstest 10 schermmaten × 4 talen RED (568×320) → GREEN.
- JSON-LD: het bedrijf heeft in elke taal url https://www.vanengelandbv.be/, serviceType weg. Controle 7 RED→GREEN.
- sitemap: lastmod is de datum van het jongste bronbestand van die pagina; getest door bronnen terug te dateren (en/jobs 2026-11-20, nl vacatures 2026-12-08).
- build.js: een ontbrekende lijst geeft de nette melding in plaats van een stack trace. RED→GREEN.
- foto 'vrachtwagen' verwijderd uit fotos.json en src/img. Controle 6 RED→GREEN.
Eindstand: bouw.ps1 → build + check 10/10, exit 0.
Na de oplevering (op vraag van Axel, 8 dec): de gebouwde site staat nu rechtstreeks in de projectmap in plaats van in site/. Dit wijkt af van hoofdstuk 8 van het ontwerp ("site/ het resultaat dat Axel uploadt"); Axels vraag gaat voor.
- build.js schrijft naar de projectmap, weigert te schrijven in src/, .claude/, docs/, _ontwerp/, .superpowers/ en ruimt alleen op wat een vorige bouw zelf schreef (.claude/gebouwd.json). Getest op een kopie: bronnen intact, oud gebouwd bestand opgeruimd, vreemd bestand blijft staan, pad naar src/ geweigerd.
- check.js leest de bestandenlijst uit gebouwd.json; 10/10.
- .htaccess maakt de bronmappen onbereikbaar als ze toch geüpload worden.
- site/ verwijderd; voorbeeld draait op poort 8361 vanuit de hoofdmap.
Voettekst herzien (8 dec, Axel: "te weinig"; voorstel goedgekeurd met "Ja, zet in de site"):
- kader.js: foto 151 bovenaan met verloop naar de grondkleur, reuzenummer erop, rij met aanvraagknop (niet op Contact), zes pagina's in de titelletter, gegevens met route en sluitingsdagen, certificaatblok, "Familiebedrijf sinds 1987" in de onderste regel.
- nieuwe sleutels voet.paginas, voet.kwaliteit, voet.cert ({tot} komt uit cert.tot), voet.sinds in vier talen.
- check.js: controle 11 (voettekst) RED op de oude versie (33 pagina's) → GREEN; nu 11/11.
- gemeten met een headless browser: 12 pagina's × 7 schermmaten (320 tot 1920 px), geen overloop, geen link onder 44 px. Met het oog bekeken: nl desktop en gsm, de gsm, fr desktop, contact desktop.
- gsm.js is nu ook als module bruikbaar; de zes gsm-bestanden zijn opnieuw gemaakt.
E-mailadres gecorrigeerd door Axel (8 dec): info@vanengelandbvba.be in gedeeld.json, de vier taalbestanden, contact.php (ontvanger) en llms.txt; afzender van het formulier blijft no-reply@vanengelandbv.be en staat bij de te testen punten. Bouw + check 11/11.
GitHub (8 dec): Axel publiceerde de repo awwebdesign/VAN-ENGELAND (publiek) met GitHub Pages aan. .gitignore houdt _ontwerp/ buiten de repo. De Pages-bouw met Jekyll faalde op een {{ in docs/superpowers/plans; .nojekyll toegevoegd. Omdat de site paden vanaf de hoofdmap gebruikt: .claude/pages.js maakt een kopie met de basis /VAN-ENGELAND ervoor (noindex, zonder contact.php en .htaccess) en .github/workflows/pages.yml zet die online (vereist Pages-bron "GitHub Actions", door Axel in te stellen). Lokaal getest: 33 pagina's onder /VAN-ENGELAND/ in headless Edge, 368 verzoeken, geen enkele mislukt of buiten de submap; 404-pagina met opmaak; formulier toont de foutmelding. Niet getest: de workflow zelf op GitHub (pas na Axels push).
Herziening teelten, sla-scène en reviews (10 dec, door Axel goedgekeurd als proef buiten de site, "Ja, zet in de site"):
- home: wintertelen in het rood met sleutel en uitgeschreven legende, "Op maat gekweekt." aan het einde van de zin; sla-scène met witte tekst en "Sla" in reuzeletters; reviews van Google onder de familie (score zonder aantal, vijf reviews met tekst, lang="nl" in de andere talen).
- teeltpagina: titel "Vijftien teelten, op maat gekweekt." met zin en aanvraagknop; drie groepen met foto's (130, nieuw 155 en 152); foto 109 (wintertelen) is niet meer in gebruik en verwijderd. Kwaliteitspagina: dezelfde drie groepen zonder foto's.
- check.js: controle 12 (teelten en reviews) RED op de oude versie (47 meldingen) → GREEN; nu 12/12 op 33 pagina's.
- gevonden bij het meten en opgelost: "Stangensellerie" viel op 320 px buiten het scherm. De lettergrootte rekent nu met de langste naam (--n uit het sjabloon). Daarna gemeten: home, teelt- en kwaliteitspagina in vier talen op zeven schermmaten (84 metingen), geen naam buiten zijn kolom, over een foto of buiten het scherm; de voettekstmeting (84) ook zonder fout.
- met het oog bekeken: nl en de teeltpagina desktop, de teeltpagina gsm, nl kwaliteit desktop, nl home desktop, en sla-scène gsm; de sla-scène ook in Chrome op volle breedte. Niet getest op een echte gsm.
