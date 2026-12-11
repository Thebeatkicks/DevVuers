# Beslutsdokument: AI-granskningen i pipelinen

**Datum:** 2026-12-11  
**Status:** Dokumenterar den införda rådgivande granskningen i grupprepot; ansvar och omprövning nedan är Henriks förslag.  
**Beslut:** AI-granskningen lämnar förslag som en människa bedömer. Modellens bedömning får inte ensam stoppa eller godkänna merge, och workflowen ändrar inte koden automatiskt.

## Bakgrund

Gruppens CI kör lint, formatkontroll, tester, typkontroll, bygge, integration, säkerhet och prestandakontroller. AI-granskningen kompletterar dessa med kommentarer om ändringar i `client/src/` och `api/src/`; den ser inte hela repot. Underlaget är grupprepots [AI-workflow](https://github.com/Thebeatkicks/DevVuers/blob/6920342/.github/workflows/ai-review.yml) och [utvärdering](../ai-in-pipeline.md), inte den äldre kodbasen på denna loggbranch.

## Alternativ

Alternativet är en genomförbar jämförelse, inte ett påstående om en dokumenterad omröstning i teamet.

| | Infört val: rådgivande AI och mänsklig granskning | Alternativ: mänsklig granskning och befintlig CI utan AI |
|---|---|---|
| Befogenhet | Workflowen publicerar förslag. Människan bedömer dem; modellen ändrar inte kod. | Ingen automatisk AI-kommentar. CI och mänsklig granskning behålls. |
| Felaktiga förslag | Granskaren kontrollerar sammanhanget och kan avvisa förslaget med motivering. | Inga AI-falsklarm, men människan kan missa problem som AI hade uppmärksammat. |
| API-fel eller saknad nyckel | Hjälpskriptet lämnar ett fel-/överhoppningsmeddelande. `Granska` har `continue-on-error: true`; andra workflowsteg kan fortfarande misslyckas. | Inget beroende av en AI-tjänst. |
| Pris | API-anrop, Actions-körtid, underhåll och tid att bedöma kommentarer. | Ingen AI-kostnad; motsvarande extra granskning måste göras manuellt eller uteblir. |

## Motivering

I [PR #151](https://github.com/Thebeatkicks/DevVuers/pull/151#issuecomment-7559291120) påpekade AI:n textfärgens kontrast i `ElevationProfile.vue`. Färgen ändrades till projektets temavariabel i [aebc563](https://github.com/Thebeatkicks/DevVuers/commit/aebc563). Det visar en konkret nytta. I [PR #152](https://github.com/Thebeatkicks/DevVuers/pull/152#issuecomment-7587964295) behövde teamet däremot kontrollera en redan fungerande route och kopplingen mellan två stores; båda punkterna lämnades utan kodändring. Det visar både modellens begränsade sammanhang och priset i extra granskningsarbete.

Utvärderingen klassar fyra utvalda punkter som två träffar och två oavgjorda. Urvalet räcker inte för att ange generell träffsäkerhet. Vi har inte sammanställt faktisk kostnad per PR eller mänsklig granskningstid och hävdar därför ingen uppmätt tidsbesparing.

## Vad som hade fått oss att byta

Henriks förslag är att följa nästa tio granskade PR:ar och anteckna användbara ändringar, avvisade förslag och granskningstid. Om inga användbara ändringar tillkommer men kommentarerna fortsätter kräva arbete bör automatiken tas bort. Ett modellbyte kräver en ny utvärdering.

## Konsekvenser

Förslag till arbetsregel: PR-författaren undersöker AI-kommentarerna och dokumenterar åtgärd eller skäl att avstå; den mänskliga granskaren kontrollerar bedömningen före merge. Ett svar utan anmärkningar ersätter aldrig tester eller mänsklig granskning. Koddiffen skickas till en extern leverantör, vilket kräver fortsatt kontroll av vad diffen innehåller och vilka datavillkor som gäller.
