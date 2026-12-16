# AI-granskning i Utpost

13 december 2026

## Bakgrund

En annan teammedlem granskar om lösningen uppfyller kraven och fungerar i sitt sammanhang. [CI](../../.github/workflows/ci.yml) kontrollerar bland annat kodstil, typer, bygge, tester, säkerhet och prestandabudget.

## Beslut

[AI-jobbet](../../.github/workflows/ai-review.yml) får kommentera ändringar i klientens och API:ets källkod på interna PR:ar. Modellen får varken ändra kod eller avgöra om en PR får mergas. Kraven på mänskligt godkännande och grön CI gäller även om AI-tjänsten är nere eller nyckeln saknas.

**Ändrat beslut:** AI:s roll begränsades till en rådgivande kommentar.
Det ursprungliga alternativet att låta AI-fynd blockera merge ersattes av
mänsklig granskning plus befintlig CI.

## Motivering

I [utvärderingen](../ai-in-pipeline.md#utvärderingen) bedömde vi två av fyra punkter som träffar och två som oavgjorda. I #151 hittade modellen låg textkontrast och en risk med långa GPS-loggar. Vi ändrade färgerna men accepterade risken för våra nuvarande datamängder. I #152 behövde vi läsa routern och en store utanför diffen för att bedöma förslagen. Modellen missade dessutom GPS-risken vid senare körningar av #151.

## Alternativ

Vi valde bort att låta AI-fynd blockera merge. Då skulle en obekräftad varning eller ett tjänsteavbrott kunna försena även en korrekt rättning. Båda alternativen kostar API-anrop och granskningstid. Med rådgivande kommentarer kan vi fortsätta granska medan vi väntar på svaret.

## Konsekvenser

PR-författaren besvarar fynd med en ändring eller en motivering. En annan granskare kontrollerar själv berörda flöden och behörigheter enligt [våra regler](../ai-in-pipeline.md#våra-regler).

## Vad som hade fått oss att byta

Vi omprövar en blockerande kontroll för en viss feltyp om modellen hittar alla tio kända exempel i ett testunderlag och inte ger något falsklarm på tio korrekta motexempel. Vi upprepar provet tre gånger för att mäta variationen mellan körningar.
