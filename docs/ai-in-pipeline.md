# AI i flödet

## Vad vi kopplade in

Vi valde att koppla in modellen `claude-opus-5-5` med `effoert: medium`, `max_tokens: 16 000` och server-side fallback via SDK:t `@anthropic-ai/sdk 1.12.0`. Workflowen `.github/workflows/ai-review.yml`(jobbet AI-granskning (förslag)) triggas automatiskt vid `pull_request`-händelserna `opened` och `synchronize`, dock inte på PR:ar från forkar. Den skapar en diff för ändringar i `client/src/` och `api/src/` och kör `npm run ai:review`, vilket i sin tur kör `scripts/ai-review.mjs` och `scripts/lib/claude.mjs`.

Workflowen har endast rättigheterna`contents: read` och `pull-requests: write`, så AI:n får bara läsa koden och lämna en rådgivande kommentar på PR:en som innebär att den aldrig stoppar en merge och ingår inte i branch protection. Modellpriset är $4 per miljon in-tokens och $20 per miljon ut-tokens (tänkande inräknat), och exakt tokenåtgång för varje körning loggas på raden `Tokens:` i jobbets logg.

## Vad vi skickar, och till vem

När granskningen körs skickar vi endast git-diffen (filen + ändrade rader) och filer under `client/src/` och `api/src/`, där genererade GraphQL-typer i `client/src/gql/` är bortfiltrerade. Tillsammans med diffen skickas även den fasta systemprompten i `scripts/ai-review.mjs` som beskriver projektet och granskningsreglerna. Diffar som är tomma eller större än 1 500 rader hoppas över helt, och diffar över 60 000 tecken kapas innan de skickas. Vi skickar alltså inte resten av repot (`docs/`, lockfiler, bilder, `.env`), PR-titel, PR-beskrivning, kommentarer eller databasdata.

Datan tas emot av **Anthropic** via deras kommersiella API. Enligt Anthropics villkor och datapolicy tränas inga modeller på data från API:et som standard. Prompts och svar sparas automatiskt i upp till 30 dagar i Anthropics backend (bland annat för drift och missbruksskydd) och raderas därefter, om inte ett anrop flaggas för brott mot användningspolicyn.

- **Villkor och datapolicy:** [Anthropic Commercial Terms of Service](https://www.anthropic.com/legal/commercial-terms) och [Anthropic Privacy Center](https://privacy.anthropic.com/)
- **Kontrollerat:** 2026-12-08

## Utvärderingen

| PR | Punkten i några ord | Träff / miss / oavgjord | Varför | Vad vi gjorde |
|---|---|---|---|---|
| [#151](https://github.com/Thebeatkicks/DevVuers/pull/151) | Påpekar att `.muted` (`color: #777`) i `ElevationProfile.vue` bara har kontrasten 4,48:1 mot vit bakgrund, under WCAG AA (4,5:1) för 14px-text. | Träff | Kontrastberäkningen stämmer (4,48:1 < 4,5:1) och fångar ett verkligt tillgänglighetsfel som varken ESLint eller tester kontrollerar. | Bytte bort hårdkodade färger (inkl. `#777`) till projektets tema-variabler (`var(--color-text)`) i commit `aebc563`. |
| [#151](https://github.com/Thebeatkicks/DevVuers/pull/151) | Varnar för att `Math.min(...points)` och `Math.max(...points)` kan kasta `RangeError` vid mycket långa GPS-loggar (tiotusentals punkter) och föreslår loop eller `reduce`. | Träff | Tekniskt korrekt risk i JavaScript när punktlistan saknar övre gräns, även om risken i praktiken är låg för normalstora turer i Utpost i dag. | Bedömde risken som låg för nuvarande datamängd och lämnade koden oförändrad i PR #151. |
| [#152](https://github.com/Thebeatkicks/DevVuers/pull/152) | Varnar för att `/logga-in` i `RegisterView.vue` kan vara en död länk eftersom routern inte ändrades i diffen. | Oavgjord (kunde inte veta) | AI:n ser bara diffen och inte `client/src/router/index.js`, där `/logga-in` redan finns som huvudroute (och `/login` bara är ett alias). | Kontrollerade routern, svarade på kommentaren i PR:en och behöll `/logga-in`. |
| [#152](https://github.com/Thebeatkicks/DevVuers/pull/152) | Ifrågasätter att `RegisterView.test.ts` nollställer och kontrollerar `useAuthStore` och `getToken()` när vyn registrerar via `useSessionStore`. | Oavgjord (kunde inte veta) | AI:n ser bara diffen och inte `client/src/stores/session.ts`, där `session.register()` delegerar direkt till `useAuthStore().register()` och sätter token i `lib/token.ts`. Den ser inte heller att testet passerade i CI. | Verifierade kopplingen i `session.ts`, svarade på kommentaren i PR:en och behöll testet oförändrat. |

**Sammanfattning:** Fyra utvalda punkter klassades som två träffar och två oavgjorda. De visar exempel på nytta och på att modellen saknar sammanhang utanför diffen, men räcker inte för att ange generell träffsäkerhet. Teamets observation i PR #151 var att senare svar saknade anmärkningar trots att den tidigare påpekade användningen av `Math.min(...)` fanns kvar. Människan måste därför granska koden även när AI:n inte har några invändningar.

## Våra regler

Förslag från Henrik 2026-12-11, att förankra i teamet:

- PR-författaren läser AI-kommentarerna före mänsklig granskning och kontrollerar dem mot hela kodens sammanhang.
- Författaren åtgärdar relevanta fynd eller svarar med ett konkret skäl att behålla koden.
- Den mänskliga granskaren kontrollerar bedömningen före merge. AI får inte ensam godkänna eller stoppa merge.
- Ett tomt svar eller "Inget att anmärka på" ersätter inte tester eller mänsklig granskning.

## Den genererade komponenten

| | |
|---|---|
| Prompten | Skriv en Vue 3-komponent `ElevationProfile.vue` med `<script setup lang="ts">`. Den ska visa en höjdprofil för en tur som en linjegraf i ren SVG. Ta en prop logs med turens mätpunkter och rita höjden över tid. Lägg den på turens detaljsida. |
| Commiten med den genererade koden, orörd |[`0c553c1`](https://github.com/Thebeatkicks/DevVuers/commit/0c553c1) |
| PR:en med anpassningarna |[#151](https://github.com/Thebeatkicks/DevVuers/pull/151)|
| Det vi ändrade, och varför (tre saker räcker) |**1. Formatering med Prettier** (`ce404e2`, `b8106ba`). Den genererade koden och våra tester följde inte projektets Prettier-regler, så CI-jobbet Kvalitet blev rött. Vi körde `npm run format`, först på komponenten och sedan på testfilen. Utan det går PR:en inte att merga.<br>**2. Tester** (`dc6db19`). Modellen levererade ingen testfil, men projektets komponenter har tester. Vi skrev `ElevationProfile.test.ts` för inga punkter, en punkt, saknad höjd, helt platt höjd och osorterad ordning, så att kantfallen bevisas och inte bara antas.<br>**3. Färgvariabler** (`aebc563`). Modellen hårdkodade hex-färger (`#2a7d4f`, `#ccc`, `#555`). Vi bytte till variablerna i `base.css` (`--color-text`, `--color-border`, `--color-heading`), så att grafen följer ljust och mörkt läge som resten av appen.|
| Det modellen gissade som inte stämde med vårt repo |Tre saker i den genererade koden stämde inte med vårt repo: den följde inte Prettier-formatet (Kvalitet blev rött), den hade hårdkodade färger i stället för variablerna i `base.css`, och den kom utan test, trots att projektets komponenter har det. Datatypen `TourLog` och fältet `elevation_m` (som kan vara `null`) stämde, eftersom typerna ligger i `@utpost/shared`. |
