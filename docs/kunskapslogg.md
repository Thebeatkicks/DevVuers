# Kunskapslogg – Henrik Martini

## Sammanfattningstabell

**Arbetsutkast, kompletterat 2026-12-08.** Egna reflektioner återstår. Veckorna nedan följer kursplaneringen, inte nödvändigtvis när koden skrevs eller mergades. Senare underlag anges som kompletteringar. Detta dokument påstår inte att posterna skrevs under respektive kursvecka.

| Kursmål | Post i vecka | Var det syns i mitt arbete | Siktar på VG |
|---|---|---|---|
| Cloud 1 – hostinglösningar | 44 | [PR #95](https://github.com/Thebeatkicks/DevVuers/pull/95), [PR #98](https://github.com/Thebeatkicks/DevVuers/pull/98); hostingbeslut | – |
| Cloud 2 – Serverless Framework | 45 | [labb-PR #1](https://github.com/Thebeatkicks/utpost-fn-Ella-Yasmine-Henrik-Sheyma/pull/1), [labb-PR #2](https://github.com/Thebeatkicks/utpost-fn-Ella-Yasmine-Henrik-Sheyma/pull/2); serverlessbeslut (team) | – |
| Cloud 3 – CI/CD | 39, komplettering 42 | [PR #24](https://github.com/Thebeatkicks/DevVuers/pull/24), [PR #66](https://github.com/Thebeatkicks/DevVuers/pull/66) | – |
| Cloud 4 – Docker | 41 | [PR #61](https://github.com/Thebeatkicks/DevVuers/pull/61) (genomfört v.42) | – |
| Cloud 5 – kvalitetssäkring | 40, komplettering 46 | [PR #40](https://github.com/Thebeatkicks/DevVuers/pull/40), [PR #41](https://github.com/Thebeatkicks/DevVuers/pull/41), [PR #123](https://github.com/Thebeatkicks/DevVuers/pull/123) | – |
| Cloud 6 – teststrategi | 40, fördjupning 43 | [PR #43](https://github.com/Thebeatkicks/DevVuers/pull/43), [PR #45](https://github.com/Thebeatkicks/DevVuers/pull/45), [PR #82](https://github.com/Thebeatkicks/DevVuers/pull/82), [PR #84](https://github.com/Thebeatkicks/DevVuers/pull/84) | – |
| Fullstack 1 – NoSQL | 41 | [PR #48](https://github.com/Thebeatkicks/DevVuers/pull/48), [PR #79](https://github.com/Thebeatkicks/DevVuers/pull/79) (senare fördjupning) | – |
| Fullstack 2 – GraphQL | 42 | [PR #66](https://github.com/Thebeatkicks/DevVuers/pull/66), [PR #68](https://github.com/Thebeatkicks/DevVuers/pull/68) (senare komplettering) | – |
| Fullstack 3 – TypeScript | 40 | [PR #40](https://github.com/Thebeatkicks/DevVuers/pull/40) | – |
| Fullstack 4 – ramverket | 38 | [PR #23](https://github.com/Thebeatkicks/DevVuers/pull/23) (v.39); [PR #9](https://github.com/Thebeatkicks/DevVuers/pull/9), [PR #10](https://github.com/Thebeatkicks/DevVuers/pull/10), [PR #11](https://github.com/Thebeatkicks/DevVuers/pull/11) visar arbetssätt | – |
| Fullstack 5 – routing och state | 39 | [PR #23](https://github.com/Thebeatkicks/DevVuers/pull/23), [PR #24](https://github.com/Thebeatkicks/DevVuers/pull/24); delad auth-store är senare teamarbete | – |
| Fullstack 6 – rendering och prestanda | 48a | [PR #129](https://github.com/Thebeatkicks/DevVuers/pull/129), [PR #136](https://github.com/Thebeatkicks/DevVuers/pull/136) (team); [PR #147](https://github.com/Thebeatkicks/DevVuers/pull/147) (egen pipelinebeskrivning). Egen prestandainsats återstår att precisera | – |
| Fullstack 7 – struktur och skalbarhet | 48b | [PR #23](https://github.com/Thebeatkicks/DevVuers/pull/23), [PR #40](https://github.com/Thebeatkicks/DevVuers/pull/40), [PR #126](https://github.com/Thebeatkicks/DevVuers/pull/126); senare router (team) | – |
| Fullstack 8 – OWASP | 46 | [PR #122](https://github.com/Thebeatkicks/DevVuers/pull/122), [PR #123](https://github.com/Thebeatkicks/DevVuers/pull/123) (genomfört v.47) | – |
| Fullstack 9 – headless CMS | 47 | [PR #126](https://github.com/Thebeatkicks/DevVuers/pull/126), [PR #127](https://github.com/Thebeatkicks/DevVuers/pull/127) | – |
| Fullstack 19 – motivera API, databas och säkerhet | 49 | [PR #68](https://github.com/Thebeatkicks/DevVuers/pull/68), [PR #79](https://github.com/Thebeatkicks/DevVuers/pull/79), [PR #122](https://github.com/Thebeatkicks/DevVuers/pull/122); beslutsdokument. Egen medverkan i databasbeslutet behöver beskrivas | Ej valt – fyll i Ja/Nej |

## Så använder jag utkastet

Behåll rubrikerna och länkarna. Byt de tre stödpunkterna i varje post mot egna meningar: 3–5 rader per kursmål. Skriv vad du själv gjorde, vad du förstod av det och ett konkret exempel. Fyll i en verklig fråga under ”Kvar att förstå”. För v.48 finns två poster eftersom instruktionen kräver en för varje mål.

”Eget underlag” betyder att PR:en skapades av Thebeatkicks eller att ett eget bidrag identifierats i historiken; det innebär inte att allt i PR:en skrevs ensam. ”Teamunderlag” ska inte beskrivas som egen implementation utan en konkret beskrivning av din medverkan.

Instruktionen anger egen fork och ingen merge till teamrepot. Nuvarande branch är `henrik-log` i teamrepot `Thebeatkicks/DevVuers`, som inte är en fork. Teamrepot ägs redan av ditt konto. Branchplaceringen uppfyller därför inte automatiskt kravet på egen fork: stäm av placeringen med läraren innan inlämning. Ingen PR för loggen ska skapas till teamets main.

Instruktionens deadlines var 15 november (Cloud 1–6) och 6 december 2026 (Fullstack 1–9 och 19). Båda har passerat; be läraren om upplägg för komplettering. Instruktionen säger att loggen inte skrivs i efterhand, så behåll det verkliga kompletteringsdatumet.

Filreferenserna pekar på en bestämd version av teamrepot, kontrollerad 2026-12-08. PR-länkarna visar historiken. Underlaget är stöd för egna reflektioner, inte en färdig inlämning.

## Vecka 38 – Ramverket och arbetssättet

**Kursmål:** Fullstack 4

### Vad jag förstått

> Tre stödpunkter att skriva om. Ersätt med egna reflektioner före inlämning.

- Vue delar upp gränssnittet i komponenter. Använd GuideCard och GuidesView som exempel: vad hör hemma i kortet och vad ansvarar hela sidan för?
- Reaktivitet gör att vyn uppdateras när dess data ändras. Beskriv med ett konkret exempel hur data från API:et blir innehåll i en Vue-vy, och vad en komponent får via props.
- Vite, komponentfiler och npm-skript bildar utvecklingsmiljön. Knyt arbetssättet till små brancher, PR-granskning och överenskommelser i teamet; arbetssättet ensamt visar inte kunskap om Vue.

### Var det syns i mitt arbete

Eget underlag: [PR #9](https://github.com/Thebeatkicks/DevVuers/pull/9), [PR #10](https://github.com/Thebeatkicks/DevVuers/pull/10) och [PR #11](https://github.com/Thebeatkicks/DevVuers/pull/11) visar dokumentation och PR-mall. Vue-koden finns i [PR #23](https://github.com/Thebeatkicks/DevVuers/pull/23) från v.39 och används som **senare komplettering** för ramverksmålet. Beskriv just din del av GuideCard/GuidesView.

### Kvar att förstå

[Fyll i din egen fråga. Förslag: Vilken del av Vues reaktivitet eller komponentansvar behöver jag kunna förklara bättre?]

### Siktar på VG

Nej för denna post.

## Vecka 39 – Routing, state och CI

**Kursmål:** Fullstack 5 · Cloud 3

### Vad jag förstått

> Tre stödpunkter att skriva om. Ersätt med egna reflektioner före inlämning.

- Fullstack 5: Vue Router kopplar en adress till en vy. Förklara listvy och detaljvy samt hur ett id i URL:en bestämmer vilken data som ska hämtas.
- Fullstack 5: ref lagrar reaktivt tillstånd och computed beräknar något utifrån det, exempelvis ett sökfilter. En Pinia-store delar tillstånd mellan vyer; skilj ditt tidiga lokala state från teamets senare auth-store.
- Cloud 3: CI kör automatiska kontroller på kodändringar. Använd ci.yml och npm-skripten för att förklara vad som körs, vad ett fel stoppar och skillnaden mellan att kontrollera kod och att driftsätta den.

### Var det syns i mitt arbete

Eget underlag: [PR #23](https://github.com/Thebeatkicks/DevVuers/pull/23) (Vue/router) och [PR #24](https://github.com/Thebeatkicks/DevVuers/pull/24) (CI och lokalt state i GuidesView). [PR #25](https://github.com/Thebeatkicks/DevVuers/pull/25) kopplar klienten till utvecklingsskriptet. Senare teamunderlag: [`client/src/stores/auth.ts`](https://github.com/Thebeatkicks/DevVuers/blob/16a121264e815650100906153a83aa35d7d64397/client/src/stores/auth.ts) och [`client/src/router/index.js`](https://github.com/Thebeatkicks/DevVuers/blob/16a121264e815650100906153a83aa35d7d64397/client/src/router/index.js). Tillskriv inte den senare Pinia-implementationen v.39.

### Kvar att förstå

[Fyll i din egen fråga. Förslag: När räcker state i en komponent och när behöver flera vyer dela en store?]

### Siktar på VG

Nej för denna post.

## Vecka 40 – TypeScript och kvalitetssäkring

**Kursmål:** Fullstack 3 · Cloud 5, 6

### Vad jag förstått

> Tre stödpunkter att skriva om. Ersätt med egna reflektioner före inlämning.

- Fullstack 3: typer beskriver vilken form data ska ha och gör fel synliga vid typkontrollen. Knyt Guide-typen till API-klienten och Vue-komponenten. TypeScript validerar inte automatiskt inkommande JSON när programmet körs.
- Cloud 5: lint, formatering, typkontroll och tester upptäcker olika fel. Som senare komplettering: npm audit granskar beroenden, Trivy även repo/image och ZAP den körande webbappen. En grön skanning betyder inte att alla säkerhetsproblem är borta.
- Cloud 6: en teststrategi prioriterar vad som behöver skyddas. Förklara skillnaden mellan tester av en liten funktion, en komponent och flera samverkande delar. Använd JWT-regressionstestet för att beskriva rött test före rättning och grönt efter.

### Var det syns i mitt arbete

Eget underlag: [PR #40](https://github.com/Thebeatkicks/DevVuers/pull/40) (TypeScript och shared-typer), [PR #41](https://github.com/Thebeatkicks/DevVuers/pull/41) (tester), [PR #43](https://github.com/Thebeatkicks/DevVuers/pull/43) och [PR #45](https://github.com/Thebeatkicks/DevVuers/pull/45) (JWT/teststrategi, färdigställda v.41). [`docs/testing.md`](https://github.com/Thebeatkicks/DevVuers/blob/16a121264e815650100906153a83aa35d7d64397/docs/testing.md). Senare komplettering till Cloud 5: [PR #123](https://github.com/Thebeatkicks/DevVuers/pull/123) och [PR #124](https://github.com/Thebeatkicks/DevVuers/pull/124) (avsiktligt sårbart beroende, stängd utan merge). [Verifierad lyckad main-körning](https://github.com/Thebeatkicks/DevVuers/actions/runs/44308967953).

### Kvar att förstå

[Fyll i din egen fråga. Förslag: Vilket viktigt fel kan fortfarande passera trots att våra nuvarande tester är gröna?]

### Siktar på VG

Nej för denna post.

## Vecka 41 – NoSQL och containrar

**Kursmål:** Fullstack 1 · Cloud 4

### Vad jag förstått

> Tre stödpunkter att skriva om. Ersätt med egna reflektioner före inlämning.

- Fullstack 1: i MongoDB kan en tur och dess mätpunkter lagras i ett dokument. Inbäddning passar när punkterna läses tillsammans; användare och guider kan refereras med id eftersom de har egna livscykler.
- Fullstack 1: dokumentmodellen behöver fortfarande struktur, index och kontroller. Migreringen räknar både turer och mätpunkter i PostgreSQL och MongoDB för att upptäcka tappad data. Två databaser innebär också mer drift och ansvar för referenser.
- Cloud 4: en Dockerfile beskriver hur en image byggs, och en container är en körande instans. Compose kopplar ihop tjänster, nätverk och konfiguration. Förklara varför databasens lagring måste hanteras separat från en container som kan ersättas.

### Var det syns i mitt arbete

Eget underlag: [PR #48](https://github.com/Thebeatkicks/DevVuers/pull/48) (Mongo-anslutning och smoketest). [PR #61](https://github.com/Thebeatkicks/DevVuers/pull/61) (Docker, genomfört v.42) och [PR #79](https://github.com/Thebeatkicks/DevVuers/pull/79) (migrering med verifiering, v.43) är senare kompletteringar. [`api/src/db/migrate-logs.js`](https://github.com/Thebeatkicks/DevVuers/blob/16a121264e815650100906153a83aa35d7d64397/api/src/db/migrate-logs.js). Teamets modellbeslut: [`docs/decisions/databas.md`](https://github.com/Thebeatkicks/DevVuers/blob/16a121264e815650100906153a83aa35d7d64397/docs/decisions/databas.md); dokumentet bevisar inte ensamt din medverkan i själva beslutet.

### Kvar att förstå

[Fyll i din egen fråga. Förslag: Vad händer om en refererad användare tas bort i PostgreSQL men dess turdokument finns kvar i MongoDB?]

### Siktar på VG

Nej för denna post.

## Vecka 42 – GraphQL

**Kursmål:** Fullstack 2 · Cloud 3 (komplettering)

### Vad jag förstått

> Tre stödpunkter att skriva om. Ersätt med egna reflektioner före inlämning.

- Fullstack 2: ett schema anger vilka typer och fält API:et erbjuder. En query väljer fält, en resolver hämtar deras värden och en mutation ändrar data. Visa en verklig fråga från turvyn.
- Fullstack 2: fältval kan minska mängden data till klienten men tar inte automatiskt bort N+1-frågor i databasen. Skilj antal HTTP-anrop, svarsstorlek och databasfrågor när du förklarar jämförelsen med REST.
- Cloud 3: Image-jobbet bygger/publicerar containerimages som kan användas vid deploy. Förklara hur klientens byggsteg och nginx hör ihop, och varför en publicerad image inte i sig betyder att appen är driftsatt.

### Var det syns i mitt arbete

Eget underlag: [PR #66](https://github.com/Thebeatkicks/DevVuers/pull/66) (klientimage, nginx och Image-jobbet), [PR #68](https://github.com/Thebeatkicks/DevVuers/pull/68) (GraphQL-anrop i TourDetail, färdigställd v.43). Teamets schema: [`api/src/graphql/schema.js`](https://github.com/Thebeatkicks/DevVuers/blob/16a121264e815650100906153a83aa35d7d64397/api/src/graphql/schema.js). Beslut med Henrik bland deltagarna: [`docs/decisions/api-stil.md`](https://github.com/Thebeatkicks/DevVuers/blob/16a121264e815650100906153a83aa35d7d64397/docs/decisions/api-stil.md). Dokumentet innehåller både förslagsrubrik och beslut samt kvarvarande malltext; återge den faktiska jämförelsen, inte mallresterna.

### Kvar att förstå

[Fyll i din egen fråga. Förslag: Varför kan en liten GraphQL-respons ändå kräva många frågor till databasen?]

### Siktar på VG

Nej för denna post.

## Vecka 43 – GraphQL i klienten och integrationstester

**Kursmål:** Fri post – fördjupning Cloud 6

### Vad jag förstått

> Tre stödpunkter att skriva om. Ersätt med egna reflektioner före inlämning.

- En komponent kan fungera med mockad data samtidigt som det verkliga API:et eller databaskopplingen är trasig. Integrationstester kontrollerar att flera riktiga delar fungerar tillsammans.
- Testdatabaser i CI ger ett kontrollerat utgångsläge. Beskriv hur testet förbereder data och vilket faktiskt fel det upptäcker; undvik att beskriva ett API-test som ett fullständigt webbläsartest.
- Ett obligatoriskt Integration-jobb kan hindra merge när testerna är röda. Den avsiktligt felande test-PR:en visar att skyddet fungerar; det är inte bara en grön körning som är värdefull.

### Var det syns i mitt arbete

Eget underlag: [PR #82](https://github.com/Thebeatkicks/DevVuers/pull/82) (GraphQL-integrationstester och CI), [PR #84](https://github.com/Thebeatkicks/DevVuers/pull/84) (dokumentation), [PR #83](https://github.com/Thebeatkicks/DevVuers/pull/83) (avsiktligt röd test-PR, ingen merge). [`api/src/graphql/server.test.js`](https://github.com/Thebeatkicks/DevVuers/blob/16a121264e815650100906153a83aa35d7d64397/api/src/graphql/server.test.js) och [`docs/testing.md`](https://github.com/Thebeatkicks/DevVuers/blob/16a121264e815650100906153a83aa35d7d64397/docs/testing.md). [Verifierad lyckad main-körning från M5](https://github.com/Thebeatkicks/DevVuers/actions/runs/39934692464).

### Kvar att förstå

[Fyll i din egen fråga. Förslag: Vilka användarflöden behöver ett webbläsartest utöver API-integrationstesterna?]

### Siktar på VG

Nej för denna post.

## Vecka 44 – Hosting och moln

**Kursmål:** Cloud 1

### Vad jag förstått

> Tre stödpunkter att skriva om. Ersätt med egna reflektioner före inlämning.

- IaaS innebär att hyra exempelvis virtuella maskiner och själv sköta mer av operativsystemet. PaaS sköter mer av körmiljön, SaaS är en färdig tjänst och serverless låter leverantören hantera körning/skalning. Begreppen kan överlappa, som i serverless containrar.
- Teamets jämförelse ställer Azure Container Apps mot Google Cloud Run och AWS ECS på Fargate: alla kan köra containrar utan att vi patchar värdarnas operativsystem, men nätverk, identitet, skalning och deploykonfiguration skiljer sig.
- OCI-images gör appkoden lättare att flytta, men Azure-skript, identitet och deploy behöver ersättas. Staging med tillfälliga databaser är inte en produktionslösning; ett byte kostar också migreringsarbete, testning och eventuell driftstörning.

### Var det syns i mitt arbete

Eget underlag: [PR #95](https://github.com/Thebeatkicks/DevVuers/pull/95), [PR #97](https://github.com/Thebeatkicks/DevVuers/pull/97) och [PR #98](https://github.com/Thebeatkicks/DevVuers/pull/98). Hostingdelen färdigställdes delvis v.45. [`docs/decisions/hosting.md`](https://github.com/Thebeatkicks/DevVuers/blob/16a121264e815650100906153a83aa35d7d64397/docs/decisions/hosting.md) innehåller ”Vad vi faktiskt hyr” och ”Alternativ vi jämförde”. [Verifierad lyckad Deploy-körning på main](https://github.com/Thebeatkicks/DevVuers/actions/runs/41630187005). Inga aktuella prisbelopp antas här.

### Kvar att förstå

[Fyll i din egen fråga. Förslag: Vilka ändringar behövs för beständig data och återställning om staging blir produktion?]

### Siktar på VG

Nej för denna post.

## Vecka 45 – Serverless

**Kursmål:** Cloud 2

### Vad jag förstått

> Tre stödpunkter att skriva om. Ersätt med egna reflektioner före inlämning.

- Serverless Framework är ett deployverktyg, inte ett annat ord för Azure Functions. I serverless.yml beskriver service projektet, provider molninställningarna, functions funktionerna och events deras triggers. serverless deploy bygger upp eller uppdaterar tjänstens resurser.
- En förklaring till verktygets genomslag är att funktioner, händelser och resurser kunde samlas i konfiguration i stället för många manuella steg. Aktuell v4-dokumentation avser AWS; i Utpost valde teamet Azure Functions Core Tools och Azure CLI. AWS SAM är ett annat alternativ.
- Bildbearbetning i en separat funktion kan frigöra API:ets tråd för andra anrop, även om en uppladdning får mer nätverksväntan eller kallstart. Skilj därför uppladdningstid från hur responsivt resten av API:et är.

### Var det syns i mitt arbete

Eget underlag i serverless-labbrepot: [labb-PR #1](https://github.com/Thebeatkicks/utpost-fn-Ella-Yasmine-Henrik-Sheyma/pull/1) (lokal mätning före/efter) och [labb-PR #2](https://github.com/Thebeatkicks/utpost-fn-Ella-Yasmine-Henrik-Sheyma/pull/2) (CI/deploy). Teamets huvudrepounderlag: [`docs/decisions/serverless.md`](https://github.com/Thebeatkicks/DevVuers/blob/16a121264e815650100906153a83aa35d7d64397/docs/decisions/serverless.md) och [`functions/src/process-image.js`](https://github.com/Thebeatkicks/DevVuers/blob/16a121264e815650100906153a83aa35d7d64397/functions/src/process-image.js). Beslutet är daterat 10 november, alltså v.46, och anger Henrik bland författarna; skriv vad du själv deltog i. Extern faktakontroll 2026-12-08: [Serverless Framework](https://www.serverless.com/framework/docs) och [deploykommandot](https://www.serverless.com/framework/docs/providers/aws/guide/deploying).

### Kvar att förstå

[Fyll i din egen fråga. Förslag: Vilken del av funktionskoden kan flyttas oförändrad och vilken del är Azure-specifik?]

### Siktar på VG

Nej för denna post.

## Vecka 46 – OWASP

**Kursmål:** Fullstack 8

### Vad jag förstått

> Tre stödpunkter att skriva om. Ersätt med egna reflektioner före inlämning.

- OWASP Top 10 är ett underlag för att förstå viktiga riskkategorier, framtaget med sårbarhetsdata och bidrag från communityn. Utposts genomgång använder 2025 års lista; numreringen skiljer sig från äldre utgåvor.
- A01 (bristande åtkomstkontroll): API:et måste kontrollera användare och behörighet vid varje skyddad operation; en routerguard räcker inte. A02 (felkonfiguration): öppet CORS och saknade säkerhetsheaders kräver separat konfiguration. CORS är inte en ersättning för autentisering.
- A03 (risker i leveranskedjan): sårbara beroenden hanteras med granskning, uppdatering och skanning. Använd din PR med npm audit, Trivy och ZAP och förklara vad varje verktyg hittar samt vad det inte bevisar.

### Var det syns i mitt arbete

Eget underlag: [PR #122](https://github.com/Thebeatkicks/DevVuers/pull/122) (röda tester och fix för guides/CORS), [PR #123](https://github.com/Thebeatkicks/DevVuers/pull/123) (skannrar och headers), [PR #125](https://github.com/Thebeatkicks/DevVuers/pull/125) (slutbevis). Arbetet genomfördes v.47 och kompletterar kursvecka 46. [`docs/security.md`](https://github.com/Thebeatkicks/DevVuers/blob/16a121264e815650100906153a83aa35d7d64397/docs/security.md). [Rött före guidefixen](https://github.com/Thebeatkicks/DevVuers/actions/runs/44155199593/job/134293947355), [lyckad main efter säkerhetsarbetet](https://github.com/Thebeatkicks/DevVuers/actions/runs/44308967953). Sakstöd: [OWASP Top 10:2025](https://top10.owasp.org/2025/0x00_2025-Introduction/).

### Kvar att förstå

[Fyll i din egen fråga. Förslag: Vilken risk finns kvar trots skannrarna, och hur skulle vi upptäcka eller begränsa den?]

### Siktar på VG

Nej för denna post.

## Vecka 47 – Headless CMS

**Kursmål:** Fullstack 9

### Vad jag förstått

> Tre stödpunkter att skriva om. Ersätt med egna reflektioner före inlämning.

- Ett headless CMS ger redaktörer innehållsmodell, redigeringsgränssnitt och publiceringsflöde men låter en separat klient presentera innehållet. En egen databastabell ger inte automatiskt detta, medan ett traditionellt CMS ofta även ansvarar för presentationen.
- I Utpost ligger Contentful bakom API:ets GraphQL-lager. Guider och notiser har en innehållsmodell, och rich text är strukturerade data som klienten renderar. Beskriv vilka fält din integration använder och hur en guide når vyn.
- Publicerat innehåll och förhandsgranskning använder olika åtkomst till CMS:et. Cache sparar externa anrop, och en webhook med kontrollerad hemlighet tömmer cachen när innehåll ändras. Förklara varför utkast och preview-token inte ska exponeras för vanliga besökare.

### Var det syns i mitt arbete

Eget underlag: [PR #126](https://github.com/Thebeatkicks/DevVuers/pull/126) (CMS-grund) och [PR #127](https://github.com/Thebeatkicks/DevVuers/pull/127) (webhook och tester). [`api/src/cms/contentful.js`](https://github.com/Thebeatkicks/DevVuers/blob/16a121264e815650100906153a83aa35d7d64397/api/src/cms/contentful.js), [`api/src/routes/cms.js`](https://github.com/Thebeatkicks/DevVuers/blob/16a121264e815650100906153a83aa35d7d64397/api/src/routes/cms.js) och [`scripts/cms-setup.mjs`](https://github.com/Thebeatkicks/DevVuers/blob/16a121264e815650100906153a83aa35d7d64397/scripts/cms-setup.mjs) (innehållsmodell). Teamets senare beslut: [`docs/decisions/cms.md`](https://github.com/Thebeatkicks/DevVuers/blob/16a121264e815650100906153a83aa35d7d64397/docs/decisions/cms.md). PR:erna överlappar; räkna inte dem som två helt separata implementationer.

### Kvar att förstå

[Fyll i din egen fråga. Förslag: Hur märks det för användaren om CMS:et ligger nere eller webhooken inte kommer fram?]

### Siktar på VG

Nej för denna post.

## Vecka 48a – Rendering och prestanda

**Kursmål:** Fullstack 6

### Vad jag förstått

> Tre stödpunkter att skriva om. Ersätt med egna reflektioner före inlämning.

- CSR bygger vyn i webbläsaren, SSR renderar HTML på servern vid förfrågan och SSG bygger HTML i förväg. Teamet behöll Vue-SPA med CSR; förklara vad det innebär för första laddningen och för innehåll som ändras i CMS.
- LCP mäter när det största synliga innehållselementet visas och CLS oväntade layoutförskjutningar. Tung JavaScript/datahämtning kan försena innehållet, och ett block som får sin höjd sent kan flytta resten av sidan.
- Före/efter-mätning behövs för att koppla en ändring till en förbättring. Teamet dokumenterade gzip och reserverad höjd för notiser. Enstaka mätningar visar ett utfall under givna förhållanden, inte en garanti för alla användare.

### Var det syns i mitt arbete

Teamunderlag: [PR #129](https://github.com/Thebeatkicks/DevVuers/pull/129) (Sheyma) och [PR #136](https://github.com/Thebeatkicks/DevVuers/pull/136) (Ella), [`docs/performance.md`](https://github.com/Thebeatkicks/DevVuers/blob/16a121264e815650100906153a83aa35d7d64397/docs/performance.md) och [`docs/decisions/rendering.md`](https://github.com/Thebeatkicks/DevVuers/blob/16a121264e815650100906153a83aa35d7d64397/docs/decisions/rendering.md). Eget underlag: [PR #147](https://github.com/Thebeatkicks/DevVuers/pull/147) uppdaterar pipelinebeskrivning/systempaket men bevisar inte att du gjorde prestandaoptimeringarna. **Fyll i din verkliga insats, exempelvis mätning eller granskning med länk. Om sådan saknas behöver detta kompletteras.** Renderingsbeslutet och egen pipelinebeskrivning färdigställdes efter v.48.

### Kvar att förstå

[Fyll i din egen fråga. Förslag: Vilken prestandaändring har jag själv mätt eller granskat, och vad visar före/efter?]

### Siktar på VG

Nej för denna post.

## Vecka 48b – Struktur och skalbarhet

**Kursmål:** Fullstack 7

### Vad jag förstått

> Tre stödpunkter att skriva om. Ersätt med egna reflektioner före inlämning.

- Views håller ihop en sida, components innehåller återanvändbara gränssnittsdelar, stores delar tillstånd och lib samlar avgränsad logik. Förklara med exempel varför allt inte bör ligga direkt i en stor vy.
- Ett gemensamt typkontrakt och en API-modul minskar dubbelarbete när flera vyer använder samma data. En ändring i API:ets dataform ska bli synlig där den används, samtidigt som backend fortfarande validerar indata.
- Lazy routes använder dynamisk import så att en vy kan laddas när den behövs. Det gör kodgränser synliga i bygget och kan minska första nedladdningen; det betyder inte att varje komponent automatiskt får en egen fil.

### Var det syns i mitt arbete

Eget underlag: [PR #23](https://github.com/Thebeatkicks/DevVuers/pull/23) (komponenter/vyer), [PR #40](https://github.com/Thebeatkicks/DevVuers/pull/40) (API-modul och delade typer), [PR #126](https://github.com/Thebeatkicks/DevVuers/pull/126) (CMS-komponenter). Teamets senare struktur: [`client/src/router/index.js`](https://github.com/Thebeatkicks/DevVuers/blob/16a121264e815650100906153a83aa35d7d64397/client/src/router/index.js), [`client/src/api.ts`](https://github.com/Thebeatkicks/DevVuers/blob/16a121264e815650100906153a83aa35d7d64397/client/src/api.ts), [`shared/src/types.ts`](https://github.com/Thebeatkicks/DevVuers/blob/16a121264e815650100906153a83aa35d7d64397/shared/src/types.ts) och [`client/src/components/RichText.vue`](https://github.com/Thebeatkicks/DevVuers/blob/16a121264e815650100906153a83aa35d7d64397/client/src/components/RichText.vue). Beskriv vilka gränser du själv skapade eller ändrade.

### Kvar att förstå

[Fyll i din egen fråga. Förslag: Vilken konkret del skulle bli svår att ändra om vi lade dubbelt så många vyer i appen?]

### Siktar på VG

Nej för denna post.

## Vecka 49 – Motivera API, databas och säkerhet

**Kursmål:** Fullstack 19 (VG-mål)

### Vad jag förstått

> Tre stödpunkter att skriva om. Ersätt med egna reflektioner före inlämning.

- API: motivera GraphQL där klienten behöver sammansatt data och färre onödiga fält, samtidigt som REST finns kvar. Jämför med ren REST eller att flytta allt till GraphQL. Nämn kostnaden för två API-stilar och att fältval inte automatiskt löser N+1.
- Databas: motivera MongoDB för turdokument med inbäddade punkter och PostgreSQL för andra data. Jämför med PostgreSQL/jsonb och en fullständig MongoDB-flytt. Två databaser ger extra drift och ingen automatisk referensintegritet mellan dem; NoSQL ensamt löser inte N+1.
- Säkerhet: motivera kontroller i API:et, serverbestämd behörighet, validering och kontroller i CI. Jämför med att enbart gömma funktioner i klienten eller förlita sig på manuella kontroller. Ta upp en kvarstående begränsning från security.md.

### Var det syns i mitt arbete

Eget underlag: [PR #68](https://github.com/Thebeatkicks/DevVuers/pull/68) (API-anrop), [PR #79](https://github.com/Thebeatkicks/DevVuers/pull/79) (datamigrering), [PR #122](https://github.com/Thebeatkicks/DevVuers/pull/122) och [PR #123](https://github.com/Thebeatkicks/DevVuers/pull/123) (säkerhet). Beslut: [`docs/decisions/api-stil.md`](https://github.com/Thebeatkicks/DevVuers/blob/16a121264e815650100906153a83aa35d7d64397/docs/decisions/api-stil.md), [`docs/decisions/databas.md`](https://github.com/Thebeatkicks/DevVuers/blob/16a121264e815650100906153a83aa35d7d64397/docs/decisions/databas.md) och [`docs/security.md`](https://github.com/Thebeatkicks/DevVuers/blob/16a121264e815650100906153a83aa35d7d64397/docs/security.md). Henrik är namngiven i API-beslutet; **databasdokumentet namnger inte Henrik individuellt – beskriv din faktiska medverkan utan att ändra dess historik.** VG kräver egna motiveringar och bortval, inte bara att teknikerna räknas upp.

### Kvar att förstå

[Fyll i din egen fråga. Förslag: Vilket val skulle jag ändra om kraven på datakonsistens, trafik eller driftansvar ändrades?]

### Siktar på VG

Ej valt – Henrik fyller i Ja eller Nej.

## Vecka 50 – Tekniska motiveringar

**Kursmål:** Fri post – pågående vecka

### Vad jag förstått

> Tre stödpunkter att skriva om. Ersätt med egna reflektioner före inlämning.

- Rådgivande AI-granskning kan lyfta frågor i en PR, men tester och mänsklig bedömning behövs för att avgöra om kommentaren stämmer.
- Förklara varför AI-jobbet i din ändring är rådgivande och hur det skiljer sig från en obligatorisk kvalitetskontroll som kan blockera merge.
- Välj ett faktiskt AI-förslag och kontrollera det mot kod eller testresultat. Beskriv om du accepterade eller avfärdade det och varför; hitta inte på en utvärdering som inte har gjorts.

### Var det syns i mitt arbete

Eget aktuellt underlag: [PR #148](https://github.com/Thebeatkicks/DevVuers/pull/148) (rådgivande AI-granskning), [`docs/ai-in-pipeline.md`](https://github.com/Thebeatkicks/DevVuers/blob/16a121264e815650100906153a83aa35d7d64397/docs/ai-in-pipeline.md). **Vecka 50 pågår vid förberedelsen 8 december. Skriv efter veckans arbete.** M11:s egna labbmål ersätter inte Fullstack 19-posten i v.49.

### Kvar att förstå

[Fyll i din egen fråga. Förslag: Vilket konkret råd från AI-granskningen har jag kontrollerat, och hur?]

### Siktar på VG

Nej för denna post.
