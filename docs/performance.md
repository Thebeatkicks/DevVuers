# Prestanda

## Före

| Sida | LCP | CLS | JavaScript | Bilder | Totalt |
|---|---|---|---|---|---|
| Startsidan | 2,1 s | 0,18 | 148 kB | 0 kB | 163 kB |
| En guide | 2,4 s | 0 | 150 kB | 0 kB | 163 kB |
| En tur | 0,8 s | 0 | 148 kB | 0 kB | 159 kB |

**Vad som är LCP-elementet på startsidan:** Textstycket (`<p>`) i redaktionsnotisen som hämtas från Contentful (`section.notices > article.notice > p` i `EditorialNotices.vue`).

## Optimeringarna

| # | Vad vi ändrade | Siffran vi ville flytta | Före | Efter | PR | Länk |
|---|---|---|---|---|---|---|
| 1 | Lagt populära guider i en egen komponent | CLS i startsidan | 0,18 | 0,18 | RÖTT | https://github.com/Thebeatkicks/DevVuers/pull/129/commits/5d5640fa0f6c8f3c6fe64cb63e9c208f8206bfa4 |
| 2 | Lade till gzip i nginx | JavaScript och totalvikten i turer | 148 kb & 159 kb | 62 kb & 70 kb | RÖTT | https://github.com/Thebeatkicks/DevVuers/pull/129/commits/aa2d1e673546571add4bc9bc31b653cd2a7c7e4f |
| 3 | Lade en min-height för notiserna som visas på home | CLS | 0,18 | 0,05 | GRÖN | https://github.com/Thebeatkicks/DevVuers/pull/129/commits/e72119c83eba2e4389c9a4536aeea0718f3be0c2 |
| 4 | Ändrat importeringarna i routes index.js filen | lazy-laddade routes för LCP i startsidan | 2,1 | 1,7 | GRÖNT | https://github.com/Thebeatkicks/DevVuers/pull/129/commits/543a07177b909a0eabb36bf692e9c6fb56de44b5 |

De gjordes som separata commits i samma PR. Länk till PR:ens commit lista: https://github.com/Thebeatkicks/DevVuers/pull/129/commits

## Efter

Mäter 3 sidor på http://localhost:3001, 1 körning per sida …

| Sida | LCP | CLS | JavaScript | Bilder | Totalt |
|---|---|---|---|---|---|
| Startsidan | 1,7 s (−19 %) | 0,05 | 59 kB (−60 %) | 0 kB | 70 kB (−57 %) |
| En guide | 1,9 s (−21 %) | 0 | 60 kB (−60 %) | 0 kB | 70 kB (−57 %) |
| En tur | 0,8 s | 0 | 59 kB (−60 %) | 0 kB | 67 kB (−58 %) |

Förbättring mot perf-fore.json: 352 poäng (procenten på JavaScript och totalvikt, summerade över sidorna).

## Budgeten

De första värdena vi utgick ifrån var från en mall. Genom diskussioner har vi kunnat värdera vad vi tyckte var rimligt för vår applikation, framförallt utifrån industri standarder. De nya värdena som är satta är för att vi ska kunna utgå ifrån minimum prestanda tyngd och vad som krävs för att sidan ska fungera relativt bra, utan att överdriva optimeringar eller inkludera nya utvecklingar vi har mindre nytta utav. Detta kommer hjälpa oss priotitera vad som är viktigt för vår applikation och vad varje ny implemetering kommer kosta oss i form av prestanda.

I `lighthouserc.json` har vi satt gränserna strax över våra uppmätta efter-värden (där vår tyngsta sida ligger på ca 70 kB totalt, 60 kB JavaScript, 0,05 i CLS och 1,9 s i LCP):

- **Totalvikt (`total-byte-weight`):** max **80 000 bytes** (~78 kB) – **`error`** (stoppar merge). Ger en liten marginal över våra 70 kB men fångar direkt om t.ex. gzip slutar fungera eller om tunga bilder/paket läggs till.
- **JavaScript (`resource-summary:script:size`):** max **70 000 bytes** (~68 kB) – **`error`** (stoppar merge). Ligger strax över våra ~60 kB JS och skyddar mot att vi råkar dra in stora beroenden i klientbundlen.
- **Layoutskifte (`cumulative-layout-shift`):** max **0,06** – **`error`** (stoppar merge). Ligger under Googles gräns för "Bra" (0,1) och strax över startsidans 0,05, så att vi inte tappar CLS-fixen på redaktionsnotiserna.
- **Laddtid för största element (`largest-contentful-paint`):** max **2 000 ms** (2,0 s) – **`warn`** (varnar utan att stoppa merge).

**Varför `error` vs `warn`:** Vikterna (totalvikt och JS) och CLS är stabila mellan körningar och avslöjar faktiska regressioner i koden, så där vill vi att pipelinen stoppar en merge (`error`). LCP beror däremot mer på belastning och nätverk/runner i stunden och kan svaja mellan två körningar av samma kod – därför är den satt till `warn` så att vi ser om tiden drar iväg utan att byggen fastnar på falska larm.

**Körning där budgeten sa nej:**
[Prestanda-körning #46011079340](https://github.com/Thebeatkicks/DevVuers/actions/runs/46011079340) – här stoppade steget *Budgeten – gränserna i lighthouserc.json* PR:en innan optimeringarna (gzip och `min-height` på notiserna) var på plats, eftersom JavaScript-storleken överskred budgeten.

## Det vi lät vara

Bilder: Vi visar för närvarande inga bilder, så vi skippar bildoptimering för nu. Vad vi inte tacklade är lazy-loading, WebP-konvertering eller responsiva storlekar. Detta blir relevant när vi senare lägger till illustrationer eller fotogalleri.

Caching från Contentful: Vi hämtar redaktionsnotiserna från CMS vid varje sidladdning. En service worker eller bättre cache-headers kunde spara bandbredd för återkommande besökare, men vi prioriterade kodstabilitet framför detta.


