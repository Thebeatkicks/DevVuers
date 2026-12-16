# Demo – Utpost

## Förberedelser

- [ ] Appen väckt minst tio minuter före presentationen (öppna staging-adressen och logga in).
- [ ] Demokonto skapat efter väckningen, eftersom staging startar med tomma databaser (KI-09).
- [ ] Inloggning, valda vyer och demodata kontrollerade.
- [ ] Presentationsdator och reservmaterial kontrollerade.
- [ ] Visad version/commit: **[SHA från /api/health]** (M12). v1.0 taggas efter M12 och visas vid slutredovisningen.
- [ ] Publik adress: https://utpost-staging.livelystone-51f31c82.swedencentral.azurecontainerapps.io/

## Körschema – 12 minuter

| Tid | Moment | Visas konkret / klick | Vem | Reservfil |
|---|---|---|---|---|
| 00:00–01:00 | Utpost och problemet vi tog över | Startsidan, sedan Guides i staging | Sheyma | [reserv punkt 1](demo-reserv.md) |
| 01:00–04:00 | M0-skuld 1 (klartextlösenord), före och efter | `git show M0:api/src/routes/auth.js` (rad 12 och 22), sedan `api/src/lib/password.js` | Yasmin | [reserv punkt 2](demo-reserv.md) |
| 04:00–07:00 | Arkitekturen i README och flödet genom appen | README-diagrammet, sedan startsidan, Guides och inloggning | Henrik | [reserv punkt 3](demo-reserv.md) |
| 07:00–10:00 | Beslut: hosting (Azure Container Apps, skalar till noll) | `docs/decisions/hosting.md`: val, alternativ, pris och bevis | Sheyma | [reserv punkt 4](demo-reserv.md) |
| 10:00–11:00 | Känd brist: KI-05 och KI-09 | `known-issues.md`, sedan omladdning på Min sida | Yasmin | [reserv punkt 5](demo-reserv.md) |
| 11:00–12:00 | Avslutning och version | `/api/health` och startsidan (v1.0 efter M12-taggen) | Henrik | [reserv punkt 6](demo-reserv.md) |

Talartid/rad: Sheyma 4 min (rad 1 och 4), Yasmin 4 min (rad 2 och 5), Henrik 4 min (rad 3 och 6). 

## Reserv om molnet inte svarar

Material: skärmdumpar av varje moment, samlade i [demo-reserv.md](demo-reserv.md).

Exakt sökväg i repot: `docs/demo-reserv.md` (bilderna ligger i `docs/`).

Ansvarig, reservens version och datum: Yasmin, [commit-SHA eller PR-nummer], 2026-12-15.

Så öppnar vi och växlar till reserven: Om molnet inte svarar öppnar vi `docs/demo-reserv.md` i VS Code, startar förhandsgranskningen (Ctrl + Shift + V) och går igenom punkt 1–6 i ordning. Talarbytena är desamma som i körschemat.

Provöppnad på presentationsdatorn av/datum: [namn, datum]. Gör detta innan ni skriver något här.

## Generalrepet fredag 11/12

Planerad tid enligt uppgiften: **13:00**, körschema före lunch och reserv före genrepet.

Faktiskt genomfört datum/tid: **Genomfördes ej**.

Åhörande team och deltagare: **-**.

Uppmätt längd: **-**.

Responsmall / underlag: **-**.

| Vad genrepet visade | Respons | Vad vi ändrade | Ansvarig / PR / omtest |
|---|---|---|---|
| [FYLL I] | [FYLL I] | [FYLL I] | [FYLL I] |

Om genrepet missats: **genomförs Torsdag 17/12**.
