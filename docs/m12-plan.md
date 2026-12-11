# Plan för M12

Planerad leverans: tisdag **15 december 2026 kl. 23:59**, Europe/Stockholm. Team: Sheyma, Yasmin, Ella och Henrik.

Detta dokument planerar arbetet. Inga användartester, rättningar, arkitekturskisser, beslutsändringar, genrep eller releasetaggar har genomförts genom denna planering. Mallarna för kända brister och demo i den inklistrade uppgiften var tomma; de nya dokumenten är arbetsmallar utifrån uppgiftens krav, inte återgivna lärarmallar.

## Startkontroll 11 december

- Underlag: origin/main `69203422619cb4ac26cf01e04ea7036cf2765224`.
- Senaste tidigare tagg är M10. M11 saknas; instruktionen tillåter M11 **eller senaste taggen**. Skapa inte en historisk tagg utan separat kontroll.
- [CI-körning 48746304058](https://github.com/Thebeatkicks/DevVuers/actions/runs/48746304058) har åtta gröna jobb, inklusive Deploy → Azure staging och Deploy → Azure Functions.
- README har molnadress och uppstartsinstruktioner, men saknar arkitekturskiss. Oberoende start på färsk klon återstår.
- debt.md finns men har åtta omnumrerade poster; alla tolv M0-poster behöver återkopplas och status granskas.
- Sju beslutsdokument finns. API, databas, hosting och serverless saknar rubriken `Vad som hade fått oss att byta`. Rendering har motsvarande innehåll under annan rubrik. CMS och AI har rubriken men behöver granskas.
- known-issues.md och demo.md saknades; denna branch tillför tomma arbetsmallar.
- Rapporten låg i öppen PR #154 vid fjärrkontrollen. Den mergas separat av teamet; M12-planen ersätter inte rapporten eller individuell teknisk motivering.
- Första live-anropet till stagingens health gav HTTP 502; nästa gav `ok: true`, friska Postgres/MongoDB och SHA `69203422619cb4ac26cf01e04ea7036cf2765224`, samma som kontrollerad main. Användarflöden och eventuell återkommande åtkomstbrist måste ändå granskas inom #155.

**Bedömning:** underlag finns för att starta M12, med åtkomstkontrollen högst prioriterad. Detta är inte ett godkännande för att tagga M12. Inloggning och fullständiga användarflöden är inte provade i planeringen.

## Uppgifter att fördela

Alla issues är otilldelade. Välj en ansvarig och en annan granskare per uppgift. Varje repoändring lämnas som PR.

| Ordning | Issue | Ansvarig | Granskare | Beroende |
|---|---|---|---|---|
| Först | [#155 Molnappen och kända brister](https://github.com/Thebeatkicks/DevVuers/issues/155) | [VÄLJ] | [VÄLJ] | Kritiska fynd ger egna rättningsissues/PR:ar |
| Direkt | [#156 Demo, reserv och genrep](https://github.com/Thebeatkicks/DevVuers/issues/156) | [VÄLJ; alla presenterar] | [ANNAT TEAM] | Körschema/reserv före genrep; använd verifierade moment |
| Därefter | [#157 Alla tolv M0-skulder](https://github.com/Thebeatkicks/DevVuers/issues/157) | [VÄLJ] | [VÄLJ] | Stäm av mot #155 och rapporten |
| Parallellt | [#158 README och arkitektur](https://github.com/Thebeatkicks/DevVuers/issues/158) | [VÄLJ] | [VÄLJ annan provläsare] | Färsk klon; samordna med besluten |
| Parallellt | [#159 Beslut: API, databas, rendering](https://github.com/Thebeatkicks/DevVuers/issues/159) | [VÄLJ] | [VÄLJ] | Aktuell main |
| Parallellt | [#160 Beslut: hosting, serverless, CMS, AI](https://github.com/Thebeatkicks/DevVuers/issues/160) | [VÄLJ] | [VÄLJ] | Samordna stagingbedömning med #155 |
| Sist | [#161 Slutgranskning, M12 och inlämning](https://github.com/Thebeatkicks/DevVuers/issues/161) | [VÄLJ] | [VÄLJ] | #155–#160 klara och mergade |

## Tidsplan

- Fredag 11/12: uppgiften anger körschema före lunch och genrep kl. 13. Om det redan missats, dokumentera faktisk status och samordna ersättning; fyll aldrig i påhittad respons.
- Fredag eftermiddag och måndag 14/12: README, arkitekturskiss, skulder och beslut. Kritiska fel går alltid först.
- Tisdag 15/12: oberoende slutgranskning, alla PR:ar till main, grön pipeline inklusive deploy, SHA-kontroll, M12-tagg och Canvas-länkar senast 23:59.
- Onsdag 16/12: förklara en accepterad brist vid uppföljningen. Rapportens separata deadline är 23:59.
- Fredag 18/12: v1.0 på committen som kör i molnet senast 09:00; redovisning på förmiddagen enligt separat körschema.

## Leveransgrind – fylls i av teamet senare

- [ ] #155–#160 klara, granskade och mergade; inga kritiska brister kvar.
- [ ] [README](../README.md), [debt.md](debt.md), [known-issues.md](known-issues.md), [demo.md](demo.md) och alla beslut stämmer med slutlig main.
- [ ] Platshållare ersatta i leveransdokumenten; granskare och bevis dokumenterade.
- [ ] Senaste main-körning är grön med alla jobb och deploy; health-SHA matchar avsedd commit.
- [ ] Teamet sätter och pushar M12. Befintliga taggar flyttas aldrig.
- [ ] En person skickar de fem efterfrågade länkarna i Canvas.

Efter M12 är det feature freeze: bara rättningar, inga nya funktioner eller nya kontroller i pipelinen. v1.0 taggas senare på den verifierat deployade committen. Taggning startar ingen deploy.
