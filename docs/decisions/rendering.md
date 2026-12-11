# Beslutsdokument: rendering

**Datum:** 1 december 2026  
**Beslut:** Utpost använder en Vue-baserad SPA med rendering i webbläsaren (CSR). Vi inför inte SSR, SSG eller en hybridlösning i nuläget.

## Bakgrund

Klienten byggs med Vue 3 och Vite. `index.html` innehåller appens tomma monteringspunkt `main.js` skapar Vue-appen och monterar den i webbläsaren. Vue Router hanterar sidbyten och delar upp flera vyer i separata, vid behov inlästa JavaScript-filer. Nginx skickar okända sökvägar till `index.html`, så direktlänkar fungerar med klientens router. Innehåll och data hämtas från API:et och Contentful.

## Varför vi valde CSR

Det passar den befintliga klienten och våra sidor med interaktion, inloggning och data från API:et. Vi kan fortsätta bygga och driftsätta klienten som statiska filer via Vite och nginx, utan en separat server som renderar Vue på varje begäran. Route-baserad koddelning gör att vyer som inte behövs direkt inte måste ingå i den första laddningen.

Våra Lighthouse-mätningar efter optimering visar 59–60 kB JavaScript och 67–70 kB total överförd vikt på de tre uppmätta sidorna. Startsidan hade LCP på 1,7 s och CLS på 0,05. Guiden hade 1,9 s LCP och turen 0,8 s. Det är tillräckligt bra för våra nuvarande prestandakrav. Mätningarna är en körning per sida och ska ses som en nulägesbild, inte som en garanti för alla nätverk eller en jämförelse mellan CSR och SSR.

## Alternativ och avvägningar

- **SSR** skulle kunna skicka sidinnehåll i den första HTML-responsen och vara relevant om sökmotorindexering eller snabb visning före JavaScript blir ett krav. Det kräver serverrendering, hydrering och hantering av datahämtning på servern, vilket vi inte behöver för att uppfylla dagens krav.
- **SSG** skulle ge färdig HTML för sidor som kan byggas i förväg. Våra guider och notiser hämtas från CMS och kan ändras oberoende av klientens deploy, statiska sidor skulle därför kräva en lösning för att bygga om eller uppdatera dem när innehållet ändras.
- **Hybridrendering** kan ge olika renderingsstrategier för olika rutter, men skulle öka antalet delar att konfigurera och drifta. Vi har inte visat att nyttan motiverar det ännu.

Nackdelen med CSR är att webbläsaren behöver hämta och köra JavaScript innan appens innehåll visas. Våra mätningar visar att det fungerar inom nuvarande budget, och route-splitting samt gzip håller nere den överförda mängden. LCP-budgeten är en varning snarare än ett stoppande fel eftersom den kan variera mellan körningar.

## När vi omprövar beslutet

Vi tar upp beslutet igen om offentliga sidor behöver bättre indexering, om innehåll måste visas innan klientens JavaScript har laddats eller om upprepade prestandamätningar visar att LCP inte längre klarar budgeten. Då jämför vi SSR eller en avgränsad hybridlösning mot samma sidor och mätförhållanden innan vi byter strategi.