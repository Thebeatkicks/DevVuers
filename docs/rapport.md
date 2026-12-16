# Utpost: rapport

Teamrepo: [DevVuers](https://github.com/Thebeatkicks/DevVuers) · Skriven för taggen `M12` utifrån [304f8d2](https://github.com/Thebeatkicks/DevVuers/tree/304f8d2) · I teamet: Sheyma, Yasmin, Ella och Henrik

## 1 Utpost före och efter

Av de [tolv skulder vi ärvde vid M0](https://github.com/Thebeatkicks/DevVuers/blob/M0/docs/debt.md) är **åtta betalda och fyra delvis betalda**. [Skuldinventeringen](debt.md) visar hur vi verifierade varje ändring och vad som återstår.

| M0 | Ursprunglig skuld | Status | Resultat och belägg |
|---|---|---|---|
| 1 | Lösenord i klartext | Betald | [Saltad hashning med scrypt](../api/src/lib/password.js) |
| 2 | Ingen registrering i gränssnittet | Delvis | [Registrering](../client/src/views/RegisterView.vue) fungerar på `/register`, men länken från inloggningen saknas. |
| 3 | Favicon saknades | Delvis | [Klienten](../client/index.html) har kvar mallens ikon. |
| 4 | Instruktioner för driftsättning saknades | Betald | [Driftsättning i Azure](../README.md#i-molnet-m6) |
| 5 | Fel startkommando | Betald | [README](../README.md#kommandon) beskriver hur vi startar lokalt. |
| 6 | Manuellt byggda sökparametrar | Betald | [Guidesidan](../client/src/views/GuidesView.vue) filtrerar lokalt. |
| 7 | Databasuppgifter i Compose | Delvis | Lokala databasvärden finns kvar i [Compose](../compose.yaml). |
| 8 | Avvikande useEffect i turlistan | Betald | [Vue-vyn](../client/src/views/ToursView.vue) använder en typad GraphQL-fråga. |
| 9 | Token i localStorage | Betald | [Klienten](../client/src/lib/token.ts) sparar token enbart i minnet. Se KI-05 i del 4. |
| 10 | Hårdkodad JWT-hemlighet | Betald | [API:et](../api/src/config.js) kräver JWT_SECRET från miljön. |
| 11 | Oanvänd PrimaryButton | Betald | Vi tog bort den med [React-klienten](https://github.com/Thebeatkicks/DevVuers/pull/96). |
| 12 | Olika knappmönster | Delvis | [Inloggningen](../client/src/views/LoginView.vue) använder fortfarande en vanlig knapp i stället för BaseButton. |

En senare skuld, S1, gäller extra databasfrågor per tur. För 50 turer minskade [DataLoader](../README.md#dataloader) antalet frågor från 139 till 4 i GraphQL. [REST-listan](../api/src/routes/tours.js) gör fortfarande separata frågor per tur.

## 2 Arkitekturen i dag

[Arkitekturskissen i README](../README.md#arkitektur) visar hur Vue-klienten, Express-API:et och databaserna hänger ihop i Azure Container Apps. När en inloggad användare öppnar [en tur](../client/src/views/TourDetail.vue) skickar nginx klientens REST-anrop vidare till API:et. [REST-rutten](../api/src/routes/tours.js) läser både turen och höjdprofilens mätpunkter från Postgres. För GraphQL-fältet `Tour.logs` hämtar [DataLoader](../api/src/graphql/loaders.js) i stället mätpunkterna från MongoDB. Redaktionella notiser kommer från Contentful och en separat Azure Function hanterar bildbearbetningen. Lokalt behåller Docker Compose data i volymer, medan staging fyller tomma databaser med testdata efter en kallstart. [GitHub Actions](../.github/workflows/ci.yml) kör tester, säkerhetskontroller och prestandamätningar. På `main` driftsätter pipelinen även i Azure och kontrollerar att `/api/health` visar rätt commit.

## 3 Tre beslut vi står för

### Vue med klientrendering

[Klientrendering](decisions/rendering.md) låter oss servera statiska filer via nginx. Besökaren får vänta på JavaScript, men i vår Lighthouse-körning visades startsidans största innehållselement efter 1,7 sekunder. Om guiderna behöver vara läsbara redan i det första HTML-svaret skulle vi pröva serverrendering för just de sidorna och mäta igen.

### MongoDB för mätpunkter och Postgres för relationer

När vi visar en höjdprofil behöver vi turens mätpunkter tillsammans. Därför läser GraphQL dem som ett dokument i [MongoDB](decisions/databas.md). Postgres behåller relationerna mellan användare, turer och guider. Vi hade kunnat samla punkterna i ett JSONB-fält i Postgres och sluppit drifta två databaser. I dag läser REST fortfarande loggar från Postgres, så vi behöver kontrollera att båda läsvägarna ger samma mätpunkter.

### Contentful för redaktionellt innehåll

Med [Contentful](decisions/cms.md) kan en redaktör publicera en varning om en avstängd bro utan att göra en pull request och vänta på driftsättning. Med Markdown i repot hade vi sluppit ett externt beroende. Nu behöver vi hantera cache och risken att en guide finns kvar i Postgres när redaktionen avpublicerar texten. Vi skulle ompröva valet om vi överskrider anropstaket trots cachen och nästa prisnivå blir för dyr.

## 4 Kända brister och vad vi hade gjort annorlunda

I [granskningen av kända brister](known-issues.md) dokumenterade vi bland annat att användaren behöver känna till registreringsadressen (KI-03), att bilduppladdningen bara sparar metadata (KI-08) och att testdata kan försvinna vid kallstart i staging (KI-09). Det sista accepterar vi för demonstrationsmiljön. För användardata i produktion behöver vi beständig lagring.

**Vår reflektion om KI-05.** I M8 valde vi att bara hålla åtkomsttoken i minnet för att undvika att den ligger kvar i webbläsarens localStorage. När vi testade i staging kunde vi navigera till Guider som inloggade, men efter F5 behövde vi logga in igen för att öppna Min sida. Vi accepterar det i den här versionen eftersom vanlig navigering och ny inloggning fungerar. Med dagens erfarenhet hade vi redan i M8 planerat för att återställa sessionen efter omladdning med en refresh-token i en HttpOnly-cookie. Det hade krävt att API:et kunde förnya och återkalla sessioner och att vi testade utloggning och skydd mot CSRF.

## 5 Kursmålen i repot

| Kursmål | Var det syns |
|---|---|
| Fullstack 10 · Planera och implementera datalagring med SQL och/eller NoSQL | [migrate-logs.js](../api/src/db/migrate-logs.js) – migrering och verifiering av turdokument |
| Fullstack 11 · Planera och implementera ett GraphQL-API | [schema.js](../api/src/graphql/schema.js) – typer, queries och mutationer |
| Fullstack 12 · Genomföra utveckling i TypeScript inom fullstackutveckling | [types.ts](../shared/src/types.ts) – gemensamma API-kontrakt |
| Fullstack 13 · Identifiera och tillämpa AI-verktyg säkert, etiskt och hållbart | [AI-granskning](ai-in-pipeline.md#våra-regler) med regler för datadelning, kontroll av fynd och oberoende mänsklig granskning |
| Fullstack 14 · Analysera och förebygga OWASP-sårbarheter genom säkra kodmönster | [security.md](security.md) – fynd, åtgärder och verifieringsbevis |
| Fullstack 15 · Tolka och anpassa AI-genererad kod i valt ramverk | [PR #151](https://github.com/Thebeatkicks/DevVuers/pull/151) – anpassad höjdprofil med tester och temafärger |
| Fullstack 16 · Genomföra routing och state management i valt ramverk | [PR #121](https://github.com/Thebeatkicks/DevVuers/pull/121) – session-store och skyddade rutter |
| Fullstack 17 · Genomföra utveckling av en webbtjänst i valt ramverk | [app.js](../api/src/app.js) – Express-app med REST och GraphQL |
| Fullstack 18 · Integrera och arbeta med headless CMS i fullstackprojekt | [contentful.js](../api/src/cms/contentful.js) – innehållshämtning och cache |

## 6 Bidrag per person

### Sheyma

- [PR #42](https://github.com/Thebeatkicks/DevVuers/pull/42): införde Pinia-stores, delade TypeScript-typer och grundvyer i klienten.
- [PR #106](https://github.com/Thebeatkicks/DevVuers/pull/106): implementerade Azure Function för bildbearbetning, API-koppling och staging-skript.
- [PR #129](https://github.com/Thebeatkicks/DevVuers/pull/129): optimerade klientens prestanda (gzip, lazy-loading, CLS) och införde Lighthouse CI i pipelinen.

Jag bidrog med att införa Pinia-stores, delade TypeScript-typer och grundvyer i Vue-klienten, implementera vår Azure Function för bildbearbetning med tillhörande API-koppling och staging-skript samt optimera klientens prestanda och införa Lighthouse CI med prestandabudget i pipelinen.

Ett tidigt val jag gjorde i PR [#42](https://github.com/Thebeatkicks/DevVuers/pull/42) var att redan där lägga grunden för inloggning (LoginView, api/auth.ts och session.ts) med tanken att kunna testa Pinia-storen vidare. Jag hann dock aldrig testa flödet fullt ut då, men strukturen blev en grund som vi kunde bygga vidare på när autentiseringen väl kopplades ihop i M8.

Det jag tar med mig från projektet är vikten av att mäta och räkna på kostnader inom både molntjänster och prestanda. Mycket av arbetet handlar om att se vad som faktiskt kostar mest, oavsett om det gäller drift i molnet eller JavaScript-vikt och laddtider i klienten, för att veta vad som verkligen behöver ändras. Ett tydligt exempel var när vi valde att köra vår Azure Function på Flex Consumption utan en *always-ready*-instans. Vi accepterade en kallstart på cirka 0,7 sekunder vid bilduppladdning. Det räckte för vår belastning, skyddade API:ets tråd och höll oss inom gratiskvoten. Det finns många olika typer av molntjänster och lösningar, så man måste välja genomtänkt utifrån projektets faktiska behov.

### Yasmin

- [PR #81](https://github.com/Thebeatkicks/DevVuers/pull/81): införde urql och codegen för startsida och turlista.
- [PR #130](https://github.com/Thebeatkicks/DevVuers/pull/130): dokumenterade CMS-beslutet.
- [PR #151](https://github.com/Thebeatkicks/DevVuers/pull/151): anpassade den AI-genererade höjdprofilen.

Jag införde urql och GraphQL Code Generator i repot för startsidan och turlistan, dokumenterade CMS-beslutet och skapade med hjälp av Claude en AI-genererad komponent som visar höjdprofil för varje tur.

Ett val jag vill lyfta är att använda Contentful för guidernas brödtext och notiserna, i stället för Markdown-filer i repot. Med Contentful kan redaktörerna själva ändra och publicera utan att kunna Git eller vänta på en deploy.

Jag har lärt mig att AI-genererad kod kan se färdig ut utan att passa in i projektet, särskilt när det gäller formatering. Jag lärde mig också att en innehållsmodell måste stämmas av mot koden, annars kan en redaktör ändra något utan att det syns på sajten.

### Ella

- [PR #80](https://github.com/Thebeatkicks/DevVuers/pull/80): införde DataLoader och mätning av databasfrågor.
- [PR #120](https://github.com/Thebeatkicks/DevVuers/pull/120): genomförde säkerhetsåtgärder i API:et, bland annat lösenordshashning och åtkomstkontroll.
- [PR #136](https://github.com/Thebeatkicks/DevVuers/pull/136): kompletterade prestandadokumentation och renderingsbeslut.

Jag införde DataLoader för att lösa N+1-problemet i GraphQL, stärkte säkerheten i API:et med lösenordshashning och åtkomstkontroll och dokumenterade besluten om prestanda och rendering.

Ett val jag vill lyfta är att skapa nya DataLoader-instanser i varje GraphQL-anrops kontext. Alternativet hade varit en gemensam uppsättning för hela servern, men då kunde gammal data ligga kvar i cachen och delas mellan användare.

Jag lärde mig att N+1-problem är lätta att missa, eftersom allt kan verka fungera även när API:et ställer onödigt många frågor. Genom att räkna databasfrågorna såg jag vilken skillnad DataLoader gjorde. Utan DataLoader hade antalet frågor fortsatt att öka med antalet turer.

### Henrik

- [PR #79](https://github.com/Thebeatkicks/DevVuers/pull/79): migrerade turloggar till MongoDB med verifiering.
- [PR #97](https://github.com/Thebeatkicks/DevVuers/pull/97): satte upp Azure-staging.
- [PR #123](https://github.com/Thebeatkicks/DevVuers/pull/123): införde säkerhetsskanning i pipelinen.

Jag satte upp vår stagingmiljö i Azure, kopplade ihop tjänsterna och kontrollerade att appen fungerade i molnet.

Jag valde att låta AI ge råd i kodgranskningen utan att kunna stoppa en merge. Jag känner stor respekt för AI:s styrkor och potentiella hot. Jag har arbetat för att ha en balanserad användning av AI i projektet.

Jag har fått bättre koll på skillnaden mellan att hyra en server, använda en färdig plattform och använda en färdig tjänst. I Azure Container Apps sköter leverantören mycket av miljön, medan vi ansvarar för appen och dess konfiguration. Det har varit väldigt spännande att få insikt i hur stort Azure Container Apps är och hur många funktioner som finns där. Jag har fått större respekt för arbetet med DevOps.
