# Beslutsdokument: CMS

**Datum:** 20/11 - 2026

**Beslut:** Redaktionens innehåll, guidernas brödtext och notiserna, bor i Contentful så att redaktörerna kan ändra och publicera utan en utvecklare. Strukturerad data och relationer ligger kvar i Postgres, och ett stabilt guide-ID kopplar ihop systemen.
**Ändrat beslut:** Beslutet ändrades inte. Modellen avgränsades efter
implementationen: strukturerad guide-/notisdata stannar i Postgres och
redaktionellt innehåll ligger i CMS:et.

**CMS:** Contentful

**Innehåll som bor i CMS:et:**
* guidens brödtext som rich text (rubriker, stycken, punktlistor, fet och kursiv text, länkar)
* guidens titel och slug (kopior, så att redaktören ser vilken guide den redigerar)
* utkast och publicerat för guidernas text
* redaktionens notiser

**Innehåll som bor i databasen:**
* användare, roller och inloggning
* turer och vem som genomförde dem, och kopplingen mellan tur och guide
* användarnas uppladdade foton, GPS-spår och mätpunkter
* guidens region, svårighetsgrad, längd, huvudbild och författare
* guidens titel, slug och `published` (sanningskällan för listor och sökning)
* det stabila guide-ID:t

## Bakgrund

Redaktionens innehåll låg som `body_html` i Postgres och sattes in i klienten med `v-html`. Varje rättning blev ett mejl till en utvecklare, och rå HTML på upp till 50 000 tecken (`bodyHtml` i `api/src/lib/schemas.js`) var ett ställe där skript kunde smita in (M8, A05).

## Innehållsmodellen

| Innehållstyp | Fält | Typ | Varför ett eget fält |
|---|---|---|---|
| guide | `guideId` | Heltal | Stabil nyckel till raden i Postgres, eftersom seeden slumpar sluggarna. |
| guide | `slug` | Kort text | Reservnyckel om `guideId` saknas. |
| guide | `title` | Kort text (visningsfält) | Redaktören ser vilken guide den redigerar. |
| guide | `body` | Rich text | Själva texten, som ett träd av block i stället för HTML. |
| notis | `rubrik` | Kort text | Notisens rubrik. |
| notis | `niva` | Kort text (`info`, `varning`) | Hur viktig notisen är. |
| notis | `text` | Rich text | Notisens text. |
| notis | `guideSlug` | Kort text | Kopplar notisen till en guide. |

**Innehåll eller data?** Det redaktörerna skriver, alltså brödtext och notiser, är innehåll och flyttar. Det som klienten filtrerar, söker och sorterar på (region, svårighetsgrad, längd), och det som ingår i relationer (`tours.guide_id` → `guides(id)`), är data och stannar i Postgres. Region, svårighetsgrad, längd och bild skapades först även i Contentful men används inte av koden. En redaktör hade kunnat ändra dem utan att något hände på sajten. De ska tas bort ur innehållstypen så att modellen ovan är den som gäller. Notiser och redaktionell brödtext hämtas från Contentful. Guidernas grunduppgifter ligger i PostgreSQL.

**Två ställen.** Titel och slug finns i båda systemen. Postgres är sanningskällan, och Contentful-kopian finns för redaktören. `published` i Postgres filtrerar populära guider men används inte i den vanliga guidelistan. Publiceringen i Contentful styr om texten visas. Migreringsskriptet sätter publiceringen i Contentful utifrån `published` i Postgres. Efter det synkas de inte automatiskt: avpublicerar en redaktör en guide i Contentful listas den fortfarande, men utan text. Det är en känd brist som vi löser om redaktionen börjar avpublicera guider.

**Hur hittar API:et rätt post?** Postgres-id:t blir entry-ID `utpost-guide-<id>` och fältet `guideId`. `guideBody()` matchar på dem först och på slug i andra hand. Seeden skapar alltid guide 1–40 (`RESTART IDENTITY`), så kopplingen håller även när staging seedar om vid kallstart (`SEED_ON_START`). De fem guider som är opublicerade i seeden blir utkast i Contentful.

**Notis–guide.** Vi behåller `guideSlug` i stället för ett `Reference`-fält. Det är enklare i resolvern, och notiserna kan sättas upp utan att guiderna finns i CMS:et. Priset är att sluggen kan stavas fel, och att kopplingen bryts om sluggen ändras.

## Alternativ

| | Det vi valde | Det vi valde bort |
|---|---|---|
| Vad det är | Contentful, ett hostat headless CMS. | Markdown-filer i repot. |
| Vem kan redigera, och hur | Redaktörerna, i Contentfuls webbgränssnitt. | Den som kan git: ändring, pull request och deploy. |
| Utkast och förhandsgranskning | Inbyggt: utkast, publicerat, och ett preview-API. | Utkast blir grenar. Förhandsgranskning kräver en egen miljö. |
| Vad det kostar oss | Gratisnivå med tak: 100 000 anrop i månaden, sju skrivningar per sekund. Ingen drift. Låg inlåsning, eftersom bara `api/src/cms/` känner till Contentful. | Inga pengar och ingen inlåsning, men varje ändring kräver en deploy och redaktörerna måste lära sig git. |

## Motivering

Redaktionen ändrar guider och notiser några gånger i veckan och redaktörerna kan inte koda så i dag mejlar de ändringar till oss. Contentful låter dem rätta och publicera utan oss. Gratisnivån räcker: med en minuts cache gör API:et högst ett anrop i minuten per innehållstyp, och en publicering som syns inom en minut (direkt med webhooken) är acceptabel för innehåll som ändras sällan. Markdown i repot hade flyttat problemet från databasen till git i stället för att lösa det.


## Vad som hade fått oss att byta

- om månadsförbrukningen når 100 000 anrop eller 80 % av taket i två på varandra följande månader omprövar vi planen och mäter hur cache- och webhookflödet kan minska läsanropen.
- om redaktionen behöver fler språk, godkännandesteg eller fler än den nuvarande redaktionsrollen inom ett år väljer vi ett CMS eller arbetsflöde som stöder dessa krav.

## Konsekvenser

**När CMS:et är nere eller avstängt.** Titel, region, svårighetsgrad och längd kommer från Postgres, så guidesidan laddas alltid. Avstängt (inga nycklar, som i pipelinen) ger en tom text utan nätverksanrop. Är CMS:et nere svarar API:et efter högst fem sekunder med det senast cachade innehållet, och efter en omstart med en tom text. Redaktörerna kan varken ändra, förhandsgranska eller publicera förrän det är tillbaka.

**Hur länge dröjer en publicering?** Högst 60 sekunder (`CMS_CACHE_SECONDS`), eftersom cachen skyddar månadstaket. Webhooken tömmer cachen när redaktören publicerar, så då syns ändringen direkt.

**Hur många anrop gör migreringen?** Cirka 120 per körning, ungefär 0,12 % av månadstaket. Skriptet väntar 200 ms mellan anropen (högst fem per sekund) och vid `429` väntar det enligt `X-Contentful-RateLimit-Reset` och försöker igen. Fasta entry-ID gör att omkörningar inte skapar dubbletter.

**Vid byte av CMS** skrivs bara `api/src/cms/contentful.js` och de två skripten i `scripts/` om. Schemat, resolvers och klienten ändras inte.
