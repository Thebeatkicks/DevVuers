# Utpost

Plattform för friluftsdestinationer med redaktionella guider,
användarnas turer, mätpunkter och bilder.

## Struktur

- `api/` – Express, GraphQL Yoga, Postgres, MongoDB och Contentful-klient.
- `client/` – Vue 3, Vue Router, Pinia, urql och nginx-konfiguration.
- `functions/` – Azure Function (`process-image`) för bildbearbetning i fyra varianter.
- `shared/` – gemensamma TypeScript-typer för REST-kontraktet.
- `infra/` – Azure-konfiguration och uppsättningsskript för staging, OIDC-identitet, Functions och CMS-secrets.
- `scripts/` – hjälpskript för CMS-migrering, prestanda-/uppladdningsmätning och AI-granskning.
- `docs/` – beslutsdokument, teststrategi, säkerhet, prestanda och pipelinebeskrivning.

GraphQL-klientens typer och dokument genereras från API-schemat
och klientens frågor till `client/src/gql/`.

## Arkitektur

```mermaid
flowchart TB
  User["Användare (webbläsare)"]
  Editor["Redaktör"]

  subgraph GH["GitHub (CI/CD & Registry)"]
    Actions["GitHub Actions (CI/CD, OIDC)"]
    GHCR["GHCR (api- & client-images)"]
  end

  subgraph ACA["Azure Container Apps – utpost-staging (swedencentral)"]
    Nginx["Klient / nginx (client/, Vue SPA, port 80, publik HTTPS)"]
    API["Express / GraphQL Yoga (api/, port 4000)"]
    PG[("Postgres 16 (localhost:5432)")]
    Mongo[("MongoDB 8.2 (localhost:27017)")]
  end

  subgraph AZFN["Azure Functions – Flex Consumption (swedencentral)"]
    Fn["Azure Function: process-image (functions/, Node 22)"]
  end

  subgraph CMS["Contentful (SaaS)"]
    CAPI["Delivery & Preview API"]
    Webhook["Webhook (Publish / Unpublish)"]
  end

  User -->|"HTTPS (SPA, /api, /graphql)"| Nginx
  Nginx -->|"HTTP proxy (/api, /graphql)"| API
  API -->|"SQL (turer, guider, användare, foton)"| PG
  API -->|"Mätpunkter via DataLoader"| Mongo
  API -->|"HTTPS POST + x-functions-key"| Fn
  API -->|"HTTPS GET + Bearer-token (60 s cache)"| CAPI

  Editor -->|"Redigerar & publicerar"| CAPI
  CAPI -->|"Trigger"| Webhook
  Webhook -->|"HTTPS POST /api/cms/webhook + X-Utpost-Webhook-Secret"| Nginx

  Actions -->|"Bygger & pushar SHA-taggade images på main"| GHCR
  Actions -->|"OIDC deploy + /api/health & GraphQL-röktest"| ACA
  ACA -.->|"Pullar SHA-taggade images"| GHCR
  Actions -->|"OIDC deploy av functions/ + röktest"| Fn
```

I molnet kör staging som en enda Azure Container App (`utpost-staging` i `swedencentral`) med `client` (nginx), `api`, `postgres` och `mongo` som sidecars som skalar till noll (`minReplicas: 0`, `maxReplicas: 1`), medan bildbearbetningen (`process-image`) kör separat i Azure Functions (Flex Consumption) och redaktionellt innehåll hämtas från Contentful med 60 sekunders cache och direkt cache-tömning via webhook. Eftersom staging-databaserna saknar beständig volym startar de tomma vid kallstart och seedas automatiskt av `api/src/boot.js` (`SEED_ON_START=1`), och inför produktion ska de ersättas av hanterade, beständiga databaser. Lokalt körs samma delar med Docker Compose (eller med Node lokalt och databaserna i Docker) med beständiga Docker-volymer, lokala gitignorerade `.env`-filer i stället för Azure secrets, `API_UPSTREAM=api:4000` (eller Vite-proxy) i stället för `localhost:4000` samt valfri Contentful- och lokal Azure Function-koppling (`func start`). Arkitekturvalen motiveras i beslutsdokumenten för [hosting](docs/decisions/hosting.md), [databas](docs/decisions/databas.md), [API-stil](docs/decisions/api-stil.md), [rendering](docs/decisions/rendering.md), [serverless](docs/decisions/serverless.md), [CMS](docs/decisions/cms.md) och [AI-granskning](docs/decisions/ai-granskning.md).

## Krav

- Node.js `^22.18.0 || >=24.12.0`.
- Docker Desktop (igång innan du kör Docker Compose).
- Miljöfilerna `.env` i repots rot **och** `api/.env` (båda ignoreras av Git och ska aldrig committas).

Kopiera `.env.example` till **både** rotens `.env` och `api/.env` innan du kör `docker compose` eller `npm`-kommandon. Docker Compose läser rotens `.env` även när du bara startar `postgres` och `mongo` (eftersom hela `compose.yaml` interpoleras), och API-skripten (`seed`, `migrate:logs`, `test:api`) läser `api/.env`.

I Git Bash / macOS / Linux:

```bash
cp .env.example .env
cp .env.example api/.env
```

I PowerShell:

```powershell
Copy-Item .env.example .env
Copy-Item .env.example api/.env
```

`.env.example` innehåller redan fungerande standardvärden för lokal utveckling (`DATABASE_URL`, `MONGO_URL`, `JWT_SECRET` m.fl.). Contentful- och Azure Function-variablerna kan lämnas tomma vid vanlig lokal start — utan dem körs appen utan CMS-notiser/CMS-texter och utan bildbearbetningsfunktionen. Redan satta miljövariabler har företräde framför `.env`-filerna.

## Lokal utveckling

Kör kommandona från repots rot efter att du kopierat `.env` och `api/.env` enligt ovan. **Välj ett av de två alternativen nedan** (kör inte båda samtidigt eftersom båda använder port `3001` och samma Docker-volymer för databaserna).

### Alternativ A: Databaser i Docker, applikationen lokalt (rekommenderat för utveckling)

```bash
npm ci
docker compose up -d postgres mongo
```

Vänta tills båda databaserna visar `healthy` (kontrollera med `docker compose ps`). På en tom utvecklingsdatabas:

```bash
npm run seed
npm run migrate:logs
npm run dev
```

`seed` tömmer och återskapar testdata i Postgres. Kör det inte om
du vill behålla befintlig lokal data. Efter en ny seedning behöver
`migrate:logs` köras igen.

Vid senare starter, när databaserna redan innehåller rätt data:

```bash
docker compose up -d postgres mongo
npm run dev
```

| Tjänst | Adress vid lokal Node-körning |
|---|---|
| Vue-klient | http://localhost:3001 |
| API | http://localhost:4000 |
| GraphiQL | http://localhost:4000/graphql |

### Alternativ B: Klient, API och databaser i Docker

Om du har kört Alternativ A tidigare, stoppa först `npm run dev` så att port `3001` är ledig.

```bash
docker compose up --build -d
```

`compose.yaml` sätter `SEED_ON_START: "1"`, så API-containern väntar på Postgres och kör `seed` + `migrate:logs` **automatiskt** när databasen är tom. Du behöver alltså inte köra någon manuell seedning vid första start.

Om du ändå vill nollställa och seeda om testdata manuellt inne i API-containern, kör med `node` (inte `npm`, eftersom `npm` tas bort ur API-imagen i `api/Dockerfile`):

```bash
docker compose exec api node src/db/seed.js
docker compose exec api node src/db/migrate-logs.js
```

Öppna klienten på http://localhost:3001.

Nginx skickar `/api` och `/graphql` vidare till API-containern.
API-porten 4000 publiceras inte separat i den nuvarande Compose-filen.

### Databasadresser

| Körmiljö | Postgres | MongoDB |
|---|---|---|
| Node lokalt, databaser i Docker | `localhost:5433` | `localhost:27017` |
| API inne i Compose | `postgres:5432` | `mongo:27017` |
| GitHub Actions Integration | `localhost:5432` | `localhost:27017` |

Mongo-anslutningen använder `authSource=admin` för autentisering
med Compose-miljöns root-användare.

Databaserna har namngivna volymer. `docker compose down` behåller
datan; `docker compose down -v` tar bort volymerna.

### Verifierad uppstart på färsk klon

- **Provläsare:** Sheyma (skrev inte startinstruktionerna).
- **Datum och commit:** 2026-12-14, `17635269fb7c81e12a8d73fc8d9a0bdc2e734e16` (`origin/main`, färsk klon i separat mapp).
- **Miljö:** Windows, Git Bash, Node `v22.23.4`, npm `10.9.9`, Docker `29.9.3`.
- **Kommandon som kördes:** `git clone`, `npm ci`, `cp .env.example .env`, `cp .env.example api/.env`, `docker compose up -d postgres mongo`, `npm run seed`, `npm run migrate:logs`, `npm run dev`, samt i Docker-läget `docker compose up --build -d`, `docker compose exec api node src/db/seed.js` och `docker compose exec api node src/db/migrate-logs.js`.
- **Stopp som upptäcktes och rättades:**
  1. `docker compose up -d postgres mongo` stoppades med `required variable JWT_SECRET is missing a value: Kopiera .env.example till .env först` eftersom README fick rotens `.env` att låta valfri och enbart visade PowerShell (`Copy-Item`). Rättat under `## Krav` med tydligt krav på både `.env` och `api/.env` samt kommandon för både bash och PowerShell.
  2. `docker compose exec api npm run seed` stoppades med `exec: "npm": executable file not found in $PATH` eftersom `npm` tas bort i `api/Dockerfile`. Det var även otydligt att lokal körning och hel Docker-körning är två alternativ och att `compose.yaml` seedar automatiskt (`SEED_ON_START: "1"`). Rättat under `## Lokal utveckling` med `Alternativ A`/`Alternativ B`, beskrivning av automatisk seed och rätt `node`-kommandon för manuell omseedning.
- **Omtest efter rättning:** Samtliga rättade kommandon gick igenom utan fel och klienten öppnades på `http://localhost:3001`.

## Kommandon

| Kommando | Vad det gör |
|---|---|
| `npm run dev` | Startar API och Vue-klient lokalt |
| `npm run dev:api` | Startar API:et med automatisk omstart |
| `npm run dev:client` | Startar Vue-klienten |
| `npm run seed` | Återskapar testdata i Postgres |
| `npm run migrate:logs` | Migrerar turdokument och mätpunkter till MongoDB och verifierar antal |
| `npm run lint` | Lintar Vue-klienten |
| `npm run format:check` | Kontrollerar formatering i Vue-klienten |
| `npm run format` | Formaterar Vue-klientens källkod |
| `npm run test --workspace=client` | Kör klienttesterna |
| `npm run test:api` | Kör API-konfigurations- och integrationstester |
| `npm test` | Kör både klient- och API-tester; API-testerna kräver databaser |
| `npm run codegen` | Genererar GraphQL-typer och dokument för klienten |
| `npm run typecheck` | Typkontrollerar shared, API och klient; klientsteget kör codegen före vue-tsc |
| `npm run build` | Bygger Vue-klienterna |

Roten har inget `npm start`-kommando. API:et har ett eget
startkommando som används i dess workspace/container.

Det äldre `mongo:smoke`-skriptet från M3 skriver dokument med
`logs` och `t`. M5 använder `points` och `recorded_at`.
Använd därför `migrate:logs` för M5-datan. Om smoke-skriptet har
körts behöver migreringen köras igen innan M5-testerna.

## Datamodell och GraphQL

Guider, användare, foton och den befintliga turinformationen
finns i Postgres. Migreringen skapar ett Mongo-dokument per tur
med inbäddade `points` och förberäknad statistik.

`Tour.logs` läser punkterna från MongoDB via DataLoader.
Övriga berörda relationer batchas mot Postgres.

Loaders skapas per GraphQL-anrop. Antalet databasfrågor visas
i svarets `extensions.databasfragor`.

Postgres-tabellen `tour_logs` finns kvar för befintliga
REST-flöden och verifiering.

Se [databasbeslutet](docs/decisions/databas.md).

## Tester, pipeline och leveransväg (PR → main → pipeline → deploy)

Alla ändringar går vägen **kortlivad branch → Pull Request → `main` → CI/CD-pipeline → deploy**:

1. **Pull request:** På varje PR mot `main` kör `.github/workflows/ci.yml` **sex obligatoriska kontroller**:
   - **Kvalitet:** lint, formatering, klienttester, API-konfigurationstester och typkontroll.
   - **Bygg:** bygger Vue-klienten och sparar `client/dist`.
   - **Integration:** seedar och migrerar mot Postgres 16 och MongoDB 8.2 och kör API-integrationstester.
   - **Säkerhet:** `npm audit`, Trivy (repo + API-image), verifiering av icke-root-användare (`uid 1000`) och OWASP ZAP baseline mot nginx-klienten.
   - **Prestanda:** bygger appen i Compose och kör Lighthouse-budgetkontroll (3 körningar × 3 sidor).
   - **Image:** verifierar att API- och klient-Dockerfiles bygger (publicerar *inte* på PR).
   - Utöver de obligatoriska kontrollerna körs `.github/workflows/ai-review.yml` på icke-fork-PR:er som en **frivillig, icke-blockerande** förslagskommentar.
2. **Granskning och merge till `main`:** Rulesetet för `main` kräver att samtliga sex obligatoriska kontroller är gröna, att branchen är uppdaterad mot `main` samt minst ett godkännande från en annan teammedlem.
3. **Publicering och deploy på `main`:** Efter merge startar en ny CI-körning på `main` med alla åtta jobb:
   - **Image** publicerar `ghcr.io/thebeatkicks/devvuers-api` och `ghcr.io/thebeatkicks/devvuers-client` till GHCR med commitens SHA-tagg och `latest`.
   - **Deploy → Azure staging** (väntar på `Image` och `Integration`) loggar in i Azure med OIDC via GitHub-miljön `azure-staging`, uppdaterar `api`- och `client`-containrarna i Azure Container Apps, väntar på att `/api/health` svarar med rätt commit-SHA och kör ett GraphQL-röktest.
   - **Deploy → Azure Functions** (väntar på `Kvalitet`) loggar in med OIDC, publicerar `functions/` till Azure Functions (`AZURE_FUNCTION_APP`) och röktestar `/api/process-image`.

Deployjobben är inte status checks på pull requests utan körs först efter merge till `main`.

Se [pipelinebeskrivningen](docs/pipeline.md), [teststrategin](docs/testing.md), [säkerhetsdokumentationen](docs/security.md), [prestandadokumentationen](docs/performance.md) och [AI i pipelinen](docs/ai-in-pipeline.md).

## Konfiguration och hemligheter

Inga riktiga hemligheter, nycklar eller lösenord får committas till repot eller klistras in i dokumentationen. `.env.example` i repots rot listar miljövariablerna med enbart lokala standardvärden. `api/src/config.js` kräver `JWT_SECRET` vid start och vägrar starta om den saknas. Klientens nginx använder `API_UPSTREAM` från miljön: `api:4000` i Compose och `localhost:4000` i Azure.

### Var hemligheterna bor

| Plats | Hemligheter / konfiguration | Användning |
|---|---|---|
| **Lokalt (utvecklarens dator)** | Gitignorerade `.env`, `api/.env` och (vid lokal funktionskörning) `functions/local.settings.json` | Lokal start, tester och eventuella lokala CMS-skript (`npm run cms:setup` / `cms:migrate`). |
| **Azure Container Apps (`utpost-staging` secrets)** | `jwt-secret-v2`, `db-password`, `database-url`, `mongo-url`, `seed-editor-password`, `seed-member-password`, `image-function-key`, `contentful-delivery-token`, `contentful-preview-token`, `cms-webhook-secret` | Injiceras som `secretRef` i containrarna. Sätts via `infra/azure/skapa-staging.sh`, `skapa-funktion.sh` och `cms-till-staging.sh`. |
| **Azure Functions (Function App)** | Funktionsnyckeln (`functionKeys.default`, skickas i headern `x-functions-key`) | Skyddar `/api/process-image` (`authLevel: 'function'`). Hanteras av Azure Functions. |
| **Contentful** | Delivery-token, Preview-token, personlig Management-token samt webhook-hemlighet (`X-Utpost-Webhook-Secret` som Secret header) | Redaktionellt innehåll och cache-tömning via webhook. Management-token används bara lokalt och skickas aldrig till molnet. |
| **GitHub Environment `azure-staging`** | Sju icke-hemliga variabler (`AZURE_CLIENT_ID`, `AZURE_TENANT_ID`, `AZURE_SUBSCRIPTION_ID`, `AZURE_RG`, `AZURE_APP`, `AZURE_URL`, `AZURE_FUNCTION_APP`) | OIDC-inloggning (`id-token: write`) och deploymål. Inga långlivade Azure-nycklar lagras i GitHub. |
| **GitHub Repository Secrets** | `ANTHROPIC_API_KEY` (samt automatisk `GITHUB_TOKEN` per körning för GHCR) | Används endast av den frivilliga PR-workflowen `.github/workflows/ai-review.yml` (ej för forkar). |

### Hur en behörig utvecklare får tillgång

- **Lokal start utan molnnycklar:** Kopiera `.env.example` till `.env` och `api/.env`. Inga produktions- eller staginghemligheter krävs för att köra appen lokalt.
- **Azure (staging, Container App-secrets och Azure Functions):** Prenumerationsägaren (Owner för resursgruppen `utpost-henrik-martini-rg`, se [serverlessbeslutet](docs/decisions/serverless.md)) tilldelar utvecklaren rollen `Contributor` i Azure IAM/RBAC. Behöriga teammedlemmar kan därefter hämta staginghemligheter (inklusive demolösenorden `seed-editor-password` och `seed-member-password`) i Azure Portal under **utpost-staging → Hemligheter** eller via Azure CLI (`az login` följt av `az containerapp secret show` / `az functionapp keys list`) utan att värden skickas i chatt eller filer.
- **Contentful:** Space-administratören bjuder in utvecklaren till projektets Contentful-space. Därifrån hämtar utvecklaren Space ID samt Delivery-/Preview-token (och skapar vid behov en egen personlig Management-token) till sin lokala, gitignorerade `.env`.
- **GitHub (miljövariabler och secrets):** Repo-ägaren ger utvecklaren nödvändig repo-behörighet. Befintliga GitHub Secrets går aldrig att läsa tillbaka utan kan endast skrivas över/roteras av behörig administratör.
- **Vid misstänkt läcka:** Rotera hemligheten i respektive plattform (Azure/Contentful/Anthropic) omedelbart — historiska commits skrivs inte om.

*(M6/KI-13-notering: historiken för `api/src/config.js` visar att en tidigare hårdkodad JWT-nyckel fanns från `da7a125` (17 september 2026) och togs bort i `2f223b6` (8 oktober 2026). Efter deploy av KI-13 ligger den roterade stagingnyckeln i Azure Container Apps secret `jwt-secret-v2`, och stagingkontonas separata lösenord ligger i `seed-editor-password` och `seed-member-password`.)*

## I molnet (M6)

Behöriga teammedlemmar hämtar respektive demolösenord i Azure Portal under **utpost-staging → Hemligheter**. Kontakta appens administratör om åtkomst saknas. Lokal seedning och CI behöver inga Azure-värden. Se [rotation och omtest](docs/security.md#demokonton-i-staging).

**Staging:** [öppna Utpost](https://utpost-staging.livelystone-51f31c82.swedencentral.azurecontainerapps.io/). Azure Container App `utpost-staging` körs i `swedencentral`, resursgruppen `utpost-henrik-martini-rg`, med fyra containrar: nginx-klient, API, Postgres och MongoDB. Endast nginx har publik HTTPS-ingress. Staging skalar till noll och databaserna har ingen beständig volym; en tom databas seedas vid start.

**Boot-bevis från Azure-loggen:**

```text
boot: väntar på Postgres (1/30): connect ECONNREFUSED 127.0.0.1:5432
boot: väntar på Postgres (2/30): connect ECONNREFUSED 127.0.0.1:5432
boot: väntar på Postgres (3/30): connect ECONNREFUSED 127.0.0.1:5432
boot: tom databas – seedar
Seed klar: 12 användare, 40 guider, 200 turer, 5920 loggpunkter.
Förberedda dokument: 200, mätpunkter: 5920
Postgres: 200 turer
Postgres: 5920 mätpunkter
```

**Deploy-bevis:** PR [#97](https://github.com/Thebeatkicks/DevVuers/pull/97) hade Deploy överhoppat och de fyra vanliga kontrollerna gröna. Efter merge var [main-körning 41630187005](https://github.com/Thebeatkicks/DevVuers/actions/runs/41630187005) grön med alla fem jobb; Deploy tog 1 min 23 s och hela körningen 2 min 30 s.

Den publika `/api/health` svarade med HTTP 200:

```json
{"ok":true,"sha":"8ca7b318496bd1a28b4d3dad53c2178cc3e5c412","postgres":{"ok":true},"mongoDb":{"ok":true}}
```

Azure rapporterade dessa revisioner:

| Revision | Tillstånd | Betydelse |
|---|---|---|
| `utpost-staging--k024z1j` | Healthy, Stopped | Tidigare version före M6-deploy |
| `utpost-staging--sha-8ca7b31-api` | Healthy, Stopped | Mellanrevision efter API-uppdatering |
| `utpost-staging--sha-8ca7b31` | Healthy, aktiv, 1 replica | Slutrevision med API och klient |

Första health-försöket efter deployen gav tillfälligt 502; efter väntan svarade health med 200 och rätt SHA. Pipeline-jobbet verifierade SHA och GraphQL-data. Den första uppmätta health-svarstiden tidigare i arbetet var 0,066 sekunder efter att appen redan var startad, så den är inte ett kallstartsmått. Den kontrollerade kallstartstiden ska mätas från noll replicas och dokumenteras i [hostingbeslutet](docs/decisions/hosting.md).

## Mätningar M4

Storlekarna kommer från kolumnen Disk usage i `docker image ls`.

| Image | Före | Efter | Kommentar |
|---|---:|---:|---|
| Client | 567 MB | 73,8 MB | Node och byggberoenden ersatta av nginx och byggd dist |
| API | 287 MB | 287 MB | En stage; oförändrad i denna mätning |
| `nginx:1.27-alpine` | – | 74,5 MB | Referens för basimagen |

`docker history utpost-client` visade tillägg på cirka 168 kB
för `dist/` och 20,5 kB för `nginx.conf`. Den slutliga
klientimagen innehåller inga lager med Node eller node_modules.

## Mätning före/efter (M5)

### DataLoader

Följande fråga används för den dokumenterade mätningen med 50 turer:

```graphql
query TurerM5 {
  tours {
    id
    title
    distanceM
    user { displayName }
    guide { title }
    photos { id }
  }
}
```

| Mätning | Före | Efter |
|---|---:|---:|
| Antal databasfrågor | 139 | 4 |

Före-värdet kommer från API-loggen. Efter-värdet visas i
`extensions.databasfragor`.

### Migrering till MongoDB

Migreringen följer M3-modellen med inbäddade `points`.

Skriptet räknar sparade dokument och faktiska mätpunkter i
MongoDB och jämför med Postgres. Avvikande antal ger felkod.

Första körningen:

```text
MongoDB: 199 nya, 1 ändrade dokument
Turer: Postgres 200, MongoDB 200
Mätpunkter: Postgres 5941, MongoDB 5941
Verifiering OK: antal turer och mätpunkter stämmer
```

Andra körningen:

```text
MongoDB: 0 nya, 200 ändrade dokument
Turer: Postgres 200, MongoDB 200
Mätpunkter: Postgres 5941, MongoDB 5941
Verifiering OK: antal turer och mätpunkter stämmer
```

Omkörningen skapade inga nya dokument eller extra mätpunkter.
Antalen gäller denna datamängd; seedningen genererar slumpmässig
testdata och kan ge andra antal mätpunkter nästa gång.

### GraphQL läser mätpunkter från MongoDB

```graphql
query KontrolleraMongoBatch {
  tours(limit: 3) {
    id
    title
    logs {
      recordedAt
    }
  }
}
```

Frågan returnerade turerna 19, 40 och 169 med 32, 20 respektive
32 mätpunkter, utan GraphQL-fel.

`extensions.databasfragor` var 2:
en Postgres-fråga för turlistan och en batchad Mongo-fråga
för samtliga tre turers punkter.

### Integrationstester

API:et har 6 integrationstester och 4 konfigurationstester.
Samtliga passerade i följande körning på main:

[Grön M5-körning](https://github.com/Thebeatkicks/DevVuers/actions/runs/39934692464)

Integrationstesterna täcker turlistan och N+1, saknad guide,
ogiltigt GraphQL-fält, mutation med och utan inloggning
samt läsning av mätpunkter från MongoDB.

### Bevis: N+1-regressionstest

Vi har gjort testet och det fungerar. 

- Fråga: `Turer` i `api/src/graphql/server.test.js`.
- Med loader: 2.
- Utan loader för `Tour.user`: 51 databasfrågor (1 + 50 enskilda användarfrågor). Testet fallerar med felraden:
  ```text
  AssertionError: expected 51 to be <= 2
  ```
- Efter återställning: ger grönt test resultat.


### Bevis: schemaändring stoppar typkontrollen
Vi tog tillfälligt bort `distanceM` ur `type Tour` i `api/src/graphql/schema.js`
och körde `npm run typecheck -w client`. Codegen validerar frågorna mot schemat
och stoppar innan `vue-tsc` körs.

- Borttaget schemafält: `distanceM` på `type Tour`.
- Berörd vy/fråga: `Tours`-frågan i `client/src/views/ToursView.vue`.
- Faktisk felrad:

```text
> graphql-codegen && vue-tsc --noEmit

✔ Parse Configuration
⚠ Generate outputs
  ❯ Generate to ./src/gql/
    ✔ Load GraphQL schemas
    ✔ Load GraphQL documents
    ✖ GraphQL Document Validation failed with 1 errors;
      Error 0: Cannot query field "distanceM" on type "Tour".
        at client/src/views/ToursView.vue:6:7
  ✖ One or more errors occurred, no files were generated.
```


- Efter återställning (`git checkout api/src/graphql/schema.js`) är typkontrollen grön:

```text
> utpost@1.4.2 typecheck
> npm run typecheck --workspace=shared && npm run typecheck --workspace=api && npm run typecheck --workspace=client

> @utpost/client@0.1.0 typecheck
> graphql-codegen && vue-tsc --noEmit

✔ Parse Configuration
✔ Generate outputs
```



PR #81 innehåller ett separat bevis där `distanceM` togs bort
ur klientfrågan medan vyn fortfarande använde fältet.
Det försöket ersätter inte försöket med ett borttaget schemafält.

## Working agreement

- Vi använder Discord för kommunikation.
- Vi har avstämningar enligt teamets överenskomna schema.
- Veckans uppgifter läggs i GitHub Projects och fördelas i teamet.
- Vi säger till när vi fastnar.
- Ändringar görs på kortlivade brancher med beskrivande namn.
- Arbetet lämnas som PR och granskas av en annan teammedlem.
- Alla sex obligatoriska CI-jobb ska vara gröna före merge.

## Skuldinventering

Se [docs/debt.md](docs/debt.md).
