# Utpost: rapport

Teamrepo: [DevVuers](https://github.com/Thebeatkicks/DevVuers) · Skriven mot taggen `M12` (avstämning återstår) · I teamet: Sheyma, Yasmin, Ella och Henrik

> **Arbetsutkast 2026-12-11.** Underlaget är `main` vid `6920342`; M12 finns ännu inte. Stäm av fakta mot M12, fyll i alla **[FYLL I]** och ta bort denna ruta före inlämning. Var och en skriver sin egen kommentar i del 6. Kontrollera att slutversionen ryms på högst fyra utskrivna sidor.

## 1 Utpost före och efter

Numreringen nedan följer de tolv skuldposterna i [inventeringen vid M0](https://github.com/Thebeatkicks/DevVuers/blob/M0/docs/debt.md). Dagens [debt.md](debt.md) har kortats till åtta poster och numrerats om; några beskrivningar är ännu inte uppdaterade efter rättningarna. Status nedan bygger på koden i utkastets underlag.

| # | Skulden vi ärvde | Status (betald, delvis, kvar) | Var det syns (fil eller PR) |
|---|---|---|---|
| 1 | Lösenord lagrades i klartext | Betald: saltad scrypt-hashning | [password.js](../api/src/lib/password.js) |
| 2 | Registrering saknades i UI | Betald: registreringsvy och flöde | [RegisterView.vue](../client/src/views/RegisterView.vue) |
| 3 | Favicon saknades | Betald | [favicon.ico](../client/public/favicon.ico) |
| 4 | Deployment-instruktioner saknades | Betald | [pipeline.md](pipeline.md) |
| 5 | README angav fel startkommando | Betald | [README: lokal utveckling](../README.md#lokal-utveckling) |
| 6 | Sökparametrar byggdes manuellt | Betald i nya guidevyn: filtrering sker lokalt | [GuidesView.vue](../client/src/views/GuidesView.vue) |
| 7 | Databasuppgifter låg direkt i Compose | Delvis: miljökonfiguration finns, men lokala databasvärden är fortfarande hårdkodade | [compose.yaml](../compose.yaml) |
| 8 | Turlistans datahämtning hade avvikande React-struktur | Betald genom byte till Vue och urql | [ToursView.vue](../client/src/views/ToursView.vue) |
| 9 | Token sparades i localStorage | Betald: token finns i minnet; omladdning loggar ut | [token.ts](../client/src/lib/token.ts) |
| 10 | JWT-hemligheten var hårdkodad | Betald: miljövariabel och dokumenterad rotation | [README: hemligheter](../README.md#konfiguration-och-hemligheter-m6) |
| 11 | Oanvänd PrimaryButton i gamla klienten | Betald: gamla React-klienten borttagen | [PR #96](https://github.com/Thebeatkicks/DevVuers/pull/96) |
| 12 | Inkonsekventa knappmönster | Delvis: BaseButton finns, även separata knappar | [BaseButton.vue](../client/src/components/BaseButton.vue) |

Den senare tillagda N+1-skulden (nuvarande post 8 i debt.md) är **delvis betald**: GraphQL batchar via [DataLoader](../api/src/graphql/loaders.js), men [REST-listan](../api/src/routes/tours.js) gör fortfarande frågor per tur. README redovisar 139 → 4 databasfrågor för den uppmätta GraphQL-frågan med 50 turer.

**[FYLL I – teamet]** Bekräfta status mot M12 och stäm av skillnaderna mot skuldinventeringen.

## 2 Arkitekturen i dag

[Systemets struktur i README](../README.md#struktur). **[FYLL I – teamet]** Lägg in eller länka arkitekturskissen från README vid M12; någon skiss finns ännu inte i utkastets underlag.

Klienten är en Vue 3-SPA med Vue Router för navigering, Pinia för inloggat tillstånd och urql för GraphQL-frågor. Webbläsarens anrop går via nginx i containerdriften eller Vites proxy lokalt till Express-API:ets REST-rutter och GraphQL Yoga. GraphQL-resolvrarna använder loaders per anrop för att batcha relaterad data och undvika N+1-frågor. Postgres lagrar användare, guider, foton och turinformation, medan GraphQL läser migrerade mätpunkter från MongoDB; REST använder fortfarande Postgres för turloggar. Redaktionell brödtext och notiser hämtas från Contentful via API:ets CMS-modul, och bildbearbetningen anropas via Azure Functions. GitHub Actions kör kvalitet, integrationstester, säkerhetsskanning, prestandabudget och bygg samt bygger containerbilder; separat AI-granskning ger rådgivande kommentarer. Efter push till main publiceras bilder och deployjobben uppdaterar Azure, där stagingjobbet verifierar health-SHA och gör ett GraphQL-smoketest; konfigurationen finns i [ci.yml](../.github/workflows/ci.yml).

## 3 Tre beslut vi står för

### Vue-SPA med klientrendering

Vi behåller CSR med Vue och route-baserad koddelning, eftersom klienten kan byggas som statiska filer och våra uppmätta sidor klarar nuvarande prestandakrav. Alternativet SSR hade kunnat leverera innehåll redan i HTML-svaret men krävt serverrendering och hydrering. Priset för CSR är att innehållet väntar på JavaScript och att indexering kan kräva en annan lösning framöver. Se [renderingsbeslutet](decisions/rendering.md).

### MongoDB för inbäddade mätpunkter, Postgres för relationer

Vi valde en hybridmodell där turens mätpunkter kan läsas som ett dokument, medan relationell data stannar i Postgres. Alternativet var att behålla allt i Postgres med exempelvis JSONB och omskrivna frågor. Priset är två databaser, migrering och ansvar för konsistens mellan systemen. Beslutets målbild är bredare än dagens implementation: turinformationen och REST-loggarna finns fortfarande i Postgres. Se [databasbeslutet](decisions/databas.md) och [README:s aktuella datamodell](../README.md#datamodell-och-graphql).

### Contentful för redaktionellt innehåll

Vi valde Contentful för brödtext och notiser så att redaktörer kan publicera utan kodändring och deploy. Alternativet Markdown i repot hade krävt att redaktörerna arbetar med Git och pull requests. Priset är ett externt tjänsteberoende, cachehantering och dubbla publiceringstillstånd: en guide kan fortfarande listas från Postgres när dess text avpublicerats i CMS:et. Se [CMS-beslutet](decisions/cms.md).

**[FYLL I – teamet]** Läs igenom och justera motiveringarna så att alla kan förklara och försvara valen muntligt.

## 4 Kända brister och vad vi hade gjort annorlunda

**[FYLL I – teamet]** `docs/known-issues.md` saknas i underlaget. När M12-dokumentet finns, länka det här och stäm av följande brister mot det:

- Stagingdatabaserna saknar beständig volym och tomma databaser seedas vid start; se [README: i molnet](../README.md#i-molnet-m6).
- REST-listan har kvar N+1-frågor, och två datalager används parallellt för turer/loggar; se [tours.js](../api/src/routes/tours.js).
- Publicering i Contentful och Postgres synkas inte automatiskt, och notisers slugkoppling kan brytas; se [CMS-beslutet](decisions/cms.md).
- Omladdning loggar ut eftersom token bara ligger i minnet; se [token.ts](../client/src/lib/token.ts).

**[FYLL I – teamets reflektion, 3–5 meningar]** Vad vet ni nu som ni inte visste när ni valde? Vilket konkret val hade ni gjort annorlunda, och varför? Utgå gärna från en av bristerna ovan och beskriv vad alternativet hade kostat.

## 5 Kursmålen i repot

En fil eller en PR per rad.

| Kursmål | Var det syns |
|---|---|
| Fullstack 10 · Planera och implementera datalagring med SQL och/eller NoSQL | [migrate-logs.js](../api/src/db/migrate-logs.js): migrering och verifiering av turdokument |
| Fullstack 11 · Planera och implementera ett GraphQL-API | [schema.js](../api/src/graphql/schema.js): typer, queries och mutationer |
| Fullstack 12 · Genomföra utveckling i TypeScript inom fullstackutveckling | [types.ts](../shared/src/types.ts): gemensamma API-kontrakt |
| Fullstack 13 · Identifiera och tillämpa AI-verktyg säkert, etiskt och hållbart | [ai-in-pipeline.md](ai-in-pipeline.md): datadelning och utvärdering; teamets regler återstår |
| Fullstack 14 · Analysera och förebygga OWASP-sårbarheter genom säkra kodmönster | [security.md](security.md): fynd, åtgärder och verifieringsbevis |
| Fullstack 15 · Tolka och anpassa AI-genererad kod i valt ramverk | [PR #151](https://github.com/Thebeatkicks/DevVuers/pull/151): anpassad höjdprofil med tester och temafärger |
| Fullstack 16 · Genomföra routing och state management i valt ramverk | [PR #121](https://github.com/Thebeatkicks/DevVuers/pull/121): session-store och skyddade rutter |
| Fullstack 17 · Genomföra utveckling av en webbtjänst i valt ramverk | [app.js](../api/src/app.js): Express-app med REST och GraphQL |
| Fullstack 18 · Integrera och arbeta med headless CMS i fullstackprojekt | [contentful.js](../api/src/cms/contentful.js): innehållshämtning och cache |

## 6 Bidrag per person

PR-urvalet nedan bygger på PR-författare i GitHub och är ett förslag. Var och en bekräftar eller byter urvalet (tre till fem PR:ar) och skriver sitt eget stycke om sitt faktiska bidrag, inklusive eventuellt pararbete.

### Sheyma

- [PR #42](https://github.com/Thebeatkicks/DevVuers/pull/42): införde Pinia-stores.
- [PR #121](https://github.com/Thebeatkicks/DevVuers/pull/121): kopplade autentisering, session och routing i klienten.
- [PR #150](https://github.com/Thebeatkicks/DevVuers/pull/150): dokumenterade AI-granskning och datadelning.

**[FYLL I – Sheymas eget stycke]** Mitt konkreta bidrag, ett val jag gjorde och vad jag lärde mig.

### Yasmin

- [PR #81](https://github.com/Thebeatkicks/DevVuers/pull/81): införde urql och codegen för startsida och turlista.
- [PR #130](https://github.com/Thebeatkicks/DevVuers/pull/130): dokumenterade CMS-beslutet.
- [PR #151](https://github.com/Thebeatkicks/DevVuers/pull/151): anpassade den AI-genererade höjdprofilen.

Jag införde urql och GraphQL Code Generator i repot för startsidan och turlistan, dokumenterade CMS-beslutet och skapade med hjälp av Claude en AI genererad komponent som visar höjdprofil för varje tur. 

Ett val jag vill lyfta är att använda Contentful för guidernas brödtext och notiserna, i stället för Markdown-filer i repot. Med Contentful kan redaktörerna själva ändra och publicera utan att kunna Git eller vänta på en deploy. 

Jag har lärt mig att AI-genererad kod kan se färdig ut utan att passa in i projektet. Speciellt när det gäller formatering. Var tvungen att se till att jag kör . Jag lärde mig också att en innehållsmodell måste stämmas av mot koden, annars kan en redaktör ändra något utan att det syns på sajten.

### Ella

- [PR #80](https://github.com/Thebeatkicks/DevVuers/pull/80): införde DataLoader och mätning av databasfrågor.
- [PR #120](https://github.com/Thebeatkicks/DevVuers/pull/120): genomförde säkerhetsåtgärder i API:et, bland annat lösenordshashning och åtkomstkontroll.
- [PR #136](https://github.com/Thebeatkicks/DevVuers/pull/136): kompletterade prestandadokumentation och renderingsbeslut.

**[FYLL I – Ellas eget stycke]** Mitt konkreta bidrag, ett val jag gjorde och vad jag lärde mig.

### Henrik

- [PR #79](https://github.com/Thebeatkicks/DevVuers/pull/79): migrerade turloggar till MongoDB med verifiering.
- [PR #97](https://github.com/Thebeatkicks/DevVuers/pull/97): satte upp Azure-staging.
- [PR #123](https://github.com/Thebeatkicks/DevVuers/pull/123): införde säkerhetsskanning i pipelinen.

Jag har här bidragit med att hosta hela projektet i Azure. Jag har gjort alla kopplingar och sett till att det funkar live.

Ett konkret val jag gjorde var att besluta vad AI får och inte får göra. Jag känner stor respekt för AI:s styrkor och potentiella hot. Jag har arbetat för att ha en balanserad användning av AI i projektet. 

Jag har fått bättre koll på skillnaden mellan att hyra en server, använda en färdig plattform och använda en färdig tjänst. I Azure Container Apps sköter leverantören mycket av miljön, medan vi ansvarar för appen och dess konfiguration. Det har varit väldigt spännande att få insikt i hur stort Azure Container Apps är och hur mycket funktioner som finns där. Man får ny respekt för devOpsare
