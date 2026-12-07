# Opdracht: storingspagina

## Het idee

We hebben honderden sites op onze eigen servers. Gaat er één server plat, dan liggen tientallen sites tegelijk uit en bellen klanten ons op, vooral de kleine webshops.

Jij bouwt een storingspagina die blijft werken als onze servers dat niet doen. Wie naar een webshop gaat terwijl de server plat ligt, krijgt een pagina over díe shop (iets van: "we zijn zo terug") met onze laatste update erbij. Andere sites op dezelfde server noemen we nooit.

Je hebt ongeveer 18 werkdagen, verspreid over drie dagen per week. Het werk is verdeeld in vier fases, en na elke fase werkt er al iets. Fase 1 tot en met 3 zijn het minimum. Fase 4 doe je als je tijd overhoudt.

## Voor je begint

Je werkt helemaal via GitHub. Weet je nog niet goed hoe Git en GitHub werken? Zorg dan eerst dat je snapt wat clone, commit, push en pull doen. GitHub legt dat uit op https://docs.github.com/en/get-started.

Deze woorden kom je in de brief vaak tegen:

- **Repo**: een projectmap op GitHub, met alle bestanden en hun geschiedenis.
- **Issue**: een soort ticket in een repo, met een titel, een tekst en reacties eronder.
- **Label**: een etiket dat je aan een issue hangt, zoals `storing`.
- **GitHub Action**: een script dat GitHub voor je uitvoert, bijvoorbeeld elke keer dat er een issue bijkomt, of elke paar minuten.
- **Secret**: een geheime instelling van een repo. Je Action kan hem lezen, maar op GitHub ziet niemand wat erin staat.
- **GitHub Pages**: een gratis dienst van GitHub die de bestanden uit een repo als website online zet.
- **Cloudflare**: een dienst die tussen de bezoeker en onze server zit. Bij veel van onze webshops komt een bezoeker eerst bij Cloudflare, en Cloudflare haalt de pagina op bij onze server.
- **Cloudflare Worker**: een stukje code dat Cloudflare bij elk bezoek aan een site uitvoert, voordat de request bij onze server aankomt.

De domeincheck in fase 1 schrijf je in PHP. Al het andere ga je met TypeScript doen, dat is JavaScript met 'types' erbij.

## Hoe het in elkaar zit

Alles draait bij GitHub en Cloudflare, los van onze servers. Er komt dus geen server bij. Je bouwt drie onderdelen:

1. **De storingspagina.** Een webpagina die GitHub Pages voor ons online zet, op 
   https://dodo-internet.github.io/dodo-storingen/. Bij de pagina hoort het bestand `status.json`. Daarin staat per server of hij werkt, en wat onze laatste update is.
2. **Updates via issues.** Bij een storing openen wij een issue op GitHub, en elke update plaatsen we als reactie. Een GitHub Action zet die updates in `status.json`.
3. **Een Cloudflare Worker.** Normaal laat de Worker elk bezoek gewoon door naar de webshop. Reageert de server van de shop niet, dan laat de Worker de storingspagina zien, op het adres van de webshop zelf. Dit werkt alleen bij shops die achter Cloudflare zitten.

Je werkt in twee repo's:
- **`DODO-Internet/storingen-prive`** (deze repo, privé). Hier staan: 
	- Deze brief
	- De domeincheck uit fase 1
	- De Worker uit fase 3
- **`DODO-Internet/dodo-storingen`** (openbaar). Hier staan:
	- De storingspagina
	- `status.json`
	- De Actions uit fase 2 en 4

De tweede repo moet openbaar zijn, want bij ons account werkt GitHub Pages alleen met openbare repo's.

Je zal beide in beiden **TypeScript** en **PHP** wat code moeten schrijven.
## Fase 1: domeincheck (2 à 3 dagen)

Je begint met een PHP-script dat al onze domeinen controleert. Daarmee weten we welke shops achter Cloudflare zitten: alleen bij die shops kan de Worker straks iets doen.

Het script draai je op je eigen computer vanaf de command line, bijvoorbeeld met `php check.php`. Daarvoor heb je PHP 8 of nieuwer nodig.

Je krijgt van mij twee bestanden:

- `domains.txt`: al onze domeinen, één per regel, met achter elk domein de server waar het op staat. Bijvoorbeeld: `fietsenmaker.example server-a`.
- `servers.txt`: de IP-adressen van onze servers, één per regel, met de naam van de server erachter. Bijvoorbeeld: `192.0.2.10 server-a`.

Zet ze (op jouw pc) in de map `data/` van deze repo. Die map staat in `.gitignore`, de lijst met bestanden die Git overslaat. Zo komen ze nooit op GitHub.

Per domein zoekt je script vier dingen uit:

1. **Zit het achter Cloudflare?** Kijk naar welk IP-adres het domein wijst (het A-record in de DNS) en vergelijk dat met de IP-adressen van Cloudflare. Die lijst zet Cloudflare zelf online. Let op: dat een domein de nameservers van Cloudflare gebruikt, zegt niet genoeg. Staat een record in Cloudflare op "DNS only", dan gaat het verkeer alsnog buiten Cloudflare om.
2. **Verraadt het domein het IP-adres van onze server?** DirectAdmin, het beheerpaneel van onze servers, maakt bij elk domein records aan zoals `mail.` en `ftp.`. Wijzen die rechtstreeks naar een van onze servers, dan kan iemand via dat adres onze server vinden en Cloudflare omzeilen.
3. **Hoe lang is het SSL-certificaat nog geldig?** Dat is het certificaat achter het slotje in de browser. Je wilt het aantal dagen tot het verloopt.
4. **Wat doet de homepage?** De statuscode (bijvoorbeeld 200 of 301), het adres waar hij naartoe doorstuurt, en hoe lang het duurt.

Je script kijkt alleen: het vraagt DNS-gegevens op, doet een gewone request en logt nergens in. Eén domein tegelijk is prima, ook al duurt het dan even. Wil je het sneller, doe er dan hooguit een paar tegelijk. Geef elke request een timeout (een maximale wachttijd), anders blijft je script hangen op een domein dat niet reageert. Gaat het bij één domein mis, schrijf dat dan in het rapport en ga door met de rest.

Het resultaat is het bestand `data/report.json`, met één object per domein. Zet daarin ook de server van elk domein: daarmee weten we straks welke Worker bij welke shop hoort. Hoe zo'n object eruitziet, zie je in [`report.sample.json`](report.sample.json), met verzonnen domeinen. Stuur het echte rapport naar mij, niet via GitHub.

## Fase 2: de storingspagina (± 4 dagen)

Dit bouw je in de openbare repo `dodo-storingen`. Er komen drie dingen:

1. **`status.json`.** Per server staat hierin of hij werkt, sinds wanneer niet, en wat de laatste update was en hoe laat. Hoe het bestand er precies uitziet, bepaal je zelf.
2. **De status pagina.** Je schrijft hem in TypeScript, zonder framework (dus geen React of zoiets dergelijks). Hij laat de naam van de shop zien, een tekst als "we zijn zo terug", en de laatste update. Elke 30 seconden kijkt hij of de shop weer werkt, en zo ja, dan stuurt hij de bezoeker terug naar de shop. Om te testen zet je de naam van de shop in het adres van de pagina, bijvoorbeeld `https://dodo-internet.github.io/dodo-storingen/?site=fietsenmaker.example`.
3. **De Action voor updates.** Een storing is een issue met het label `storing`. Elke reactie op dat issue is een update, en als de storing voorbij is, sluiten we het issue. Je Action zet de issues en reacties om naar `status.json`. Let op: de repo is openbaar, dus iedereen met een GitHub-account kan een issue openen. Tel daarom alleen issues en reacties mee van mensen met schrijfrechten in de repo, zoals wij en jij. Ook de tekst van een issue komt dus van buiten. Zet die nooit rechtstreeks in een `run:`-commando van je workflow, maar geef hem door via een environment variable. Anders kan iemand met een slim gekozen titel zijn eigen commando's in jouw Action laten draaien.

Klaar als: je vanaf je telefoon een update plaatst, en die binnen een paar minuten op de pagina staat.

## Fase 3: de Worker (± 4 dagen)

De Worker zet je in deze repo. Je bouwt en test hem op je eigen computer met `wrangler`, het programma van Cloudflare voor Workers. Met `wrangler dev` draait je Worker lokaal. Gebruik als "webshop" een testsite die je zelf aan en uit kunt zetten, bijvoorbeeld een simpele webserver op je pc. Toegang tot onze Cloudflare heb je niet nodig.

Wat de Worker doet:

- Normaal stuurt hij elke request door naar de server van de shop, en het antwoord terug naar de bezoeker.
- Vraagt iemand een gewone pagina op (een GET-request voor HTML), en geeft de server een fout of antwoordt hij te lang niet, dan laat de Worker de storingspagina zien.
- De storingspagina stuurt hij met statuscode 503 ("tijdelijk niet beschikbaar") en een `Retry-After`-header. Zo weet Google dat het tijdelijk is, en komt de storingspagina niet in de zoekresultaten.
- Een trage shop is geen kapotte shop: sommige shops doen 2 à 3 seconden over een pagina. Maak je timeout dus niet te kort.
- De pagina en `status.json` haalt hij op bij GitHub Pages. Bewaar ze een minuutje bij Cloudflare (cache), zodat niet elke bezoeker opnieuw bij GitHub aanklopt. Werkt GitHub op dat moment ook niet, laat dan een eenvoudige pagina zien die in de Worker zelf zit.
- De pagina moet de update laten zien van de server waar de shop op staat. Zet daarvoor geen lijst met klantdomeinen in de code. Tip: maak één Worker per server, met dezelfde code en de naam van de server als instelling.

Wat de Worker nooit doet:

- Ingrijpen bij afrekenen, het WordPress-beheer (`/wp-admin`), `/wp-json/` en `admin-ajax.php`, meldingen van de betaalprovider Mollie, of requests die geen GET zijn, zoals een verstuurd formulier.
- Een bezoeker tegenhouden door een fout in zijn eigen code. Gaat er in de Worker iets mis, dan stuurt hij de request gewoon door, alsof hij er niet is.

Schrijf tests die controleren bij welke requests de Worker wel en niet ingrijpt.

Klaar als: je je testsite uitzet en de storingspagina op het adres van de testsite ziet, en je de testsite weer aanzet en de site gewoon terugkrijgt. Maak dan een issue in deze repo, dan zet ik de Worker op een testdomein bij Cloudflare.

## Fase 4: als je tijd overhoudt

- **Zelf storingen opmerken.** Een Action die elke paar minuten draait en kijkt of onze servers reageren. Gaat er één plat, dan opent de Action zelf een issue, zodat wij een melding krijgen. Ook zet hij op de pagina sinds hoe laat de storing er is. De servers die hij moet controleren, staan al in de secret `SERVERS` van `dodo-storingen`, in hetzelfde formaat als `servers.txt`. Die gebruik je in plaats van een lijst in de code. De logs van Actions in een openbare repo kan iedereen lezen: print de IP-adressen dus nooit, ook niet in een foutmelding. Let op: zulke geplande Actions lopen soms een paar minuten achter, en GitHub zet ze uit als er 60 dagen niets in de repo verandert.
- **Een draaiboek.** Een korte uitleg in de README van de openbare repo (de tekst die GitHub op de voorpagina van een repo laat zien): hoe plaats je een update, en hoe zet je een shop achter de Worker.
- **Extra's.** De naam en het logo van de shop op de pagina (die haalt de Worker op zolang de shop nog werkt), en teksten in het Duits, Engels en Frans.

## Regels

- **Vastlopen.** Loop je vast? Maak een issue in deze repo met wat je geprobeerd hebt en ga door met iets anders. Je hoeft niet op antwoord te wachten.
- **Zelf bouwen.** Er bestaan kant-en-klare statuspagina's en monitors die op GitHub draaien, zoals Upptime. Normaliter zou je die gewoon gebruiken, maar nu dus niet: het gaat erom dat je wat leert en de code zelf schrijft.
- **Geen klantgegevens op GitHub.** Klantdomeinen en IP-adressen van onze servers komen nooit op GitHub: niet in code, niet in issues en niet in logs, ook niet in deze privérepo. De enige uitzondering is de secret `SERVERS` (zie fase 4). Kijk voor elke commit met `git status` welke bestanden meegaan.
- **AI.** AI mag je gebruiken zoals je een collega iets vraagt: uitleg over code, een foutmelding laten verklaren, een stukje code overnemen. Wat niet mag: een agent het werk laten doen (Claude Code, Cursor, Copilot in agent-modus en zo), of een heel script laten genereren en dat overnemen. Je moet elke regel kunnen uitleggen.
