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
Fullstack 5: Pinia och Vue Router är vitala delar av frontend-navigeringen och tillståndshanteringen. Jag ville egentligen vidareutveckla Pinia-storen och synka den med inloggningstillståndet direkt, men insåg i efterhand att jag inte borde fastna för mycket utanför veckans uppgift. *[Fyll gärna på med 1–2 rader om vad Vue Router och Pinia innebär och när de spelar roll.]*

Cloud 3: CI är första steget mot automatisering och DevOps-arbetet. Det var klart intressantast eftersom veckans utveckling automatiserade exempelvis formateringskontrollen, som annars hade tagit tid att behöva hantera själva på grund av våra olika kodstilar.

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
Fullstack 3: *[Fyll i själv: 3–5 rader om hur TypeScript används genom fullstack-stacken (t.ex. delade typer mellan API och klient) och när det spelar roll.]*

Cloud 5: *[Fyll i själv: 3–5 rader om metoder och verktyg för kvalitetssäkring – t.ex. testning, kodgranskning på PR och CI/CD-kontroller som lint/format/typecheck.]*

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
Fullstack 1: Det mest intressanta var att ta reda på att de flesta större företag troligtvis använder flera olika databaser. Själv tyckte jag att vi skulle ha kvar allt i PostgreSQL (och hade valt det om migreringen inte var ett kunskapskrav), trots att NoSQL (MongoDB) var en bra lösning när det kom till att samla turer och mätpunkter i ett och samma dokument och minska antalet databasfrågor. Det är ändå en bra erfarenhet att ha inför framtiden att kunna hantera flera olika typer av databaser inom ett och samma projekt.

Cloud 4: *[Fyll i själv: 3–5 rader om vad Docker/containrar innebär och när det spelar roll i projektet.]*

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
Fullstack 2: Det var intressant att se på frontend ur den här aspekten – att det inte alltid bara handlar om UI och UX, utan också om hur väl kommunikationen mellan API:et och frontend fungerar. *[Fyll gärna på med 2–3 rader om vad GraphQL innebär och när det passar jämfört med REST.]*

### Var det syns i mitt arbete
Fullstack 2: PR #69 (`feature/graph`), `docs/decisions/api-stil.md`

### Kvar att förstå
Hur container-images i pipelinen fungerar mer i detalj – det kändes abstrakt i början men blev tydligare ju mer vi arbetade med det.

### Siktar på VG
Nej.

---

## Vecka 43 – GraphQL i klienten
**Kursmål:** (fri post)

### Vad jag förstått
Det mest intressanta denna vecka var vad DataLoader är och hur den fungerar. Det var intressant att få se vilken stor skillnad den gjorde i testerna.

### Var det syns i mitt arbete
PR #86 (`m5-mätningar`, uppdatering av mätningar i `README.md`) samt kodgranskning och merge av PR #82 (`m5-integration`)

### Kvar att förstå
Att skriva testerna – jag behöver träna lite mer på det.

### Siktar på VG
Nej.

---

## Vecka 44 – Hosting och moln
**Kursmål:** Cloud 1 (hostinglösningar som AWS, Azure och Google Cloud)

### Vad jag förstått
Cloud 1: Det som var intressantast var att förstå sig på vad molntjänster erbjuder och hur de kan vara gynnsamma i större projekt på olika sätt. Under labben fick vi till slut ihop hur allt hängde ihop för att driftsätta projektet till Azure Container Apps. *[Fyll gärna på med 1–2 rader om olika moln-/hostinglösningar, t.ex. AWS, Azure, Google Cloud.]*

### Var det syns i mitt arbete
Cloud 1: PR #96 (borttagning av gamla React-klienten `web/`, mätningstabell och tolkning i `docs/pipeline.md`), deltagande i staging-labben + granskning/merge av PR #97 (`m6-azure`), samt teamets `docs/decisions/hosting.md`

### Kvar att förstå
De olika molntjänsterna, deras syften och att genomföra Azure-sammankopplingen själv (under labben tittade jag mest på och hjälpte till snarare än att koda själv).

### Siktar på VG
Nej.

---

## Vecka 45 – Serverless
**Kursmål:** Cloud 2 (Serverless Framework och FaaS)

### Vad jag förstått
Cloud 2: Det var kul att testa något nytt och få arbeta med FaaS – veckans labb var både intressant och rolig. Om vi hade fått chansen hade jag gärna valt en annan molnleverantör för vår funktion, kanske AWS Lambda, för att se hur den driftsättningen hade sett ut. *[Fyll i själv: 2–3 rader om vad Serverless Framework / FaaS innebär och när det spelar roll.]*

### Var det syns i mitt arbete
Cloud 2: PR #106 och PR #107 (`function/script`), PR #108 (`fix/m7`), `functions/src/image.js`, `functions/src/process-image.js`, `infra/azure/skapa-funktion.sh`, `scripts/mat-upload.mjs`, `api/src/routes/photos.js`, `.github/workflows/ci.yml` och `docs/decisions/serverless.md`

### Kvar att förstå
Hur driftsättning av en serverless-funktion ser ut hos en annan molnleverantör som AWS Lambda.

### Siktar på VG
Nej.

---

## Vecka 46 – OWASP
**Kursmål:** Fullstack 8 (vanliga säkerhetshot enligt OWASP topp 10)

### Vad jag förstått
Fullstack 8: Jag har länge velat sätta mig in i säkerhetsaspekterna kring utveckling och den här veckan var väldigt lärorik. Om jag måste lyfta en sak var det det vi lärde oss om ZAP, eftersom det är ett så praktiskt verktyg. *[Fyll gärna på med 2–3 rader om vilka OWASP-hot som var mest relevanta i vårt projekt och hur de förebyggs.]*

### Var det syns i mitt arbete
Fullstack 8: PR #121 (`ab196fd` – klient-auth, session och routing i `client/src/stores/session.ts`, `client/src/router/index.js`, `client/src/api.ts`, `LoginView.vue`, `RegisterView.vue`, `PhotoUpload.vue`, `shared/src/types.ts` samt testfix i `TourDetail.test.ts`), plus genomgången i `docs/security.md`

### Kvar att förstå
Jag önskar att jag hade hunnit göra mer egen research för att fördjupa mig ytterligare i säkerhetshoten.

### Siktar på VG
Nej.
