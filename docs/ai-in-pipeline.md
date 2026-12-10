# AI i flödet

*Skrivs i M11. Här står vad ni har kopplat in, hur ofta det har rätt och vilka regler ni har för det. Underlaget är era egna PR:ar, inte labbens. Ni ska kunna säga när ni litar på kommentaren och när ni inte gör det – med exempel.*

## Vad vi kopplade in

Vi valde att koppla in modellen `claude-opus-5-5` med `effoert: medium`, `max_tokens: 16 000` och server-side fallback via SDK:t `@anthropic-ai/sdk 1.12.0`. Workflowen `.github/workflows/ai-review.yml`(jobbet AI-granskning (förslag)) triggas automatiskt vid `pull_request`-händelserna `opened` och `synchronize`, dock inte på PR:ar från forkar. Den skapar en diff för ändringar i `client/src/` och `api/src/` och kör `npm run ai:review`, vilket i sin tur kör `scripts/ai-review.mjs` och `scripts/lib/claude.mjs`.

Workflowen har endast rättigheterna`contents: read` och `pull-requests: write`, så AI:n får bara läsa koden och lämna en rådgivande kommentar på PR:en som innebär att den aldrig stoppar en merge och ingår inte i branch protection. Modellpriset är $4 per miljon in-tokens och $20 per miljon ut-tokens (tänkande inräknat), och exakt tokenåtgång för varje körning loggas på raden `Tokens:` i jobbets logg.

## Vad vi skickar, och till vem

*Vilken kod lämnar repot när steget körs? Läs leverantörens dokumentation om hur det ni skickar lagras och används, och svara med länk och datum: sparas det, hur länge, och tränas modeller på det?*

När granskningen körs skickar vi endast git-diffen (filen + ändrade rader) och filer under `client/src/` och `api/src/`, där genererade GraphQL-typer i `client/src/gql/` är bortfiltrerade. Tillsammans med diffen skickas även den fasta systemprompten i `scripts/ai-review.mjs` som beskriver projektet och granskningsreglerna. Diffar som är tomma eller större än 1 500 rader hoppas över helt, och diffar över 60 000 tecken kapas innan de skickas. Vi skickar alltså inte resten av repot (`docs/`, lockfiler, bilder, `.env`), PR-titel, PR-beskrivning, kommentarer eller databasdata.

Datan tas emot av **Anthropic** via deras kommersiella API. Enligt Anthropics villkor och datapolicy tränas inga modeller på data från API:et som standard. Prompts och svar sparas automatiskt i upp till 30 dagar i Anthropics backend (bland annat för drift och missbruksskydd) och raderas därefter, om inte ett anrop flaggas för brott mot användningspolicyn.

- **Villkor och datapolicy:** [Anthropic Commercial Terms of Service](https://www.anthropic.com/legal/commercial-terms) och [Anthropic Privacy Center](https://privacy.anthropic.com/)
- **Kontrollerat:** 2026-12-08

## Utvärderingen

*Minst tre punkter ur AI-kommentarer på era egna PR:ar. Minst en där granskningen hade fel eller inte kunde veta.*

| PR | Punkten i några ord | Träff / miss / oavgjord | Varför | Vad vi gjorde |
|---|---|---|---|---|
| [#151](https://github.com/Thebeatkicks/DevVuers/pull/151) | Påpekar att `.muted` (`color: #777`) i `ElevationProfile.vue` bara har kontrasten 4,48:1 mot vit bakgrund, under WCAG AA (4,5:1) för 14px-text. | Träff | Kontrastberäkningen stämmer (4,48:1 < 4,5:1) och fångar ett verkligt tillgänglighetsfel som varken ESLint eller tester kontrollerar. | Bytte bort hårdkodade färger (inkl. `#777`) till projektets tema-variabler (`var(--color-text)`) i commit `aebc563`. |
| [#151](https://github.com/Thebeatkicks/DevVuers/pull/151) | Varnar för att `Math.min(...points)` och `Math.max(...points)` kan kasta `RangeError` vid mycket långa GPS-loggar (tiotusentals punkter) och föreslår loop eller `reduce`. | Träff | Tekniskt korrekt risk i JavaScript när punktlistan saknar övre gräns, även om risken i praktiken är låg för normalstora turer i Utpost i dag. | Bedömde risken som låg för nuvarande datamängd och lämnade koden oförändrad i PR #151. |
| [#152](https://github.com/Thebeatkicks/DevVuers/pull/152) | Varnar för att `/logga-in` i `RegisterView.vue` kan vara en död länk eftersom routern inte ändrades i diffen. | Oavgjord (kunde inte veta) | AI:n ser bara diffen och inte `client/src/router/index.js`, där `/logga-in` redan finns som huvudroute (och `/login` bara är ett alias). | Kontrollerade routern, svarade på kommentaren i PR:en och behöll `/logga-in`. |
| [#152](https://github.com/Thebeatkicks/DevVuers/pull/152) | Ifrågasätter att `RegisterView.test.ts` nollställer och kontrollerar `useAuthStore` och `getToken()` när vyn registrerar via `useSessionStore`. | Oavgjord (kunde inte veta) | AI:n ser bara diffen och inte `client/src/stores/session.ts`, där `session.register()` delegerar direkt till `useAuthStore().register()` och sätter token i `lib/token.ts`. Den ser inte heller att testet passerade i CI. | Verifierade kopplingen i `session.ts`, svarade på kommentaren i PR:en och behöll testet oförändrat. |

**Sammanfattning (2 av 4 träffar, 2 av 4 oavgjorda):** Granskningen är pålitlig för lokala, tekniska problem som syns helt inom diffen — till exempel färgkontrast och JavaScript-kantfall som `Math.min(...)` med spread. Vi kan däremot inte lita på kommentarer som bygger på antaganden om filer utanför diffen (som routes i `router/index.js`, beroenden mellan Pinia-stores eller testresultat i CI). Vi såg också att svaren varierar mellan körningar på samma kod: i PR #151 sa modellen "Inget att anmärka på" i de sista körningarna trots att `Math.min(...)` fortfarande låg kvar, vilket bekräftar att en människa alltid måste granska koden själv.

## Våra regler

*Tre till fem rader. När läser ni kommentaren, vem svarar på den, vad händer när ni inte håller med, och vad får modellen aldrig avgöra?*

## Den genererade komponenten

*En Vue-komponent i ert Utpost som en språkmodell skrev först och ni sedan gjorde till er egen.*

| | |
|---|---|
| Prompten | Skriv en Vue 3-komponent `ElevationProfile.vue` med `<script setup lang="ts">`. Den ska visa en höjdprofil för en tur som en linjegraf i ren SVG. Ta en prop logs med turens mätpunkter och rita höjden över tid. Lägg den på turens detaljsida. |
| Commiten med den genererade koden, orörd |[`0c553c1`](https://github.com/Thebeatkicks/DevVuers/commit/0c553c1) |
| PR:en med anpassningarna |[#151](https://github.com/Thebeatkicks/DevVuers/pull/151)|
| Det vi ändrade, och varför (tre saker räcker) |**1. Formatering med Prettier** (`ce404e2`, `b8106ba`). Den genererade koden och våra tester följde inte projektets Prettier-regler, så CI-jobbet Kvalitet blev rött. Vi körde `npm run format`, först på komponenten och sedan på testfilen. Utan det går PR:en inte att merga.<br>**2. Tester** (`dc6db19`). Modellen levererade ingen testfil, men projektets komponenter har tester. Vi skrev `ElevationProfile.test.ts` för inga punkter, en punkt, saknad höjd, helt platt höjd och osorterad ordning, så att kantfallen bevisas och inte bara antas.<br>**3. Färgvariabler** (`aebc563`). Modellen hårdkodade hex-färger (`#2a7d4f`, `#ccc`, `#555`). Vi bytte till variablerna i `base.css` (`--color-text`, `--color-border`, `--color-heading`), så att grafen följer ljust och mörkt läge som resten av appen.|
| Det modellen gissade som inte stämde med vårt repo |Tre saker i den genererade koden stämde inte med vårt repo: den följde inte Prettier-formatet (Kvalitet blev rött), den hade hårdkodade färger i stället för variablerna i `base.css`, och den kom utan test, trots att projektets komponenter har det. Datatypen `TourLog` och fältet `elevation_m` (som kan vara `null`) stämde, eftersom typerna ligger i `@utpost/shared`. |
