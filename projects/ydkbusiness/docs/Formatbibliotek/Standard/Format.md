# Standard (Business News)

## Formål

Almindelig, dækkende erhvervsjournalistik om virksomheder, brancher, økonomi og erhvervspolitik. Læseren skal forstå, hvad der er nyt, hvad tallene viser, og hvad der endnu er uafklaret.

yRails-style: **Standard** (aktiv). Business Pro bruger Y's eksisterende Standard-struktur og CMS-kontrakt. Den skal ikke have en særskilt nyhedsstruktur uden en dokumenteret grund.

## Hvornår

Regnskaber, opkøb, investeringer, erhvervspolitiske beslutninger, ordrer, ledelsesskifter og andre væsentlige virksomhedsnyheder, hvor flere fakta, kilder eller stemmer skal samles.

Ikke Standard: en enkelt oplysning fra én kilde (Bulletin), en tese om betydning (Quick Analysis) eller en fortælling om en person (Feature).

## Læserforløb

Læseren når titel og manchet først og skal kunne gengive nyheden derfra. Boksen »Hvad sker der?« giver de fire fakta, der bærer sagen. Brødteksten giver dokumentationen, tallene og det, der endnu ikke er afklaret. Kildelisten giver mulighed for at kontrollere.

Læsere, der stopper efter boksen, skal stadig have hele nyheden. Derfor må boksen ikke gentage manchetten, og brødteksten må ikke være en forlænget udgave af boksen.

## Opbygning

| Felt | Indhold | Grænse |
|---|---|---|
| Titel | Nyheden med spændingen i. Ofte to led, delt af tankestreg: det nye og det, der trækker den anden vej. | 55–95 tegn |
| Manchet | Det, titlen ikke kan bære: hvem, hvor meget, hvorfor nu. | 1–3 sætninger, 18–35 ord |
| Hvad sker der? | Fire punkter, hvert med ét faktum, helst med tal eller dato. | 1 sætning pr. punkt |
| Åbning | Nyheden eller spændingen i et til to afsnit. | Før første mellemrubrik |
| Mellemrubrikker | Konkrete udsagn, ikke emner. »Milliarder til aktionærerne«, ikke »Aktionærer«. | 2–4 stk., 2–6 ord hver |
| Graf | Kun når to til fire tal med samme enhed sammenlignes. | 0–1 |
| Faktaboks | Tidslinje eller begreber, når de hjælper forståelsen. | 0–1 |
| Slutning | Det, der afgør næste skridt, eller det, der ikke er afklaret. Aldrig en opsummering. | 1–3 sætninger |
| Kilder | Mindst to, heraf mindst én primær. Hver med link. | Altid |

Brødtekst: 230–700 ord, målt uden »Hvad sker der?«, faktabokse og rubrikker. De fire kandidater i biblioteket ligger på 230, 258, 500 og 676. Længden følger materialet, ikke et mål.

**Mindstekravet to kilder** er mit forslag. Notion nævner »flere fakta, kilder eller stemmer«, men fastsætter intet tal.

## Sprog

Nyheden først. Derefter dokumentation, centrale tal, reaktioner, baggrund og næste skridt. Sætninger med en idé. Afsnit med en til tre sætninger.

Mellemrubrikker er udsagn, som kan stå alene i en oversigt. Titlen er et udsagn, aldrig et emne eller et spørgsmål.

Selskabets egne vurderinger står i attribution: »ifølge Vestas«, »Energinet oplyser«. Når en tolkning er redaktionens, står den uden attribution og med belæg.

## Journalistiske krav

- Identificér, hvad der er nyt. Det står i første afsnit.
- Verificér tal, datoer, navne og roller.
- Skeln mellem selskabets påstand og det dokumenterede forhold.
- Find originalkilden. En pressemeddelelse er materiale, ikke bekræftelse.
- Skriv det ukendte ud (»Salgsprisen er ikke offentliggjort«).
- Brug modvægten, når kilden har den (et fald ved siden af en stigning, en begrænsning ved siden af en mulighed).
- Sammenlign aldrig absolutte tal mellem lande eller selskaber af forskellig størrelse uden at sige det, eller uden at normalisere.

Fælles regler: [Faelles-regler.md](../Faelles-regler.md).

## Sådan ser det ud

Komponenten er `article()` i `v2.js`, sidens bredde 720 px.

1. Mærker i mono: stilen (»Standard«), evt. »Business Pro« eller »DI-medlemmer«, kategori.
2. Titel, 42 px, 600.
3. Manchet, 20 px.
4. Bylinje i mono: afsender · tid · læsetid, og knappen »Lyt«.
5. Hovedbillede 16:9 med kredit og licenslink.
6. Boksen **Hvad sker der?** i kortfarve, fire punkter.
7. Brødtekst, 18 px, linjehøjde 1,7, mellemrubrikker i 24 px.
8. Graf (`::chart`) som vandrette søjler med kilde. Markeret værdi i blåt.
9. Faktaboks (`:::factbox`) med tyk topstreg.
10. »Redaktionsvisning: kilder (ikke til publicering)«, foldet sammen.
11. »Læs videre«, tre kort.

Indholdsformatet i `content.js`: `points` (fire strenge), `body` med `## mellemrubrik`, `::chart nøgle` og blokke som `:::factbox Titel` … `:::`, og `sources` som liste af [tekst, link].

## Afvigelser

- **Læsetid.** `min` er håndsat i mockuppen. Vestas står på »3 min.« med en brødtekst på 230 ord; ved 200 ord pr. minut er det omkring to minutter, også med manchet og punkter. Læsetiden bør beregnes af ordtallet.
- **Billedkredit.** På de biz-artikler, jeg har læst, står kreditten som »Foto: Unsplash« uden kilde- og licenslink (`pic.page` mangler). Standard bør have licenslink som på Vestas-artiklen.
- **Links.** Kilderne til to af de fire records (STD-03 og STD-04) står som tekst uden link i v2.

## Kvalitetstjek

- Kan læseren gengive nyheden ud fra titel og manchet?
- Gentager »Hvad sker der?« ikke manchetten ordret?
- Er hver mellemrubrik et udsagn?
- Er selskabets påstande attribueret, og står det ukendte skrevet ud?
- Slutter teksten på det, der afgør næste skridt, og ikke på en opsummering?
- Er der mindst to kilder med link, og kan hvert tal findes i en af dem?

## Records

Se [records/](records/). Fire kandidater: STD-01 til STD-04. Notion kræver tre til fem godkendte. De fire er kandidater, indtil chefredaktøren har godkendt dem. Tre af mockuppens elleve biz-artikler (Porsche, Ørsted, Terma) er ikke indlagt, fordi de bygger på Reuters, Børsen og TechSavvy Media og ikke på primærkilder. Seks (nr. 1, 2, 4, 6, 8 og 9) har jeg ikke gennemgået til bunds.
