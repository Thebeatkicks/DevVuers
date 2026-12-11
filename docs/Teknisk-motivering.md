# Teknisk motivering: Prestanda

## Beslut
Jobbet Prestanda får stoppa en merge på varje PR om totalvikten, JavaScript-storleken eller layoutskiftet (CLS) spräcker budgeten i `lighthouserc.json`, medan laddtiden (LCP) bara får varna.

## Vad den stoppar och vad den släpper igenom
I `lighthouserc.json` finns satta gränser för JavaScript-storlek (70 000 bytes), totalvikt (80 000 bytes), CLS (0,06) och LCP (2 000 ms). Pull request #129 stoppades av jobbet eftersom JavaScript-storleken låg på cirka 148 kB innan vi lade till gzip och `min-height` på redaktionsnotiserna.

Röd körning: https://github.com/Thebeatkicks/DevVuers/actions/runs/46011079340

Det kontrollen inte ser är andra sidor och inloggade vyer. Skriptet `scripts/perf.mjs` mäter bara tre publika sidor (startsidan `/`, en guide och `/turer/1`), inte inloggade sidor eller interaktioner efter sidladdning. Dessutom stänger `onlyCategories: ["performance"]` i `lighthouserc.json` av övriga Lighthouse-kategorier, som tillgänglighet och SEO, och eftersom LCP bara är satt till `warn` stoppas inte en långsam laddtid.

## Alternativet vi valde bort
Vi valde bort två alternativ:

- **Sätta alla gränser (även LCP) på `error`:** LCP svajar beroende på CI-runnerns belastning i stunden och hade gett falsklarm på kod som egentligen inte blivit sämre.
- **Bara ha varningar (`warn`) eller mäta manuellt ibland:** Varningar kan lätt ignoreras när man har bråttom, vilket gör att tunga paket eller en trasig gzip-konfiguration hade kunnat smyga in på `main`.

## Priset
Kontrollen kostar väntetid i CI. På varje PR måste hela Docker Compose-appen byggas och startas innan Lighthouse körs 9 gånger (3 körningar per sida).

Den kostar också underhåll framöver. Budgeten på 80 000 bytes i totalvikt fungerar nu när appen inte visar några bilder, men så fort vi lägger till bilder måste budgeten justeras manuellt. Resultaten kan också svaja ibland, eftersom hög belastning i CI eller en långsam start av API:et kan ge instabila mätvärden även när varje sida mäts tre gånger.

## Vad som hade fått mig att byta
Två saker hade kunnat få mig att ändra eller flytta kontrollen:

- Om vi börjar visa riktiga bilder i appen och gränsen på 80 000 bytes ständigt stoppar legitima PR:ar – då hade jag höjt totalviktsgränsen eller delat upp budgeten per resurstyp.
- Om CI-tiden blir för lång eller Lighthouse ofta ger återkommande falsklarm – då hade jag flyttat full Lighthouse-körning till nattlig körning eller `main`, och bara behållit en snabb koll av bundle-storleken på PR.

## Dokumentationen jag läste
Sidan: https://github.com/GoogleChrome/lighthouse-ci/blob/main/docs/configuration.md#assert  
Läst: 2026-12-11  
Det som avgjorde: Hur `assertions` i `lighthouserc.json` skiljer på `"error"` (stoppar CI) och `"warn"` (varnar utan att stoppa), samt hur `maxNumericValue` sätts för `total-byte-weight`, `resource-summary:script:size`, `cumulative-layout-shift` och `largest-contentful-paint`.  
Det den inte svarade på: Vilka exakta gränser som passar just vår app (80 000 bytes / 70 000 bytes / 0,06) och att LCP bör vara `warn` på grund av svajiga CI-runners – det fick vi avgöra utifrån våra egna före- och eftermätningar.

## Underskrift
Sheyma, 2026-12-11

Jag har skrivit det här själv och kan försvara det muntligt.