## Beslut
Jag har valt AI-granskning och de besluten kring det som mitt fokus. AI-Granskningen får lämna förbättringsförslag men inte själv stoppa en merge. Detta för att modellen kan hitta problem som vi missat men också saknar vissa sammanhang som behövs för att bedöma hela lösningen.

## Vad den stoppar och vad den släpper igenom
Den stoppar inte merge automatiskt. Den uppmärksammar bara problem som vi sedan granskar och ev. rättar innan vi klickar merge. 
T.ex i PR #151 så hittade AI:n en hårdkodad textfärg som inte funkade med vit bakgrund. Så vi bytte den i commit aebc563. 

Röd körning: AI:n gör inget rött utan rådgiver bara. Beviset är AI-kommentaren i PR #151 och ändringen av färgerna.

## Alternativet vi valde bort

Här finns två vägar att gå. Det ena är att helt välja bort AI och enbart förlita sig på mänsklig granskning. Detta för att inte bli förslappad och förlita sig förmkt på ai. Det andra är att ge AI:n ännu mer befogenheter t.ex som att merga om den inte hittar några fel. Vilket kan bli svårt att kontrollera och kan leda till stora problem. 

## Priset

Priset är kostnaden för API, tiden för Actions/pipeline samt att man slappnar av som utvecklare och låter AI ta över. 
AI:n kan flagga saker som inte är ett problem vilket då också leder till extra granskningstid. 

## Vad som hade fått mig att byta
Om AI:n kostar mer än den smakar. T.ex att vi inte får något användbart eller den flaggar saker som inte är relevanta. 

## Dokumentationen jag läste

Denna fråga var jag tvungen att ta hjälp med. AI föreslog denna länk. 

[GitHub Actions – continue-on-error för ett steg](https://docs.github.com/en/actions/reference/workflows-and-actions/workflow-syntax#jobsjob_idstepscontinue-on-error)

Jag kollade igenom dokumentationen kring Github Actions och continue on error. När den är true så får jobbet passera trots att det aktuella steget misslyckades. Det betyder att AI-steget inte blockerar merges.

Den säger inget om att kommentarerna är korrekta eller inte. 

## Underskrift
Henrik Martini, 2026-12-11

Jag har skrivit det här själv och kan försvara det muntligt.