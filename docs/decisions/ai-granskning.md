# Beslutsdokument: AI-granskningen i pipelinen

*Ett av teamets beslutsdokument. Skrivs i M11. Högst en sida. Frågan är vilken ställning AI-granskningen har i er pipeline: ett förslag som en människa läser, eller en kontroll som kan stoppa en merge.*

**Datum:** 08-12-1026
**Beslut:** *(en eller två meningar: vad får AI-steget göra, och vad får det inte göra?)* Vi har valt att 

## Bakgrund
*Vad granskas av en människa i ert team i dag, 
och vad fångar pipelinen redan med tester, lint, typkontroll, säkerhetsskanning och prestandabudget? Två meningar.*

Före merge till `main` kräver varje pull ruquest minst ett godkännande av en annan teammedlem, som granskar bland annat att lösningen gör rätt sak, att koden följer projektets struktur, att logiken och manuella flöden fungerar som tänkt samt att dokumentation uppdateras. Pipelinen i `.github/workflows/ci.yml` fångar redan stil-, typ-, bygg- och testfel via jobben Kvalitet, Bygg, Image och Integration (klienttester, API-konfigurationstester och integrationstester mot Postgres och MongoDB). Dessutom stoppar jobben Säkerhet och Prestanda sårbara beroenden, exponerade hemligheter, felkonfigurerade containrar, saknade säkerhetsheaders (ZAP) samt överskriden prestandabudget i Lighthouse (totalvikt, JavaScript-storlek och CLS).

## Alternativ
*Det ni valde och ett alternativ ni valde bort.*

| | Det vi valde | Det vi valde bort |
|---|---|---|
| Vad steget får göra (kommentera, stoppa en merge, ändra kod) | | |
| Vad som händer när modellen har fel | | |
| Vad som händer när tjänsten ligger nere eller nyckeln tar slut | | |
| Vad det kostar oss (pengar, väntetid, uppmärksamhet) | | |

## Motivering
*Varför räcker valet för Utpost just nu? Använd er egen utvärdering i `docs/ai-in-pipeline.md`: hur ofta hade granskningen rätt?*

## Vad som hade fått oss att byta
*En eller två konkreta saker: en träffsäkerhet ni har mätt, en sorts fel den aldrig missar, en händelse.*

## Konsekvenser
*Vem läser kommentaren? Vad betyder valet för vad en mänsklig granskare måste göra själv?*
