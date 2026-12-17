# Kunskapslogg – Del 1 (v. 38–46)

## Sammanfattningstabell – Cloud, CI/CD och arbetsmetodik

| Kursmål | Post i vecka | Var det syns i mitt arbete | Siktar på VG |
|---|---:|---|---|
| Cloud 1 – hostinglösningar (AWS, Azure, Google Cloud) | 44 | PR #96 (`docs/pipeline.md`), granskning/merge av PR #97 (`m6-azure`), teamets `docs/decisions/hosting.md` | – |
| Cloud 2 – Serverless Framework | 45 | PR #106, PR #107, PR #108 (`functions/src/image.js`, `process-image.js`, `infra/azure/skapa-funktion.sh`, `scripts/mat-upload.mjs`, `docs/decisions/serverless.md`) | – |
| Cloud 3 – CI/CD-pipeline | 39 | PR #28 (`README.md`), PR #42 (lokal CI-felsökning), `.github/workflows/ci.yml`, `docs/pipeline.md` | – |
| Cloud 4 – Docker | 41 | PR #63 (Docker Compose-dokumentation i `README.md`), `compose.yaml` och `api/Dockerfile` | – |
| Cloud 5 – metoder och verktyg för kvalitetssäkring | 40 | PR #12 (`docs/debt.md`), PR #42 (lokal CI-felsökning av lint/format/typecheck), kodgranskning och merge av teamets PR:er (t.ex. PR #11, #29, #82) | – |
| Cloud 6 – teststrategier och testningens betydelse i CI/CD | 40 | PR #42, PR #121 (`client/src/views/TourDetail.test.ts`), PR #152 (`RegisterView.test.ts`), `docs/testing.md` | – |
| Cloud 12 – analysera dokumentation för ny funktionalitet | 50 (se del 2) | `docs/Teknisk-motivering.md`, `lighthouserc.json`, `.github/workflows/ci.yml` | Ja |
| Cloud 13 – argumentera för och tillämpa kvalitetssäkring i CI/CD | 50 (se del 2) | `docs/Teknisk-motivering.md`, PR #129, ShellCheck i `.github/workflows/ci.yml` och `docs/pipeline.md` | Ja |

---

## Vecka 38 – Ramverket och arbetssättet
**Kursmål:** Fullstack 4 (grundläggande tekniker och uppbyggnad i Vue)

### Vad jag förstått
Fullstack 4: Att äntligen få lära sig om Vue har varit kul. Jag såg många liknelser mellan React och Vue som gjorde inlärningen lättare. Däremot måste jag nog säga att React passar mig bättre på grund av dess flexibilitet och mindre strukturerade riktlinjer kring hur man exempelvis ska koda en fil. Det blev en liten omställning kring hur scriptet och dess logik skulle implementeras, speciellt när det kom till `v-if`- och `v-else`-direktiven. Jag lärde mig också att det finns en tydlig skillnad mellan `watch` och `watchEffect`: jag implementerade `watchEffect` i en av våra vyer, men det hade kunnat påverka sidan negativt i längden eftersom `watchEffect` automatiskt spårar alla reaktiva värden den läser och körs om när något av dem ändras, medan `watch` bara reagerar på de värden jag uttryckligen anger.

### Var det syns i mitt arbete
Fullstack 4: PR #12 (strukturering av teknisk skuld i `docs/debt.md` och rättning i `README.md`) samt uppbyggnaden av `client/src/views/ToursView.vue` och `client/src/views/TourDetail.vue` (påbörjat v. 38, mergeat i PR #26)

### Kvar att förstå
Hur scriptet och logiken i Vue-komponenter struktureras på bästa sätt, särskilt kring direktiv som `v-if`/`v-else` och valet mellan `watch` och `watchEffect`.

### Siktar på VG
Nej.

---

## Vecka 39 – Routing, state och CI
**Kursmål:** Fullstack 5 (routing, state management och ekosystem) · Cloud 3 (CI/CD-pipeline)

### Vad jag förstått
Fullstack 5: Pinia och Vue Router är vitala delar av frontend-navigeringen och tillståndshanteringen. Vue Router sköter sidbyten och dynamiska URL:er på klientsidan så att varje vy (som `/tours` och `/tours/:id`) får en egen adress utan full sidomladdning, och senare även skyddade sidor. Pinia samlar delat tillstånd på ett ställe så att till exempel headern, profilsidan och inloggningen alltid ser samma användarstatus utan krånglig props-kedja mellan komponenter. Jag ville egentligen vidareutveckla Pinia-storen och synka den med inloggningstillståndet direkt, men insåg i efterhand att jag inte borde fastna för mycket utanför veckans uppgift.

Cloud 3: En hel CI/CD-pipeline innebär att kodändringar först kontrolleras och byggs automatiskt vid varje PR eller push (CI), så att trasig kod stoppas innan merge till `main`, och att godkänd kod därefter kan paketeras och driftsättas automatiskt (CD). Det spelar störst roll när flera utvecklare samarbetar i samma repo, eftersom man slipper manuella kontroll- och deploysteg som lätt blir fel. CI var klart intressantast eftersom veckans utveckling automatiserade exempelvis formateringskontrollen, som annars hade tagit tid att behöva hantera själva.

### Var det syns i mitt arbete
Fullstack 5: PR #26 (`client/src/router/index.js`, `ToursView.vue`, `TourDetail.vue`) och påbörjad Pinia-store i `client/src/stores/session.ts` (PR #42)

Cloud 3: PR #28 (uppdatering av npm-kommandon i `README.md`), kodgranskning/merge av PR #29, samt `.github/workflows/ci.yml` och `docs/pipeline.md`

### Kvar att förstå
Att skriva `ci.yml` i exakt rätt ordning och struktur för att den ska fungera direkt utan flera försök.

### Siktar på VG
Nej.

---

## Vecka 40 – TypeScript och kvalitetssäkring
**Kursmål:** Fullstack 3 (TypeScript i fullstack) · Cloud 5 (metoder och verktyg för kvalitetssäkring) · Cloud 6 (teststrategier och testningens betydelse i CI/CD)

### Vad jag förstått
Fullstack 3: Inom projektet används TypeScript för att bland annat säkerställa att typer mellan API:et och klienten delas korrekt vid anrop och för att rätt information hamnar på rätt plats på sidan. Med delade interfaces (som i `shared/src/types.ts` för inloggning och session) vet både frontend och backend hur datan ska se ut. Det spelar störst roll när flera i teamet jobbar samtidigt, eftersom felstavade fältnamn eller fel datatyper fångas direkt i editorn och i typkontrollen i CI i stället för att märkas först när sidan kraschar i webbläsaren.

Cloud 5: Man kvalitetssäkrar en applikation genom en kombination av automatiserade tester för komponenter och funktioner, kodgranskning på pull requests och CI/CD-kontroller som lint, formatkontroll och typecheck. Poängen är att de kompletterar varandra: CI-kontrollerna fångar automatiskt slarvfel, stilskillnader och trasiga typer innan kod får mergas till `main`, medan en kollega i PR-granskningen kan bedöma om lösningen faktiskt är tydlig och löser rätt problem. När jag körde CI-kontrollerna lokalt inför PR #42 märkte jag hur mycket lättare det blir att hitta och fixa fel i tid.

Cloud 6: Testpyramiden var klart det mest lärorika denna vecka. Tester är viktiga för att verkligen kontrollera att något fungerar som det ska eller att allt som ska vara med kommer med vid varje PR. Själv hade jag troligtvis haft tester för varje fil och funktion, men jag har insett att det absolut inte är nödvändigt, speciellt eftersom tester också tar tid.

### Var det syns i mitt arbete
Fullstack 3: PR #42 (`shared/src/types.ts`, `client/src/stores/session.ts`, `client/src/api.ts`, `client/src/api/auth.ts`, `LoginView.vue`, `ProfileView.vue`)

Cloud 5: PR #12 (`docs/debt.md`), PR #42 (lokal körning och felsökning av lint, format och typecheck mot CI-kraven) samt kodgranskning och merge av kollegors PR:er (t.ex. PR #11, #29 och #82)

Cloud 6: `docs/testing.md`, PR #42 samt komponent- och regressionstester i PR #121 (`client/src/views/TourDetail.test.ts`), PR #128 (`RichText.test.ts`, `contentful.test.js`) och PR #152 (`RegisterView.test.ts`)

### Kvar att förstå
Vad exakt man bör testa och vilka delar som är viktigast och mest rimliga att lägga testtid på.

### Siktar på VG
Nej.

---

## Vecka 41 – NoSQL och containrar
**Kursmål:** Fullstack 1 (NoSQL-databaser) · Cloud 4 (Docker)

### Vad jag förstått
Fullstack 1: MongoDB är en typ av databas som kallas NoSQL. Det innebär att data sparas i dokument (JSON-liknande objekt) i stället för i tabeller med rader och kolumner, som i en relationsdatabas som PostgreSQL. Det mest intressanta var att ta reda på att de flesta större företag troligtvis använder flera olika databaser. Själv tyckte jag att vi skulle ha kvar allt i PostgreSQL (och hade valt det om migreringen inte var ett kunskapskrav), trots att NoSQL (MongoDB) var en bra lösning när det kom till att samla turer och mätpunkter i ett och samma dokument och minska antalet databasfrågor. Det är ändå en bra erfarenhet att ha inför framtiden att kunna hantera flera olika typer av databaser inom ett och samma projekt.

Cloud 4: Docker är en plattform som paketerar en applikation och dess beroenden i isolerade containrar, så att samma miljö fungerar likadant oavsett vilken dator den körs på. En image är mallen som byggs från en `Dockerfile`, och en container är en körande instans som startas utifrån den imagen. Det spelar stor roll i vårt projekt eftersom vi med `compose.yaml` kan starta både Postgres, MongoDB, API:et och klienten med ett kommando. Då slipper alla i teamet installera och konfigurera databaserna manuellt lokalt, och samma images går sedan att använda i CI och i molnet.

### Var det syns i mitt arbete
Fullstack 1: PR #50 och PR #62 (`mongo-m`), `docs/decisions/databas.md` samt `docs/debt.md`

Cloud 4: PR #63 (`README-upd` – uppdatering av Docker Compose-instruktioner i `README.md`), kopplat till teamets `compose.yaml` och `api/Dockerfile`

### Kvar att förstå
Hur man avgör vilka tabeller i en databas som bör migreras och hur de bäst sätts upp i NoSQL.

### Siktar på VG
Nej.

---

## Vecka 42 – GraphQL
**Kursmål:** Fullstack 2 (GraphQL och dess användningsområde)

### Vad jag förstått
Fullstack 2: Det var intressant att se på frontend ur den här aspekten. Att det inte alltid bara handlar om UI och UX, utan också om hur väl kommunikationen mellan API:et och frontend fungerar. Till skillnad från REST, där servern bestämmer vilka fält som skickas tillbaka, låter GraphQL klienten be om exakt den data en vy behöver i ett och samma anrop. Det märktes tydligt i våra mätningar för `ToursView`, där REST skickade cirka 80 % oanvända fält (296 kB) medan GraphQL bara skickade det som faktiskt visades (7 kB) och inte heller exponerade känsliga fält som `password_hash`. GraphQL passar därför bäst när en vy behöver data från flera resurser samtidigt utan over-fetching, medan REST ofta räcker gott för enklare endpoints som inloggning och registrering.

### Var det syns i mitt arbete
Fullstack 2: PR #69 (`feature/graph`), `docs/decisions/api-stil.md`

### Kvar att förstå
Hur container-images i pipelinen fungerar mer i detalj. Det kändes abstrakt i början men blev tydligare ju mer vi arbetade med det.

### Siktar på VG
Nej.

---

## Vecka 43 – GraphQL i klienten
**Kursmål:** (fri post)

### Vad jag förstått
Det mest intressanta denna vecka var vad DataLoader är och hur den fungerar. I stället för att skicka en separat databasfråga för varje enskild tur (N+1-problemet) samlar den ihop förfrågningarna inom samma GraphQL-anrop och gör en batchad fråga. Det var intressant att se vilken stor skillnad det gjorde i våra mätningar och tester. För 50 turer sjönk antalet databasfrågor från 139 ner till bara 4. Vi kopplade även in GraphQL-frågorna i klienten med genererade TypeScript-typer, så att ändringar i schemat fångas direkt vid typkontrollen.

### Var det syns i mitt arbete
PR #86 (`m5-mätningar`, uppdatering av mätningar i `README.md`) samt kodgranskning och merge av PR #82 (`m5-integration`)

### Kvar att förstå
Att avgöra vad som är viktigast att testa och hur omfattande testerna behöver vara, eftersom jag ännu inte har skrivit så många tester själv.

### Siktar på VG
Nej.

---

## Vecka 44 – Hosting och moln
**Kursmål:** Cloud 1 (hostinglösningar som AWS, Azure och Google Cloud)

### Vad jag förstått
Cloud 1: Azure Container Apps är en typ av PaaS skapad av Microsoft som används för att driftsätta applikationer i containrar utan att behöva sköta eller hålla igång en egen server. Det finns liknande lösningar hos andra molnleverantörer, som Google Cloud Run och AWS Fargate, där fördelen i större projekt är att man enkelt kan skala upp vid belastning eller skala ner till noll för att hålla nere kostnaden. Det som var intressantast var att förstå vad olika molntjänster erbjuder och hur de kan gynna projekt på olika sätt, och under labben fick vi till slut ihop hur allt hängde ihop för att driftsätta vårt projekt till Azure Container Apps.

### Var det syns i mitt arbete
Cloud 1: PR #96 (borttagning av gamla React-klienten `web/`, mätningstabell och tolkning i `docs/pipeline.md`), deltagande i staging-labben + granskning/merge av PR #97 (`m6-azure`), samt teamets `docs/decisions/hosting.md`

### Kvar att förstå
Att genomföra Azure-sammankopplingen själv (under labben tittade jag mest på och hjälpte till snarare än att koda själv).

### Siktar på VG
Nej.

---

## Vecka 45 – Serverless
**Kursmål:** Cloud 2 (Serverless Framework och FaaS)

### Vad jag förstått
Cloud 2: Serverless Framework är ett verktyg där man beskriver sina funktioner, triggers och molnresurser i en enda fil (`serverless.yml`) och sedan driftsätter allt med ett kommando, i stället för att skriva egna deploy-skript eller klicka runt i molnportalen. FaaS är själva molntjänsten där en sådan avgränsad funktion körs bara när den anropas, som vår bildbearbetning. Det var kul att testa något nytt och få arbeta med FaaS. Veckans labb var både intressant och rolig. Om vi hade fått chansen hade jag gärna valt en annan molnleverantör för vår funktion, kanske AWS Lambda, för att se hur den driftsättningen hade sett ut.

### Var det syns i mitt arbete
Cloud 2: PR #106 och PR #107 (`function/script`), PR #108 (`fix/m7`), `functions/src/image.js`, `functions/src/process-image.js`, `infra/azure/skapa-funktion.sh`, `scripts/mat-upload.mjs`, `api/src/routes/photos.js`, `.github/workflows/ci.yml` och `docs/decisions/serverless.md`

### Kvar att förstå
Det känns tydligare nu vad verktyget Serverless Framework är för något men jag hade velat testa använda den i andra sammanhang och om det ens går.

### Siktar på VG
Nej.

---

## Vecka 46 – OWASP
**Kursmål:** Fullstack 8 (vanliga säkerhetshot enligt OWASP topp 10)

### Vad jag förstått
Fullstack 8: Jag har länge velat sätta mig in i säkerhetsaspekterna kring utveckling och den här veckan var väldigt lärorik. Om jag måste lyfta en sak var det det vi lärde oss om ZAP, eftersom det är ett så praktiskt verktyg. Dessutom var OWASP lärorikt. Med OWASP Top 10 fick vi en tydlig struktur för att hitta riktiga sårbarheter i vår egen stack, som saknad åtkomstkontroll, klartextlösenord, SQL-injektion och saknade säkerhetsheaders. Det viktigaste jag tog med mig är att säkerheten alltid måste sitta i backend (med validering, hashade lösenord och behörighetskontroller) snarare än bara i frontend, och att verktyg som ZAP gör det enkelt att löpande kontrollera headers och konfiguration.

### Var det syns i mitt arbete
Fullstack 8: PR #121 (`ab196fd` – klient-auth, session och routing i `client/src/stores/session.ts`, `client/src/router/index.js`, `client/src/api.ts`, `LoginView.vue`, `RegisterView.vue`, `PhotoUpload.vue`, `shared/src/types.ts` samt testfix i `TourDetail.test.ts`), ihop med genomgången i `docs/security.md`

### Kvar att förstå
Jag förstår säkerhetssårbarheterna på en översiktlig nivå än så länge och vill läsa på mer på egen hand för att förstå hoten på djupet.

### Siktar på VG
Nej.
