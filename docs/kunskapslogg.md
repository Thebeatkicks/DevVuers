# Kunskapslogg – Henrik Martini

## Sammanfattningstabell

| Kursmål | Post i vecka | Var det syns i mitt arbete |
|---|---|---|
| Cloud 1 – hostinglösningar | 44 | [PR #95](https://github.com/Thebeatkicks/DevVuers/pull/95), [PR #98](https://github.com/Thebeatkicks/DevVuers/pull/98) |
| Cloud 2 – Serverless Framework | 45 | [labb-PR #1](https://github.com/Thebeatkicks/utpost-fn-Ella-Yasmine-Henrik-Sheyma/pull/1), [labb-PR #2](https://github.com/Thebeatkicks/utpost-fn-Ella-Yasmine-Henrik-Sheyma/pull/2) |
| Cloud 3 – CI/CD | 39, 42 | [PR #24](https://github.com/Thebeatkicks/DevVuers/pull/24), [PR #66](https://github.com/Thebeatkicks/DevVuers/pull/66) |
| Cloud 4 – Docker | 41 | [PR #61](https://github.com/Thebeatkicks/DevVuers/pull/61) |
| Cloud 5 – kvalitetssäkring | 40, 46 | [PR #40](https://github.com/Thebeatkicks/DevVuers/pull/40), [PR #41](https://github.com/Thebeatkicks/DevVuers/pull/41), [PR #123](https://github.com/Thebeatkicks/DevVuers/pull/123) |
| Cloud 6 – teststrategi | 40, 43 | [PR #43](https://github.com/Thebeatkicks/DevVuers/pull/43), [PR #45](https://github.com/Thebeatkicks/DevVuers/pull/45), [PR #82](https://github.com/Thebeatkicks/DevVuers/pull/82), [PR #84](https://github.com/Thebeatkicks/DevVuers/pull/84) |
| Fullstack 1 – NoSQL | 41 | [PR #48](https://github.com/Thebeatkicks/DevVuers/pull/48), [PR #79](https://github.com/Thebeatkicks/DevVuers/pull/79) |
| Fullstack 2 – GraphQL | 42 | [PR #66](https://github.com/Thebeatkicks/DevVuers/pull/66), [PR #68](https://github.com/Thebeatkicks/DevVuers/pull/68) |
| Fullstack 3 – TypeScript | 40 | [PR #40](https://github.com/Thebeatkicks/DevVuers/pull/40) |
| Fullstack 4 – ramverket | 38 | [PR #23](https://github.com/Thebeatkicks/DevVuers/pull/23), [PR #9](https://github.com/Thebeatkicks/DevVuers/pull/9), [PR #10](https://github.com/Thebeatkicks/DevVuers/pull/10), [PR #11](https://github.com/Thebeatkicks/DevVuers/pull/11) |
| Fullstack 5 – routing och state | 39 | [PR #23](https://github.com/Thebeatkicks/DevVuers/pull/23), [PR #24](https://github.com/Thebeatkicks/DevVuers/pull/24) |
| Fullstack 6 – rendering och prestanda | 48a | [PR #129](https://github.com/Thebeatkicks/DevVuers/pull/129), [PR #136](https://github.com/Thebeatkicks/DevVuers/pull/136), [PR #147](https://github.com/Thebeatkicks/DevVuers/pull/147) (teamets prestandaarbete; egen insats fylls i nedan) |
| Fullstack 7 – struktur och skalbarhet | 48b | [PR #23](https://github.com/Thebeatkicks/DevVuers/pull/23), [PR #40](https://github.com/Thebeatkicks/DevVuers/pull/40), [PR #126](https://github.com/Thebeatkicks/DevVuers/pull/126) |
| Fullstack 8 – OWASP | 46 | [PR #122](https://github.com/Thebeatkicks/DevVuers/pull/122), [PR #123](https://github.com/Thebeatkicks/DevVuers/pull/123) |
| Fullstack 9 – headless CMS | 47 | [PR #126](https://github.com/Thebeatkicks/DevVuers/pull/126), [PR #127](https://github.com/Thebeatkicks/DevVuers/pull/127) |


## Vecka 38 – Ramverket och arbetssättet

**Kursmål:** Fullstack 4

### Vad jag förstått

Jag har fått en lektion i Vue och hur det fungerar. Jag gillar hur vue delar upp gränssnittet i komponenter, men också hur en komponent är uppdelad i tre delar. Det gör att arbeta i en fil lite enklare än i React. 

Jag har fått en djupare förståelse för Vue och lärt mig navigera i projektets filstruktur. 

### Var det syns i mitt arbete

[PR #9](https://github.com/Thebeatkicks/DevVuers/pull/9) · [PR #10](https://github.com/Thebeatkicks/DevVuers/pull/10) · [PR #11](https://github.com/Thebeatkicks/DevVuers/pull/11) · [PR #23](https://github.com/Thebeatkicks/DevVuers/pull/23)

### Kvar att förstå

Svårt att felsöka i en hel kodbas efter fel. Jag vill bli säkrare på när jag ska dela upp något i en egen komponent.

## Vecka 39 – Routing, state och CI

**Kursmål:** Fullstack 5 · Cloud 3

### Vad jag förstått

Under veckan har jag arbetat med automatiska kontroller som körs när vi skickar upp kod till GitHub. Det hjälper oss att upptäcka fel innan ändringarna slås ihop med resten av projektet. Jag har också förstått att det är skillnad på att kontrollera att koden fungerar och att publicera appen så att den går att använda.

### Var det syns i mitt arbete

[PR #23](https://github.com/Thebeatkicks/DevVuers/pull/23) · [PR #24](https://github.com/Thebeatkicks/DevVuers/pull/24) · [PR #25](https://github.com/Thebeatkicks/DevVuers/pull/25) · [`client/src/stores/auth.ts`](https://github.com/Thebeatkicks/DevVuers/blob/16a121264e815650100906153a83aa35d7d64397/client/src/stores/auth.ts) · [`client/src/router/index.js`](https://github.com/Thebeatkicks/DevVuers/blob/16a121264e815650100906153a83aa35d7d64397/client/src/router/index.js)

### Kvar att förstå

När räcker state i en komponent och när behöver flera vyer dela en store? Jag vill också förstå bättre när information behöver delas mellan flera sidor.

## Vecka 40 – TypeScript och kvalitetssäkring

**Kursmål:** Fullstack 3 · Cloud 5, 6

### Vad jag förstått

Jag har fått bättre förståelse för TypeScript och hur typer hjälper oss att upptäcka när vi använder information på fel sätt. Vi har också arbetat med olika kontroller för kodstil, säkerhet och funktionalitet. Testerna kan kontrollera både små delar och hur flera delar fungerar tillsammans. Ett test som fångar ett fel kan sedan finnas kvar och upptäcka om samma problem kommer tillbaka.

### Var det syns i mitt arbete

[PR #40](https://github.com/Thebeatkicks/DevVuers/pull/40) · [PR #41](https://github.com/Thebeatkicks/DevVuers/pull/41) · [PR #43](https://github.com/Thebeatkicks/DevVuers/pull/43) · [PR #45](https://github.com/Thebeatkicks/DevVuers/pull/45) · [`docs/testing.md`](https://github.com/Thebeatkicks/DevVuers/blob/16a121264e815650100906153a83aa35d7d64397/docs/testing.md) · [PR #123](https://github.com/Thebeatkicks/DevVuers/pull/123) · [PR #124](https://github.com/Thebeatkicks/DevVuers/pull/124) · [Verifierad lyckad main-körning](https://github.com/Thebeatkicks/DevVuers/actions/runs/44308967953)

### Kvar att förstå

Jag vill bli bättre på att välja vad som är viktigast att testa.

## Vecka 41 – NoSQL och containrar

**Kursmål:** Fullstack 1 · Cloud 4

### Vad jag förstått
Jag har arbetat med MongoDB och börjat förstå skillnaden mot en databas med tabeller. I vårt projekt kan en tur och dess mätpunkter samlas i ett dokument, vilket passar information som ofta används tillsammans. Jag har också fått bättre koll på Docker och hur vi kan köra projektets olika delar i containrar. Det gör miljön mer enhetlig mellan våra datorer, men vi behöver fortfarande se till att datan sparas.


### Var det syns i mitt arbete

[PR #48](https://github.com/Thebeatkicks/DevVuers/pull/48) · [PR #61](https://github.com/Thebeatkicks/DevVuers/pull/61) · [PR #79](https://github.com/Thebeatkicks/DevVuers/pull/79) · [`api/src/db/migrate-logs.js`](https://github.com/Thebeatkicks/DevVuers/blob/16a121264e815650100906153a83aa35d7d64397/api/src/db/migrate-logs.js) · [`docs/decisions/databas.md`](https://github.com/Thebeatkicks/DevVuers/blob/16a121264e815650100906153a83aa35d7d64397/docs/decisions/databas.md)

### Kvar att förstå

Jag vill förstå bättre när MongoDB passar bättre än en databas med tabeller. Tycker jag har en okej bild av detta men kan alltid stärkas med fler exempel.

## Vecka 42 – GraphQL

**Kursmål:** Fullstack 2 · Cloud 3

### Vad jag förstått

Jag har fått en bättre förståelse för GraphQL och hur klienten kan fråga efter just den information som behövs. Det kan minska mängden onödig data jämfört med våra befintliga REST-anrop. Däremot betyder det inte automatiskt att databasen gör mindre arbete. Vi har också arbetat vidare med hur appen byggs till containerimages i vår pipeline.

### Var det syns i mitt arbete

[PR #66](https://github.com/Thebeatkicks/DevVuers/pull/66) · [PR #68](https://github.com/Thebeatkicks/DevVuers/pull/68) · [`api/src/graphql/schema.js`](https://github.com/Thebeatkicks/DevVuers/blob/16a121264e815650100906153a83aa35d7d64397/api/src/graphql/schema.js) · [`docs/decisions/api-stil.md`](https://github.com/Thebeatkicks/DevVuers/blob/16a121264e815650100906153a83aa35d7d64397/docs/decisions/api-stil.md)

### Kvar att förstå

Jag vill bli säkrare på när GraphQL ger en tydlig fördel jämfört med REST.

## Vecka 43 – GraphQL i klienten och integrationstester

**Kursmål:** Fri post – fördjupning Cloud 6

### Vad jag förstått

Jag har förstått mer av varför det inte räcker att testa varje del för sig. En komponent kan fungera med testdata samtidigt som kopplingen till det riktiga API:et är trasig. Integrationstesterna hjälper oss att kontrollera att delarna fungerar tillsammans. Vi har också kontrollerat att ett misslyckat test faktiskt kan stoppa en merge.

### Var det syns i mitt arbete

[PR #82](https://github.com/Thebeatkicks/DevVuers/pull/82) · [PR #84](https://github.com/Thebeatkicks/DevVuers/pull/84) · [PR #83](https://github.com/Thebeatkicks/DevVuers/pull/83) · [`api/src/graphql/server.test.js`](https://github.com/Thebeatkicks/DevVuers/blob/16a121264e815650100906153a83aa35d7d64397/api/src/graphql/server.test.js) · [`docs/testing.md`](https://github.com/Thebeatkicks/DevVuers/blob/16a121264e815650100906153a83aa35d7d64397/docs/testing.md) · [Verifierad lyckad main-körning från M5](https://github.com/Thebeatkicks/DevVuers/actions/runs/39934692464)

### Kvar att förstå

Jag vill förstå vilka fel våra integrationstester fortfarande kan missa.

## Vecka 44 – Hosting och moln

**Kursmål:** Cloud 1

### Vad jag förstått
Jag har fått bättre koll på skillnaden mellan att hyra en server, använda en färdig plattform och använda en färdig tjänst. I Azure Container Apps sköter leverantören mycket av miljön, medan vi ansvarar för appen och dess konfiguration. Det har varit väldigt spännande att få insikt i hur stort Azure Container Apps är och hur mycket funktioner som finns där. Man får ny respekt för devOpsare

### Var det syns i mitt arbete

[PR #95](https://github.com/Thebeatkicks/DevVuers/pull/95) · [PR #97](https://github.com/Thebeatkicks/DevVuers/pull/97) · [PR #98](https://github.com/Thebeatkicks/DevVuers/pull/98) · [`docs/decisions/hosting.md`](https://github.com/Thebeatkicks/DevVuers/blob/16a121264e815650100906153a83aa35d7d64397/docs/decisions/hosting.md) · [Verifierad lyckad Deploy-körning på main](https://github.com/Thebeatkicks/DevVuers/actions/runs/41630187005)

### Kvar att förstå

Jag vill få bättre koll på vad som behövs för att gå från en testmiljö till en app för riktiga användare.

## Vecka 45 – Serverless

**Kursmål:** Cloud 2

### Vad jag förstått

Jag har börjat förstå serverless och varför vissa uppgifter kan köras som separata funktioner. I vårt fall handlar det om bildbearbetning, så att resten av API:et inte behöver bli lika upptaget. Funktionen kan däremot ta lite tid att starta efter vila. Jag har också förstått att Serverless Framework är ett verktyg för att konfigurera och publicera funktioner, medan vi använder Azures egna verktyg.

### Var det syns i mitt arbete

[labb-PR #1](https://github.com/Thebeatkicks/utpost-fn-Ella-Yasmine-Henrik-Sheyma/pull/1) · [labb-PR #2](https://github.com/Thebeatkicks/utpost-fn-Ella-Yasmine-Henrik-Sheyma/pull/2) · [`docs/decisions/serverless.md`](https://github.com/Thebeatkicks/DevVuers/blob/16a121264e815650100906153a83aa35d7d64397/docs/decisions/serverless.md) · [`functions/src/process-image.js`](https://github.com/Thebeatkicks/DevVuers/blob/16a121264e815650100906153a83aa35d7d64397/functions/src/process-image.js) · [Serverless Framework](https://www.serverless.com/framework/docs) · [deploykommandot](https://www.serverless.com/framework/docs/providers/aws/guide/deploying)

### Kvar att förstå

Jag vill förstå bättre hur funktionens uppstart påverkar användarens väntetid.

## Vecka 46 – OWASP

**Kursmål:** Fullstack 8

### Vad jag förstått

Jag har fått bättre förståelse för OWASP Top 10, som samlar vanliga och allvarliga säkerhetsrisker utifrån data och erfarenheter från branschen. I vårt projekt har vi bland annat arbetat med behörigheter, säkerhetsinställningar och sårbara paket. Det räcker inte att gömma en knapp i gränssnittet, utan API:et måste också kontrollera vem som får göra vad. Tester och skannrar hjälper oss att hitta brister, men fångar inte allt.

### Var det syns i mitt arbete

[PR #122](https://github.com/Thebeatkicks/DevVuers/pull/122) · [PR #123](https://github.com/Thebeatkicks/DevVuers/pull/123) · [PR #125](https://github.com/Thebeatkicks/DevVuers/pull/125) · [`docs/security.md`](https://github.com/Thebeatkicks/DevVuers/blob/16a121264e815650100906153a83aa35d7d64397/docs/security.md) · [Rött före guidefixen](https://github.com/Thebeatkicks/DevVuers/actions/runs/44155199593/job/134293947355) · [lyckad main efter säkerhetsarbetet](https://github.com/Thebeatkicks/DevVuers/actions/runs/44308967953) · [OWASP Top 10:2025](https://top10.owasp.org/2025/0x00_2025-Introduction/)

### Kvar att förstå

Jag vill bli bättre på att upptäcka säkerhetsbrister som våra automatiska kontroller inte hittar.

## Vecka 47 – Headless CMS

**Kursmål:** Fullstack 9

### Vad jag förstått
Jag har fått en bättre bild av vad ett headless CMS är. Redaktören kan hantera och publicera innehåll i Contentful, medan vår Vue-app bestämmer hur det visas. Det ger mer stöd för redigering och utkast än en vanlig databastabell. Vi har också arbetat med att spara hämtat innehåll tillfälligt och tömma den cachen när CMS:et meddelar att något har ändrats.

### Var det syns i mitt arbete

[PR #126](https://github.com/Thebeatkicks/DevVuers/pull/126) · [PR #127](https://github.com/Thebeatkicks/DevVuers/pull/127) · [`api/src/cms/contentful.js`](https://github.com/Thebeatkicks/DevVuers/blob/16a121264e815650100906153a83aa35d7d64397/api/src/cms/contentful.js) · [`api/src/routes/cms.js`](https://github.com/Thebeatkicks/DevVuers/blob/16a121264e815650100906153a83aa35d7d64397/api/src/routes/cms.js) · [`scripts/cms-setup.mjs`](https://github.com/Thebeatkicks/DevVuers/blob/16a121264e815650100906153a83aa35d7d64397/scripts/cms-setup.mjs) · [`docs/decisions/cms.md`](https://github.com/Thebeatkicks/DevVuers/blob/16a121264e815650100906153a83aa35d7d64397/docs/decisions/cms.md)

### Kvar att förstå

Jag vill förstå hur vi bäst hanterar att CMS:et tillfälligt inte går att nå. Detta känns som en risk som man behöver ta höjd för. Det kan ju vara så enkelt som att något i koden ändras och det helt plötsligt inte går att nå CMS:et. 

## Vecka 48a – Rendering och prestanda

**Kursmål:** Fullstack 6

### Vad jag förstått

Jag har börjat förstå skillnaden mellan att bygga upp sidan i webbläsaren, på servern eller i förväg. Vår app använder Vue för att bygga upp sidan i webbläsaren. Genom teamets prestandaarbete har jag fått bättre koll på både hur snabbt innehållet visas och varför sidan ibland hoppar runt under laddningen. Att mäta före och efter hjälper oss att se om en ändring faktiskt gör skillnad.

### Var det syns i mitt arbete

Teamets prestandaarbete: [PR #129](https://github.com/Thebeatkicks/DevVuers/pull/129) · [PR #136](https://github.com/Thebeatkicks/DevVuers/pull/136) · [`docs/performance.md`](https://github.com/Thebeatkicks/DevVuers/blob/16a121264e815650100906153a83aa35d7d64397/docs/performance.md) · [`docs/decisions/rendering.md`](https://github.com/Thebeatkicks/DevVuers/blob/16a121264e815650100906153a83aa35d7d64397/docs/decisions/rendering.md)

Min pipelinebeskrivning: [PR #147](https://github.com/Thebeatkicks/DevVuers/pull/147)


### Kvar att förstå

Jag vill bli bättre på att tolka mätningarna och veta vad vi bör förbättra först.

## Vecka 48b – Struktur och skalbarhet

**Kursmål:** Fullstack 7

### Vad jag förstått

Jag har fått bättre förståelse för varför vi delar upp appen i vyer, komponenter och gemensam kod. Det blir lättare att hitta och ändra saker när varje del har ett tydligt ansvar. Delade typer och funktioner gör också att vi slipper skriva samma sak på flera ställen. Alla sidor behöver dessutom inte laddas direkt, utan vissa kan hämtas först när användaren öppnar dem.

### Var det syns i mitt arbete

[PR #23](https://github.com/Thebeatkicks/DevVuers/pull/23) · [PR #40](https://github.com/Thebeatkicks/DevVuers/pull/40) · [PR #126](https://github.com/Thebeatkicks/DevVuers/pull/126) · [`client/src/router/index.js`](https://github.com/Thebeatkicks/DevVuers/blob/16a121264e815650100906153a83aa35d7d64397/client/src/router/index.js) · [`client/src/api.ts`](https://github.com/Thebeatkicks/DevVuers/blob/16a121264e815650100906153a83aa35d7d64397/client/src/api.ts) · [`shared/src/types.ts`](https://github.com/Thebeatkicks/DevVuers/blob/16a121264e815650100906153a83aa35d7d64397/shared/src/types.ts) · [`client/src/components/RichText.vue`](https://github.com/Thebeatkicks/DevVuers/blob/16a121264e815650100906153a83aa35d7d64397/client/src/components/RichText.vue)

### Kvar att förstå

Jag vill bli säkrare på hur vi håller koden lätt att arbeta med när appen växer.

## Vecka 50 – Tekniska motiveringar

**Kursmål:** Fri post

### Vad jag förstått

Jag har arbetat med att koppla in AI-granskning i vårt PR-flöde. Jag ser det som ett extra stöd som kan uppmärksamma saker vi behöver titta närmare på. Förslagen behöver fortfarande kontrolleras mot koden och våra tester. Därför är granskningen rådgivande och vi ansvarar själva för vilka ändringar vi gör.

### Var det syns i mitt arbete

[PR #148](https://github.com/Thebeatkicks/DevVuers/pull/148) · [`docs/ai-in-pipeline.md`](https://github.com/Thebeatkicks/DevVuers/blob/16a121264e815650100906153a83aa35d7d64397/docs/ai-in-pipeline.md)

### Kvar att förstå

Jag vill bli bättre på att avgöra vilka förslag från AI-granskningen som faktiskt är användbara. Men också när det går att lite mer på AI:n. 