# Kunskapslogg – Del 2 (v. 47–50)

*Poster för vecka 38–46 (inklusive Fullstack 1–5 och 8) finns i `docs/Kunskapslogg-del-1.md`.*

## Sammanfattningstabell – Avancerad fullstackutveckling

| Kursmål | Post i vecka | Var det syns i mitt arbete | Siktar på VG |
|---|---:|---|---|
| Fullstack 1 – NoSQL-databaser | 41 (se del 1) | PR #50 och PR #62 (`mongo-m`), `docs/decisions/databas.md` | – |
| Fullstack 2 – GraphQL | 42 (se del 1) | PR #69 (`feature/graph`), `docs/decisions/api-stil.md` | – |
| Fullstack 3 – TypeScript i fullstack | 40 (se del 1) | PR #42, `shared/src/types.ts`, `client/src/stores/session.ts`, `client/src/api.ts` | – |
| Fullstack 4 – grundläggande tekniker och uppbyggnad i Vue | 38 (se del 1) | PR #12, PR #26, `client/src/views/ToursView.vue`, `client/src/views/TourDetail.vue` | – |
| Fullstack 5 – routing, state management och ekosystem | 39 (se del 1) | PR #26, PR #42, `client/src/router/index.js`, `client/src/stores/session.ts` | – |
| Fullstack 6 – rendering och prestanda i Vue | 48 | PR #129, PR #149, `lighthouserc.json`, `scripts/perf.mjs`, `client/nginx.conf.template`, `client/src/components/EditorialNotices.vue`, `docs/performance.md`, `docs/decisions/rendering.md` | – |
| Fullstack 7 – struktur och skalbarhet i moderna JS-ramverk | 48 | PR #129 (`PopularaGuider.vue`, lazy routes i `client/src/router/index.js`), PR #42 (`stores/session.ts`, `shared/src/types.ts`), PR #152 (`BaseButton.vue`, `RegisterView.vue`) | – |
| Fullstack 8 – OWASP topp 10 | 46 (se del 1) | PR #121 (`ab196fd`, `client/src/stores/session.ts`, `LoginView.vue`, `RegisterView.vue`, `TourDetail.test.ts`), `docs/security.md` | – |
| Fullstack 9 – headless CMS och integration | 47 | PR #128, `scripts/cms-migrate-guides.mjs`, `infra/azure/cms-till-staging.sh`, `api/src/cms/contentful.js`, `client/src/components/RichText.vue`, `docs/decisions/cms.md` | – |
| Fullstack 19 – argumentera för val av API, databas och säkerhet i backend | 49 | `docs/decisions/databas.md` (PR #50, #62), `docs/decisions/api-stil.md` (PR #69), `docs/security.md` (PR #121) | Ja |
| Fullstack 20 – motivera lösningar för routing, state, struktur, skalbarhet och prestanda i Vue | 48 & 50 | PR #26, PR #42, PR #129, PR #149, `docs/performance.md`, `docs/decisions/rendering.md`, `docs/Teknisk-motivering.md` | Ja |

---

## Vecka 47 – Headless CMS
**Kursmål:** Fullstack 9 (headless CMS och dess integration med moderna fullstackapplikationer)

### Vad jag förstått
Fullstack 9: Det var lärorikt att lära mig mer om CMS och vilka olika system som finns. Tidigare under Chas Challenge byggde vi vårt alldeles egna CMS-liknande system, och den här veckan fick mig att inse att det verkligen finns mycket färdigt där ute som man kan inkludera i ett projekt för att hjälpa utvecklingsteam att spara en massa tid. *[Fyll gärna på med 1–2 rader om vad ett headless CMS innebär och hur integrationen med vår app fungerar.]*

### Var det syns i mitt arbete
Fullstack 9: PR #128 (`cms-staging-sh`), `infra/azure/cms-till-staging.sh`, `scripts/cms-migrate-guides.mjs`, `api/src/cms/contentful.js` och `api/src/cms/contentful.test.js`, `client/src/components/RichText.vue` och `RichText.test.ts`, `client/src/views/GuideDetailView.vue` samt `docs/decisions/cms.md`

### Kvar att förstå
Att förstå sig på webhooks bättre, samt att jämföra fler CMS-system för att kunna göra en egen bedömning av vilket som passar bäst.

### Siktar på VG
Nej.

---

## Vecka 48 – Rendering, prestanda och struktur
**Kursmål:** Fullstack 6 (rendering och prestanda i Vue) · Fullstack 7 (struktur och skalbarhet i moderna JS-ramverk)

### Vad jag förstått
Fullstack 6: Jag har lärt mig att det finns många olika sätt man kan förbättra prestandan på, och att det finns ungefärliga riktmärken att utgå ifrån för att en webbsida ska anses ha bra prestanda. Vissa mått är tydligare än andra, som CLS, medan exempelvis JavaScript-storleken kan ändras över tid och bli mer komplex att hantera. *[Fyll gärna på med 2–3 rader om renderingsstrategi (CSR vs SSR/SSG) och vad du gjorde för prestandan i projektet.]*

Fullstack 7: *[Fyll i själv: 3–5 rader om struktur och skalbarhet i Vue – t.ex. komponentuppdelning, lazy-laddade routes och delade stores/typer.]*

### Var det syns i mitt arbete
Fullstack 6: PR #129 (`m10-perf-fore`), PR #149 (`m10-final`), `lighthouserc.json`, `scripts/perf.mjs`, `.github/workflows/ci.yml` (Prestanda-jobbet), `client/nginx.conf.template`, `client/src/components/EditorialNotices.vue`, `docs/performance.md` och `docs/decisions/rendering.md`
Fullstack 7: PR #129 (`client/src/components/PopularaGuider.vue`, lazy-laddade routes i `client/src/router/index.js`), PR #42 (`client/src/stores/session.ts`, `shared/src/types.ts`) och PR #152 (`client/src/components/BaseButton.vue`, `client/src/views/RegisterView.vue` och `RegisterView.test.ts`)

### Kvar att förstå
Hur man vet vad man ska sätta för maxgräns på sina prestandamätningar, särskilt för värden som JavaScript-storlek som förändras när appen växer.

### Siktar på VG
Ja. (Fullstack 20 – muntlig presentation.)

---

## Vecka 49 – AI i flödet
**Kursmål:** Fullstack 19 (argumentera för val av API, databas och säkerhetsval i backendprojekt)

### Vad jag förstått
AI i flödet (veckans reflektion): Det som varit intressantast denna vecka var att faktiskt läsa om risker som kommer med att implementera AI. Det är många gånger man tänker på AI ur ett etiskt och moraliskt perspektiv, men som utvecklare är det minst lika viktigt att tänka på vilka tekniska och affärsmässiga risker som medföljer – speciellt nu när inkludering av AI i arbetet har blivit en självklar del av utvecklingen.

Fullstack 19 (sammanfattning av val i backend):
- **Databas:** *[Fyll i själv med hänvisning till `docs/decisions/databas.md` – varför hybrid med Postgres + MongoDB, vilket alternativ ni valde bort och avvägningen.]*
- **API:** *[Fyll i själv med hänvisning till `docs/decisions/api-stil.md` – varför GraphQL för ToursView och fortsatt REST för resten, och vad ni såg i mätningen.]*
- **Säkerhet:** *[Fyll i själv med hänvisning till `docs/security.md` – viktigaste säkerhetsvalen i backend/auth/CI och vad som kvarstår.]*

### Var det syns i mitt arbete
Fullstack 19: `docs/decisions/databas.md` (PR #50 och #62), `docs/decisions/api-stil.md` (PR #69) och `docs/security.md` (PR #121)
AI i flödet: PR #150 (`m11-dokumentation`), PR #152 (`m11-ai-kommentar`), `docs/ai-in-pipeline.md`, `client/src/components/BaseButton.vue`, `client/src/views/RegisterView.vue` och `client/src/views/RegisterView.test.ts`

### Kvar att förstå
Hur mycket man bör inkludera AI i sitt arbete, vilka industristandarder som finns och vilka risker man utsätter företaget och kunderna för.

### Siktar på VG
Ja. (Fullstack 19)

---

## Vecka 50 – Tekniska motiveringar
**Kursmål:** (fri post – kopplad till VG-målen Cloud 12, Cloud 13 och Fullstack 20)

### Vad jag förstått
*[Fyll i själv: kort reflektion kring din tekniska motivering i `docs/Teknisk-motivering.md` och ditt ShellCheck-jobb i `.github/workflows/ci.yml`.]*

### Var det syns i mitt arbete
`docs/Teknisk-motivering.md`, `lighthouserc.json`, `.github/workflows/ci.yml` (Prestanda och ShellCheck), `infra/azure/identitet.sh` och `docs/pipeline.md`

### Kvar att förstå
*[Fyll i själv: en rad.]*

### Siktar på VG
Ja. (Cloud 12–13 och Fullstack 20)
