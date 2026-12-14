# Kända brister

**Granskningsutkast 14 december 2026 inför M12 den 15 december.** Henrik testade [Utpost i staging](https://utpost-staging.livelystone-51f31c82.swedencentral.azurecontainerapps.io/) som utloggad, medlem och redaktör på [6920342](https://github.com/Thebeatkicks/DevVuers/commit/6920342). [Ändringarna fram till M11](https://github.com/Thebeatkicks/DevVuers/compare/6920342...1763526) gäller bara AI-dokumentationen. Slutkontrollen på M12 återstår.

## Måste hanteras före M12

**KI-13 – Offentligt kända inloggningsuppgifter ger redaktörsbehörighet i staging.** Vi kunde logga in med det fördefinierade redaktörskontot. Rollen får enligt API:t ändra guider och radera andra användares turer. Vi har inte utfört någon sådan radering. Den som känner till testuppgifterna kan därmed påverka andra användares data. Vi bedömer detta som en kritisk behörighetsrisk. Undantaget för avsiktlig omseedning i KI-09 omfattar inte denna åtkomst.

Behåll genererade testdata och lokal seedning. Hantera stagingkontonas åtkomst separat, byt exponerade inloggningsuppgifter och verifiera att de gamla inte längre fungerar. Vi följer upp risken i [#164](https://github.com/Thebeatkicks/DevVuers/issues/164). [PR #165](https://github.com/Thebeatkicks/DevVuers/pull/165) separerar stagingkontonas lösenord från de lokala och byter signeringsnyckel. Efter granskning, merge och deploy återstår att verifiera att gamla inloggningsuppgifter och sessioner nekas och att demokontona får rätt roller i staging. Se [seedningen](../api/src/db/seed.js), [guidebehörigheten](../api/src/routes/guides.ts) och [turbehörigheten](../api/src/routes/tours.js).

## Kända brister som bedöms kunna följa med till v1.0

Vi bedömer varje rad utifrån åtkomst till appen, fungerande inloggning, dataförlust och kända öppna sårbarheter. Säkerhetsfrågor som återstår att avgöra står separat nedan.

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

## Återstår att bedöma

[ZAP i M11](https://github.com/Thebeatkicks/DevVuers/actions/runs/49251002499/job/151520747731) granskade appen lokalt i CI. Resultatet var 65 godkända regeltyper, en varning, fem ignorerade regeltyper och inga blockerande fynd. [Regelfilen](../.zap/rules.tsv) anger vad som påverkar jobbet.

| # | Observation | Påverkan och återstående kontroll | Issue |
|---|---|---|---|
| KI-11 | [CSP](../client/security-headers.conf) tillåter inline-stilar. ZAP 10055 gav en varning. | Policyn tillåter fler stilar än vad [CMS-vyn](../client/src/components/RichText.vue) verkar behöva. Kontrollera om redaktionellt innehåll fortfarande kräver undantaget och motivera eller ta bort det. | [#155] |
| KI-12 | ZAP 90004 rapporterade saknade eller ogiltiga COOP-, COEP- och CORP-headers. | Webbläsaren får svagare begränsningar för samspel mellan olika ursprung. Bedöm behovet för appens fönster och resurser. Att reglerna låg utanför M8 räcker inte som motivering. | [#155] |

## Underlag och slutkontroll

- På den testade versionen svarade både Postgres och MongoDB i `/api/health`. Fel lösenord nekades och ett besök på profilen efter utloggning ledde till inloggningssidan.
- För tur 188 visade Postgres två bildposter (244 och 245) efter två godkända försök. Båda anropen gav fyra variantsignaturer. API-tiderna var 1 280 ms respektive 195 ms. Kallstartsmarkeringen gällde bildfunktionen. Vi har inte tvingat fram en återställning av databaserna.
- [ ] Stäm av användarsynliga restskulder med Sheyma mot [M0-inventeringen](https://github.com/Thebeatkicks/DevVuers/blob/M0/docs/debt.md) och [#157](https://github.com/Thebeatkicks/DevVuers/issues/157).
- [ ] Slutför KI-11–13. Länka rättningar och omtest för varje kritisk brist innan M12 taggas.
- [ ] Kontrollera [driftsatt SHA](https://utpost-staging.livelystone-51f31c82.swedencentral.azurecontainerapps.io/api/health) mot leveransversionen och gå igenom berörda flöden tillsammans.
- [ ] Låt någon annan än författaren förklara varför exempelvis KI-05 kan följa med till v1.0. Anteckna granskare och datum.

## Lagat efter `M12`

| Brist | PR | Commit som kör i molnet |
|---|---|---|

## Vad vi hade gjort med två veckor till

1. Länka till registrering från inloggningssidan och verifiera att en ny besökare kan skapa konto utan direktlänk.
2. Förklara vad bildfunktionen sparar före filvalet och visa den bara för den som får använda den.

[#155]: https://github.com/Thebeatkicks/DevVuers/issues/155
