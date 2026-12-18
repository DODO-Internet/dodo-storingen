# Uptime Statuspagina

Deze applicatie toont storingsmeldingen van servers en is geschreven in TypeScript. De storingen komen uit GitHub Issues en worden opgeslagen in `data.json`. Als er een storing is, wordt de gebruiker via een Cloudflare Worker (lokaal met Wrangler) naar de statuspagina gestuurd.

## Inhoudsopgave

- [Projectstructuur](#projectstructuur)
- [Frontend aanpassen](#frontend-aanpassen)
- [Backend aanpassen](#backend-aanpassen)
- [GitHub Actions workflows](#github-actions-workflows)
- [Lokaal draaien met Wrangler](#lokaal-draaien-met-wrangler)

## Github

Deze repo is gemaakt op basis van github issues, Wil je dit correct laten werken moet je op github met issues werken en correcte tags. 
Een storing tag is required om alles te laten functioneren. 
Daarna kan je andere tags toevoegen, het is aangeraden om dit bij server names te houden. 
De andere tags worden namelijk de items in de array en dan is het duidelijk om welke server het gaat, en de updates die er onder staan.

voor meer context zie array structuur:
{
  "server-1": {
    "items": [
      {
        <!-- Dit is de originele issue -->
        "title": "dit is een test",
        "text": "testje\n\n",
        "time": "2026-12-07 14:19:19"
      },
      {
        <!-- dit is een update/comment van de issue -->
        "title": "",
        "text": "test",
        "time": "2026-12-07 14:19:19"
      }
    ]
  }
}

Als dit met tags van de servernamen wordt gedaan kan je later een website linken aan een server, en dan alleen de storing met die server laten zien.
Dit is weer handig ivm veiligheid/duidelijkheid voor de klant.

## Projectstructuur

```
.
├── .github/workflows/     # GitHub Actions workflows
│   ├── issue_check.yml    # Slaat storingen en reacties op in data.json
│   └── issue_remove.yml   # Reset data.json wanneer een storing wordt gesloten
├── js/
│   ├── browser/           # Frontend (TypeScript)
│   └── backend/           # Backend (TypeScript)
├── dist/js/browser/       # Gecompileerde frontend (wordt automatisch gegenereerd)
├── data.json              # Storingsdata
└── tsconfig.browser.json  # Configuratie voor de frontend
```

## Frontend aanpassen

1. Voer het volgende commando uit in de terminal:

   ```bash
   npm run watch:browser
   ```

2. Werk in de map `js/browser/`. TypeScript wordt dan automatisch omgezet naar `dist/js/browser/`.

3. Voeg het gecompileerde bestand toe aan je HTML:

   ```html
   <script type="module" src="./dist/js/browser/main.js"></script>
   ```

> **Let op:** Zonder `npm run watch:browser` wordt de JavaScript in `dist/js/browser/` **niet** bijgewerkt.

### Opslaglocatie aanpassen

De map waar de bronbestanden staan en de map waar de output wordt opgeslagen, zijn in te stellen in `tsconfig.browser.json`:

- `rootDir`: de map met de bronbestanden die gelezen worden.
- `outDir`: de map waar de gecompileerde bestanden worden opgeslagen.

## Backend aanpassen

De backend staat in `js/backend/` en is puur TypeScript. Er is geen compilatiestap nodig: je kunt het direct uitvoeren.

## GitHub Actions workflows

Er zijn twee workflows onder `.github/workflows/`.

### `issue_check.yml`

Deze workflow werkt de data bij wanneer een issue wordt geopend, gewijzigd of heropend. Hij slaat de inhoud van de issue en alle reacties op als updates in `data.json`.

> **Let op:**
> - De issue moet het label `Storing` hebben, anders wordt hij niet verwerkt.
> - De data wordt opgeslagen onder elk extra label dat je toevoegt. Bij labels `storing, server1` worden de issue en alle reacties opgeslagen als updates voor `server1`.

### `issue_remove.yml`

Deze workflow reset `data.json` wanneer een issue wordt gesloten.

> **Let op:** Er wordt niet de hele `data.json` gereset, alleen de arrays van de labels naast `Storing`. Als er twee issues met verschillende servers open staan en je sluit één issue, worden alleen de servers van die gesloten issue gereset.

## Lokaal draaien met Wrangler

Wrangler draait momenteel nog lokaal en niet op Cloudflare. Start de worker met:

```bash
npx wrangler dev js/backend/cf_worker.ts --port 8787
```

Het gedrag is als volgt:

1. De worker controleert of `localhost:3000` bereikbaar is.
2. Is dat zo, dan wordt de gebruiker naar die site doorgestuurd.
3. Is dat niet zo, dan wordt de statuspagina opgehaald.
4. Staat er na de wachttijd niets in `data.json`, dan wordt de gebruiker teruggestuurd naar de site die hij of zij probeerde te bereiken.

Er is ook een worker die de status controleerd. deze kan je vinden in js/backend/cf_worker_cron.ts 
hier hoef je inprincipe nooit iets aan te doen. informatie over hoe je deze update staat boven aan de file.