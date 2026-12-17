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
Fullstack 9: Under Chas Challenge byggde vi ett eget CMS-liknande system, så den här veckan fick mig att inse hur mycket tid ett team sparar på att använda ett färdigt CMS i stället. Ett headless CMS har ingen egen frontend utan lagrar innehållet och levererar det via ett API, så att redaktörer kan ändra och publicera texter utan utvecklare eller ny deploy. I vår app bor guidernas brödtext (som rich text) och redaktionsnotiser i Contentful, medan strukturerad data stannar i Postgres kopplat via `guideId`. API:et hämtar och cachar texterna från Contentful och Vue visar dem säkert via `RichText.vue`.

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
Fullstack 6: Det finns tydliga riktlinjer för bra prestanda (som CLS och LCP), även om gränser för till exempel JavaScript-storlek är mer komplexa när en app växer. Vi valde att behålla CSR i vår Vue-SPA i stället för att införa SSR eller SSG, eftersom våra vyer är interaktiva och hämtar API-data och CMS-innehåll. CSR räckte gott när vi väl optimerade. Genom gzip i nginx, `min-height` på notiserna, lazy-laddade routes och en automatisk prestandabudget i CI fick vi både mindre JavaScript-vikt, stabilare layout och snabbare laddtid.

Fullstack 7: För att en Vue-applikation ska gå att bygga vidare på behöver koden delas upp tydligt i mindre, återanvändbara komponenter, egna filer för sidnavigering och samlat tillstånd på ett ställe (som vår `session.ts`). När vi bröt ut `PopularaGuider.vue`, laddade sidor i routern först vid behov och använde gemensamma typer i `shared/src/types.ts` blev koden både mer lättläst och enklare att testa. Den typen av struktur spelar störst roll när appen växer och flera utvecklare ska ändra saker parallellt utan att råka ha sönder andra vyer.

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
AI i flödet (veckans reflektion): Det som varit intressantast denna vecka var att faktiskt läsa om risker som kommer med att implementera AI. Det är många gånger man tänker på AI ur ett etiskt och moraliskt perspektiv, men som utvecklare är det minst lika viktigt att tänka på vilka tekniska och affärsmässiga risker som medföljer, speciellt nu när inkludering av AI i arbetet har blivit en självklar del av utvecklingen.

Fullstack 19 (sammanfattning av val i backend):
- **Databas:** Vi valde en hybridlösning i `docs/decisions/databas.md` där turer och deras mätpunkter bäddas in i samma dokument i MongoDB, medan användare, guider och foton stannar i PostgreSQL. Mätningen visade att `/api/tours` annars gjorde 745 databasfrågor för 200 turer och att vår största tur tar under 0,03 % av MongoDB:s dokumentgräns på 16 MB. Vi valde bort både att flytta allt till MongoDB (eftersom användare och guider passar bättre med relationer och unikhetskrav i PostgreSQL) och att lösa allt med krångligare SQL i PostgreSQL. Priset är mer drift med två databaser, något jag själv var skeptisk till från början och som bara är värt det när datan tydligt läses som samlade dokument.
- **API:** Vi valde GraphQL för `ToursView` men behöll REST för inloggning, registrering och `GuidesView` (`docs/decisions/api-stil.md`). Våra mätningar visade att REST skickade omkring 80 % oanvända fält på turer (296 kB, inklusive känsliga fält som `password_hash`), medan GraphQL bara skickade exakt det vyn visade (7 kB som är cirka 98 % mindre). Vi valde bort ren REST för att slippa bygga egna filterlösningar, och vi valde bort att skriva om hela API:et till GraphQL där enkla endpoints redan räckte. Avvägningen är två API-stilar att underhålla, och att GraphQL i sig inte löser många databasfrågor per anrop. För det krävdes DataLoader (som tog ner frågorna från 139 till 4).
- **Säkerhet:** Grundprincipen i `docs/security.md` var att aldrig lita på klienten ensam: route-skydd i Vue hjälper användarflödet, men servern kontrollerar alltid inloggning, ägarskap och roll (`editor`). Lösenord skyddas med saltad `scrypt` i stället för klartext, SQL-sökningen parametriserades mot injektion, indata valideras med Zod och i klienten ligger inloggningstoken bara i minnet (inte i `localStorage`), samtidigt som `npm audit`, Trivy och ZAP bevakar beroenden och säkerhetsheaders automatiskt. Priset för token i minnet är att användaren loggas ut vid sidomladdning, och inför riktig produktion saknas fortfarande begränsning av antal anrop (rate limiting) samt full säkerhetsloggning och larmning.

### Var det syns i mitt arbete
Fullstack 19: `docs/decisions/databas.md` (PR #50 och #62), `docs/decisions/api-stil.md` (PR #69) och `docs/security.md` (PR #121)
AI i flödet: PR #150 (`m11-dokumentation`), PR #152 (`m11-ai-kommentar`), `docs/ai-in-pipeline.md`, `client/src/components/BaseButton.vue`, `client/src/views/RegisterView.vue` och `client/src/views/RegisterView.test.ts`

### Kvar att förstå
Hur utvecklingsteam i praktiken sätter tydliga gränser för vilken kod och kunddata som får skickas till externa AI-verktyg utan att ta onödiga säkerhetsrisker.

### Siktar på VG
Ja. (Fullstack 19)

---

## Vecka 50 – Tekniska motiveringar
**Kursmål:** (fri post – kopplad till VG-målen Cloud 12, Cloud 13 och Fullstack 20)

### Vad jag förstått
Den här veckan fick vi tänka kritiskt och försvara ett tekniskt val i både en teknisk motivering och en tribunal. I min egna tekiska motivering gick jag igenom Lighthouse CI-dokumentationen för `assertions` och `maxNumericValue` för att motivera varför jobbet Prestanda stoppar en merge (`error`) när totalvikt, JavaScript-storlek eller CLS spräcker budgeten i `lighthouserc.json`, men bara varnar (`warn`) för LCP som lätt svajar på CI-runners. Det jag fick lära mig mer om prestanda jobbet i vår pipeline var om priset och begränsningarna: kontrollen kostar byggtid i CI, mäter bara tre publika sidor i `scripts/perf.mjs` (inte inloggade vyer). Budgeten på 80 000 bytes måste även uppdateras den dag appen börjar visa riktiga bilder.

### Var det syns i mitt arbete
PR #129 (`m10-perf-fore`), PR #149 (`m10-final`), `docs/Teknisk-motivering.md` (commit `07e8a24` i forken), `lighthouserc.json` och `.github/workflows/ci.yml`

### Kvar att förstå
Hur man bäst balanserar strikta CI-kontroller mot byggtid och underhåll när en applikation växer med riktiga bilder och fler inloggade vyer.

### Siktar på VG
Ja. (Cloud 12–13 och Fullstack 20)
