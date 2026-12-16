# Demo - reservmaterial

Reserv för redovisningen om molnet inte svarar. Bilderna visar varje moment i den ordning vi presenterar dem. Körschemat finns i [demo.md](demo.md). Staging: https://utpost-staging.livelystone-51f31c82.swedencentral.azurecontainerapps.io/


## 1. Utpost och problemet vi tog över (Sheyma, 00:00–01:00)

Utpost är en app för turer och guider. Bilderna visar startsidan och guidesidan i staging samt `/api/health`, som visar vilken version som körs.

![Startsidan i staging](<Skärmbild 2026-12-15 182942.png>)
![Guides i staging](image.png)
![api/health med version](image-1.png)

## 2. M0-skuld 1: lösenord i klartext (Yasmin, 01:00–04:00)

**Före (M0).** `api/src/routes/auth.js` sparade lösenordet som `plaintext:${password}` vid registrering och jämförde det som text vid inloggning.

![M0 auth.js lösenord i klartext](image-2.png)
![M0 auth.js lösenord i klartext](image-3.png)

**Efter (M8).** `api/src/lib/password.js` skapar ett slumpmässigt salt och hashar med scrypt. Jämförelsen sker med `timingSafeEqual`. Skulden är betald i M8 (PR #119 och #120).
![password.js, scrypt och salt](image-4.png)

## 3. Arkitekturen (Henrik, 04:00–07:00)

Flödet går från webbläsaren till nginx (Vue-klienten), vidare till API:t och sedan till Postgres, MongoDB, Azure Function och Contentful. GitHub Actions bygger och driftsätter.

```mermaid
flowchart TB
  User["Användare (webbläsare)"]
  Editor["Redaktör"]

  subgraph GH["GitHub (CI/CD & Registry)"]
    Actions["GitHub Actions (CI/CD, OIDC)"]
    GHCR["GHCR (api- & client-images)"]
  end

  subgraph ACA["Azure Container Apps – utpost-staging (swedencentral)"]
    Nginx["Klient / nginx (client/, Vue SPA, port 80, publik HTTPS)"]
    API["Express / GraphQL Yoga (api/, port 4000)"]
    PG[("Postgres 16 (localhost:5432)")]
    Mongo[("MongoDB 8.2 (localhost:27017)")]
  end

  subgraph AZFN["Azure Functions – Flex Consumption (swedencentral)"]
    Fn["Azure Function: process-image (functions/, Node 22)"]
  end

  subgraph CMS["Contentful (SaaS)"]
    CAPI["Delivery & Preview API"]
    Webhook["Webhook (Publish / Unpublish)"]
  end

  User -->|"HTTPS (SPA, /api, /graphql)"| Nginx
  Nginx -->|"HTTP proxy (/api, /graphql)"| API
  API -->|"SQL (turer, guider, användare, foton)"| PG
  API -->|"Mätpunkter via DataLoader"| Mongo
  API -->|"HTTPS POST + x-functions-key"| Fn
  API -->|"HTTPS GET + Bearer-token (60 s cache)"| CAPI

  Editor -->|"Redigerar & publicerar"| CAPI
  CAPI -->|"Trigger"| Webhook
  Webhook -->|"HTTPS POST /api/cms/webhook + X-Utpost-Webhook-Secret"| Nginx

  Actions -->|"Bygger & pushar SHA-taggade images på main"| GHCR
  Actions -->|"OIDC deploy + /api/health & GraphQL-röktest"| ACA
  ACA -.->|"Pullar SHA-taggade images"| GHCR
  Actions -->|"OIDC deploy av functions/ + röktest"| Fn
```



## 4. Beslut: hosting (Sheyma, 07:00–10:00)

Vi valde Azure Container Apps som skalar till noll. Det håller kostnaden nere. Priset är att första laddningen tar längre tid och att testdata försvinner. Beslutet och alternativen finns i [hosting.md](decisions/hosting.md).

## 5. Kända brister (Yasmin, 10:00–11:00)
`docs/known-issues.md`

**KI-05.** En omladdning loggar ut användaren, eftersom token bara finns i minnet. Det är priset för att inte lagra token i `localStorage` (M0-skuld 9).

**KI-09.** Staging startar med tomma databaser när den har skalat till noll, så demokonton och data behöver skapas om.

![K1-05](image-5.png)
![K1-09](image-6.png)

Bevis för KI-05: inloggad på Min sida, sedan omladdning.

![Inloggad före omladdning](image-7.png)

F5, blir utloggad
![Efter omladdning: omdirigerad till /logga-in](image-8.png)

## 6. Avslutning och version (Henrik, 11:00–12:00)

Version och publik adress. **Uppdateras när v1.0 har taggats efter M12.** Tills dess gäller SHA:n från `/api/health` ovan.

