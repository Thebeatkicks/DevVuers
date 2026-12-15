# Kända brister

**Granskningsutkast 14 december 2026 inför M12 den 15 december.** Henrik testade [Utpost i staging](https://utpost-staging.livelystone-51f31c82.swedencentral.azurecontainerapps.io/) som utloggad, medlem och redaktör på [6920342](https://github.com/Thebeatkicks/DevVuers/commit/6920342). [Ändringarna fram till M11](https://github.com/Thebeatkicks/DevVuers/compare/6920342...1763526) gäller bara AI-dokumentationen. Slutkontrollen på M12 återstår.

## Kritisk brist åtgärdad före M12

### KI-13 – Offentligt kända testuppgifter gav redaktörsbehörighet i staging

På version `6920342` kunde vi logga in som redaktör med de lokala testuppgifterna. Rollen får [ändra guider](../api/src/routes/guides.ts) och [radera andras turer](../api/src/routes/tours.js). Vi bedömde risken som kritisk eftersom obehöriga kunde påverka andras data. Vi raderade ingen tur. Undantaget för omseedning i KI-09 omfattar inte denna åtkomst.

[PR #165](https://github.com/Thebeatkicks/DevVuers/pull/165) behöll lokal seedning och separerade stagingkontonas lösenord. [Deployen](https://github.com/Thebeatkicks/DevVuers/actions/runs/49349747003) lyckades och `/api/health` bekräftade [3846a8f](https://github.com/Thebeatkicks/DevVuers/commit/3846a8f).

**Manuellt omtest i staging den 14 december 2026.** Henrik fick avslag med det gamla lösenordet för både redaktör och medlem. Båda kunde logga in med sina nya lösenord. Redaktören kunde aktivera förhandsgranskning av utkast utan synligt fel. Kryssrutan saknades för medlemmen och för ett nyregistrerat konto. Registrering, automatisk inloggning, utloggning och ny inloggning fungerade.

**Kontroll av nyckelbytet.** Azure visade att API:t på revision `utpost-staging--sha-3846a8f` använde `jwt-secret-v2` för `JWT_SECRET`, enligt [deployjobbet](https://github.com/Thebeatkicks/DevVuers/blob/3846a8f/.github/workflows/ci.yml#L276-L299). [REST](../api/src/lib/auth.js) och [GraphQL](../api/src/graphql/server.js) verifierar token med den aktuella nyckeln. I ett lokalt test med två tillfälliga nycklar och simulerat CMS-svar godkändes en redaktörstoken före bytet. Efter bytet nekades samma token av REST (`401`) och vid förhandsgranskning i GraphQL (`FORBIDDEN`). En ny token fungerade i båda fallen.

**Begränsning i omtestet för [#164](https://github.com/Thebeatkicks/DevVuers/issues/164).** Vi kunde inte manuellt verifiera att en pågående session från före deployen nekades i staging. Ingen flik med en sådan session fanns kvar. Inloggningsförsöken med det gamla lösenordet testade bara nya inloggningar.

## Kända brister som bedöms kunna följa med till v1.0

Vi bedömer varje rad utifrån åtkomst till appen, fungerande inloggning, dataförlust och kända öppna sårbarheter. Samtliga rader i tabellen bedöms som icke-kritiska.

| # | Brist | Var den syns | Påverkan | Varför den inte stoppar `v1.0` | Issue |
|---|---|---|---|---|---|
| KI-01 | Menyn blandar svenska och engelska. ”Logga in” radbryts även på bred skärm. | [Huvudmenyn](../client/src/components/AppHeader.vue) | Besökare möter olika språk när de navigerar. | Länkarna gick att läsa och använda i de testade flödena. | [#155] |
| KI-02 | Varningen om Storforsbron visas efter angivet slutdatum 30 november. | Startsidan, notis `utpost-notis-1` | Besökare kan uppfatta en gammal omväg som aktuell. | Det gäller demonstrationsinnehåll. GraphQL returnerade notisen som publicerad. Redaktionen behöver bekräfta aktualiteten. | [#155] |
| KI-03 | Inloggningssidan saknar länk till registrering. | [Logga in](../client/src/views/LoginView.vue) | Nya användare behöver känna till adressen `/register`. | Registrering via direktlänken, automatisk inloggning och senare inloggning fungerade. Berör M0-skuld 2. | [#155] |
| KI-04 | Två rubriker och kontouppgifter flyter ihop på bred skärm. | [Min sida](../client/src/views/ProfileView.vue) | Inloggade får svårt att överblicka sin profil. | Uppgifterna gick att läsa och utloggningen fungerade. | [#155] |
| KI-05 | F5 avslutar den lokala sessionen. | Logga in, gå till Guides och ladda om. Se [M8-beslutet](security.md). | Användaren måste logga in igen för att öppna skyddade vyer. | Token finns bara i minnet. Vanlig navigering behöll sessionen och ny inloggning fungerade. Berör M0-skuld 9. | [#155] |
| KI-06 | Stora Hällstigen 40 saknade fördjupande text. | [Guidens detaljsida](../client/src/views/GuideDetailView.vue) | Besökaren får bara samma grunduppgifter som i listan. | Grunduppgifterna stämde. API-loggen visade noll publicerade guider från Contentful vid testet. | [#155] |
| KI-07 | Filväljaren visas även när användaren saknar rätt att lägga till en bild. | [Turdetalj](../client/src/views/TourDetail.vue), välj fil på någon annans tur som medlem. | Användaren får beskedet ”inte din tur” först efter filvalet. | [API:t](../api/src/routes/photos.js) nekade försöket. Tur 188 hade fortfarande noll bildposter. | [#155] |
| KI-08 | ”Ladda upp bild” sparar bara filnamn, mått och turkoppling. | [Filväljaren](../client/src/views/PhotoUpload.vue) och [bildfunktionen](../functions/src/image.js) | Användaren ser ett antal i turlistan men kan inte öppna fotona. | Enligt [M7 #103](https://github.com/Thebeatkicks/DevVuers/issues/103) stannar filen i webbläsaren. Funktionen bearbetar en platshållare. Två registreringar gav två databasrader och räknaren 2. | [#155] |
| KI-09 | Testdata försvinner när staging skalar ned till noll och startar med tomma databaser. | [Hostingbeslut](decisions/hosting.md), [staging](../infra/azure/staging.yaml) och [uppstart](../api/src/boot.js) | Konton, turer och bildposter kan behöva återskapas mellan passen. | M12 tillåter det dokumenterade stagingvalet. Tillfällig lagring håller nere kostnaden. Undantaget gäller bara denna återställning. | [#155] |
| KI-10 | Trivy-regeln DS-0002 är undantagen i hela repot för nginx. | [Undantag](../.trivyignore) och [klientimage](../client/Dockerfile) | En framtida ändring av processanvändare kan undgå just denna regel. | nginx använder begränsade arbetsprocesser enligt konfigurationens dokumentation. [CI](../.github/workflows/ci.yml) kontrollerar API:ets användar-ID separat. Den kontrollen passerade på M11. | [#155] |
| KI-12 | Startsidan saknar COOP, COEP och CORP. | Öppna startsidan i staging och kontrollera dokumentets svarshuvuden i webbläsarens nätverksflik. Se [ZAP-rapporten](https://github.com/Thebeatkicks/DevVuers/actions/runs/49376929159) och [regel 90004](../.zap/rules.tsv). | Webbläsaren har svagare skydd för hur fönster från olika ursprung samverkar och hur resurser bäddas in mellan webbplatser. | **Ej kritisk.** Vi accepterar den låga risken för v1.0 av skälen nedan. | [#155] |
| KI-14 | Datumet i notisen om Storforsbron saknar synlig fetstil. | Inspektera ”30 november” på startsidan. Elementet `<strong>` har beräknad `font-weight: 400`. | Läsare kan missa att redaktionen betonat datumet. | Datumet går att läsa och HTML-markeringen finns kvar. Den [globala regeln](https://github.com/Thebeatkicks/DevVuers/blob/6920342/client/src/assets/base.css#L53-L59) satte redan före KI-11 normal teckenvikt på alla element. Vi bedömer detta som en befintlig, icke-kritisk visuell brist. | [#155] |
| KI-15 | Sju utvecklingspaket har medelhöga audit-fynd via `glob` och `minimatch`. | Kör `npm audit` och `npm audit --omit=dev` i repots rot på [fbae089](https://github.com/Thebeatkicks/DevVuers/commit/fbae089). | Vissa filmönster kan belasta utvecklingsmiljön och CI eller ge fel filurval. | Produktionsauditen gav noll fynd. Vi hittade inget flöde där en besökare styr filmönstren. Vi accepterar den kvarvarande risken inför v1.0 enligt bedömningen nedan. | [#155] |
| KI-16 | Webbläsarfliken visar Vue/Vites standardikon och sidtiteln `Vite App`. | [index.html](../client/index.html) och [favicon.ico](../client/public/favicon.ico) | Besökaren ser en standardikon och fel sidtitel i webbläsarfliken. | Påverkar inte funktionalitet, säkerhet eller data. Kosmetisk brist; berör M0-skuld 3. | [#157] |
| KI-17 | Inloggningsknappen använder vanlig `<button>` i stället för `BaseButton.vue`. | [Logga in](../client/src/views/LoginView.vue) (rad 58) | Knappens utseende avviker från övriga knappar som använder [BaseButton](../client/src/components/BaseButton.vue). | Inloggningsknappen fungerar som väntat. Ren UI-inkonsekvens; berör M0-skuld 12. | [#157] |

### KI-12 – Beslut om isolering mellan webbplatser

Den 14 december 2026 saknade stagingens startsida samtliga tre svarshuvuden. ZAP bedömer [COOP](https://www.zaproxy.org/docs/alerts/90004-3/) (isolering av fönster), [COEP](https://www.zaproxy.org/docs/alerts/90004-2/) (inbäddning av externa resurser) och [CORP](https://www.zaproxy.org/docs/alerts/90004-1/) (andra webbplatsers användning av våra resurser) som låg risk i dessa fynd.

Klienten hämtar sina byggda filer och anropar API och GraphQL via [samma ursprung](../client/nginx.conf.template). [API:t hämtar innehållet från Contentful](../api/src/cms/contentful.js). Inloggningen sker i samma fönster. Vi hittade ingen konkret sårbarhet kopplad till de saknade svarshuvudena i de granskade flödena. Därför behåller vi undantaget för regel 90004 inför v1.0. Ompröva beslutet inför produktionssättning eller om vi börjar bädda in externa resurser, låter andra webbplatser bädda in våra resurser eller inför inloggning i ett separat fönster.

## KI-11 – Åtgärdad och verifierad i staging

[ZAP i M11](https://github.com/Thebeatkicks/DevVuers/actions/runs/49251002499/job/151520747731) varnade för att [CSP](../client/security-headers.conf) tillät inline-stilar. Det försvagade skyddet mot oönskad CSS. [RichText](../client/src/components/RichText.vue) använder HTML-element för formatering. [PR #167](https://github.com/Thebeatkicks/DevVuers/pull/167) tog bort undantaget utan att ändra [ZAP-regelns nivå](../.zap/rules.tsv). Lokalt blockerade Chrome ett avsiktligt test med ett style-attribut. [ZAP på PR-grenen](https://github.com/Thebeatkicks/DevVuers/actions/runs/49376929159/job/151964744770) godkände regel 10055 och rapporterade noll varningar.

**Omtest i staging den 14 december 2026.** Efter [deploy av aae83a7](https://github.com/Thebeatkicks/DevVuers/actions/runs/49385015636) skickade startsidan `style-src 'self'`. Henrik kontrollerade följande för [#155] med webbläsarkonsolen öppen.

- Efter hård omladdning visades båda notiserna med sina färgmarkeringar samt populära guider. Den befintliga avvikelsen i datumets fetstil följs separat i KI-14.
- Guidekorten behöll sin layout. Sökningen fungerade och en detaljsida visade titel, landskap, svårighetsgrad och längd.
- Konsolen förblev tom på startsidan och under hela guideflödet. Inga CSP-fel observerades.

Vid en ny kontroll efter [deploy av fbae089](https://github.com/Thebeatkicks/DevVuers/actions/runs/49388153397) matchade `/api/health` senaste main och både Postgres och MongoDB svarade med `ok: true`. Startsidan skickade fortfarande `style-src 'self'`.

## KI-15 – Bedömning av utvecklingsberoenden

Klientens och API:ets tester använder Vitest lokalt och i CI. Vitest 3.2.7 drog in Tinypool 1.1.1. I [PR #168](https://github.com/Thebeatkicks/DevVuers/pull/168) uppdaterades båda till Vitest 4.1.12 och Tinypool försvann ur beroendeträdet. På [6a8a81f](https://github.com/Thebeatkicks/DevVuers/commit/6a8a81ff023898f72d541c7147e4265529f56798) passerade 39 klienttester och 46 API-tester både lokalt och i [CI](https://github.com/Thebeatkicks/DevVuers/actions/runs/49386376780).

Den 14 december 2026 rapporterade `npm audit` två kritiska och åtta medelhöga fynd före uppdateringen. På [fbae089](https://github.com/Thebeatkicks/DevVuers/blob/fbae089/package-lock.json) återstod sju medelhöga fynd. Fem av de sju paketen rapporteras på grund av sina beroenden. `npm audit --omit=dev` gav noll fynd både före och efter uppdateringen.

- **Kodgenerering.** Vid typkontrollen använder `@graphql-codegen/cli` paketet `graphql-config`, som i sin tur använder `minimatch`. [Konfigurationen](../client/codegen.ts) anger fasta sökmönster för Vue- och TypeScript-filer.
- **Klienttester.** Vue Testing Library använder `@vue/test-utils`. Via `js-beautify` följer `glob` och `editorconfig` med. Båda beror på `minimatch`. Vi hittade ingen direkt användning av formateringsverktygets kommandoradsgränssnitt i projektets tester.

Säkerhetsråden beskriver hur `glob` kan ge [hög processorbelastning](https://github.com/advisories/GHSA-qxr8-q827-836c) eller [missa undantagna filer](https://github.com/advisories/GHSA-c6wh-w8c3-cv3g). För `minimatch` gäller fynden [resursförbrukning](https://github.com/advisories/GHSA-g3hv-75wg-m249) och [felaktig mönstermatchning](https://github.com/advisories/GHSA-c859-jr93-m5j4).

[API-imagen](../api/Dockerfile) utelämnar utvecklingsberoenden och [klienten](../client/Dockerfile) levererar byggda filer. Risken gäller främst utveckling och CI. I en separat kopia av projektets paketfiler lämnade `npm audit fix --package-lock-only --ignore-scripts` samtliga sju fynd kvar. Ompröva beslutet när kompatibla uppdateringar finns eller innan verktygen får behandla användarstyrda filmönster.

## Granskning av ZAP-undantag

[Säkerhetsjobbet på fbae089](https://github.com/Thebeatkicks/DevVuers/actions/runs/49388153397/job/152004740332) rapporterade 66 godkända regeltyper, 0 varningar, 0 blockerande fynd och 5 ignorerade regeltyper. [Regelfilen](../.zap/rules.tsv) innehåller åtta IGNORE-regler. Tabellen gäller de fem som gav träff i [körningens rapport](https://github.com/Thebeatkicks/DevVuers/actions/runs/49388153397).

| Regel | Vad vi kontrollerade | Bedömning för v1.0 |
|---|---|---|
| 10049 | ZAP markerade startsidan, en CSS-fil, webbplatsikonen, `/robots.txt` och `/sitemap.xml`. | Träffarna gällde publika resurser. [Nginx](../client/nginx.conf.template) anger `no-store` för API och GraphQL. Granska igen om personlig information byggs in i sidans HTML. |
| 10094 | I byggartefakten `dist` matchade ZAP en del av sökvägen `assets/GuideDetailView-BOTGI0DQ.js` i Vites fillista i `index-D8S1e20m.js`. | Den markerade texten är en filreferens. Nya träffar behöver bedömas separat. |
| 10109 | ZAP identifierade en JavaScript-driven applikation. | Den automatiska skanningen kan missa vyer. Vi kompletterade med manuella flöden i staging som utloggad, medlem och redaktör. |
| 90004 | Tre svarshuvuden för isolering mellan webbplatser saknas. | Se bedömningen och villkoren för omprövning under KI-12. |
| 90005 | Rapporten avser saknade `Sec-Fetch-*` i skannerns anrop. | Dessa fält skickas av klienten. En ändring av appens svarshuvuden skulle inte lägga till dem i anropen. |

## Underlag och slutkontroll

- På den testade versionen svarade både Postgres och MongoDB i `/api/health`. Fel lösenord nekades och ett besök på profilen efter utloggning ledde till inloggningssidan.
- För tur 188 visade Postgres två bildposter (244 och 245) efter två godkända försök. Båda anropen gav fyra variantsignaturer. API-tiderna var 1 280 ms respektive 195 ms. Kallstartsmarkeringen gällde bildfunktionen. Vi har inte tvingat fram en återställning av databaserna.
- [x] Stäm av användarsynliga restskulder med Sheyma mot [M0-inventeringen](https://github.com/Thebeatkicks/DevVuers/blob/M0/docs/debt.md) och [#157](https://github.com/Thebeatkicks/DevVuers/issues/157) *(avstämd 2026-12-15: M0 #2 = KI-03, M0 #9 = KI-05, M0 #3 = KI-16, M0 #12 = KI-17)*.
- [x] KI-11 verifierad på startsidan och i guideflödet efter [#167](https://github.com/Thebeatkicks/DevVuers/pull/167).
- [x] Granska den dokumenterade testbegränsningen för KI-13 innan [#164](https://github.com/Thebeatkicks/DevVuers/issues/164) stängs *(granskad av Sheyma 2026-12-15, se nedan)*.
- [ ] Kontrollera [driftsatt SHA](https://utpost-staging.livelystone-51f31c82.swedencentral.azurecontainerapps.io/api/health) mot leveransversionen och gå igenom berörda flöden tillsammans.
- [x] Låt någon annan än författaren förklara varför exempelvis KI-05 kan följa med till v1.0. Anteckna granskare och datum *(Sheyma, 2026-12-15 – motivering för KI-01 nedan)*.

### Oberoende granskning (Sheyma, 2026-12-15)

- **Varför KI-01 kan följa med till `v1.0`:** Att huvudmenyn blandar svenska och engelska (och att ”Logga in” radbryts) påverkar inte applikationens funktionalitet, inloggning eller datasäkerhet — alla navigeringslänkar fungerar och går att använda. Bristen är i stället en UI- och tillgänglighetsfråga och utgör därför inte ett blockerande fel för `v1.0`, utan kan åtgärdas efter leverans.
- **Kontroll av bedömningen för KI-13:** Kodgranskning av [seed-passwords.js](../api/src/db/seed-passwords.js), [auth.js](../api/src/lib/auth.js) och [server.js](../api/src/graphql/server.js) bekräftar att Azure-miljön kräver två separata staginglösenord på minst 24 tecken samt att både REST och GraphQL enbart verifierar tokens mot aktuell `JWT_SECRET` (med en timmes giltighetstid). Tillsammans med verifierad `jwt-secret-v2` på staging-revisionen `utpost-staging--sha-3846a8f`, manuellt omtest av inloggning och det lokala nyckelbytestestet (`401`/`FORBIDDEN`) är den dokumenterade testbegränsningen (ingen gammal öppen staging-flik kvar) rimlig och bedömningen tillräcklig för att stänga [#164](https://github.com/Thebeatkicks/DevVuers/issues/164).
- **Avstämning av användarsynliga M0-restskulder ([#157](https://github.com/Thebeatkicks/DevVuers/issues/157)):** Av de fyra användarsynliga posterna från M0-avstämningen var M0-skuld 2 (`KI-03`) och M0-skuld 9 (`KI-05`) redan med i tabellen; M0-skuld 3 (`KI-16`) och M0-skuld 12 (`KI-17`) har nu lagts till som icke-kritiska rader. Övriga kvarvarande M0-/senare delskulder (M0 #7 i `compose.yaml` och S1 i REST `GET /api/tours`) är interna kod-/infra-skulder utan direkt synlighet i UI:t.

## Lagat efter `M12`

| Brist | PR | Commit som kör i molnet |
|---|---|---|

## Vad vi hade gjort med två veckor till

1. Länka till registrering från inloggningssidan och verifiera att en ny besökare kan skapa konto utan direktlänk.
2. Förklara vad bildfunktionen sparar före filvalet och visa den bara för den som får använda den.
3. Städa upp UI- och tillgänglighetsbristerna i klienten: konsekvent svenska och radbrytning i menyn (`KI-01`), profilsidans layout (`KI-04`), synlig fetstil i notiser (`KI-14`), egen favicon och sidtitel (`KI-16`) samt `BaseButton` på inloggningssidan (`KI-17`).
4. Införa refresh-token i en `httpOnly`-cookie så att sessionen överlever sidomladdning (`KI-05`) och åtgärda kvarvarande N+1-frågor i REST-endpointen `GET /api/tours` (S1 i `docs/debt.md`).

[#155]: https://github.com/Thebeatkicks/DevVuers/issues/155
[#157]: https://github.com/Thebeatkicks/DevVuers/issues/157
