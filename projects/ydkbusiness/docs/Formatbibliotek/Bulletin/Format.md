# Bulletin (Business Bulletin)

## Formål

Én afgrænset, væsentlig erhvervsoplysning, hurtigt og præcist. Læseren skal kunne handle på den eller viderebringe den på under et minut.

yRails-style: **Bulletin** (aktiv). Notion beskriver den som cirka 100 ord, fire korte afsnit og ét nyhedspunkt fra ét materiale. Mockuppen viser samme indhold som lead og tre punkter. Det er to former af samme tekst.

## Hvornår

En ny regnskabsoplysning, en selskabsmeddelelse, en ordre, en investering, en ledelsesændring, en vedtaget lov eller et nyt datapunkt. Ét punkt, én primærkilde.

Ikke Bulletin: en nyhed, der kræver sammenligning af flere kilder (det er Standard), eller en tolkning (det er analyse).

## Læserforløb

Læseren møder først titlen på forsiden, i feedet og i morgenbriefen og afgør dér, om notitsen skal læses. Hvis ja, foldes den ud og viser tre punkter. Den, der vil kontrollere, klikker videre til kilden.

Hvert trin skal kunne stå alene. Titlen er nyheden. Leaden er nyheden med afsender. Punkterne er dokumentationen.

## Opbygning

| Felt | Indhold | Grænse |
|---|---|---|
| Titel | Nyheden som udsagn. Afsender eller sagen er subjekt. | 40–65 tegn |
| Lead | Hvad og hvem, én sætning. Gentager ikke titlen. | 70–110 tegn |
| Punkt 1 | Det konkrete, der er sket. | 10–25 ord |
| Punkt 2 | Tal, omfang, tidsramme. | 10–25 ord |
| Punkt 3 | Det, der udestår, ikke er oplyst eller virker som modvægt. | 10–25 ord |
| Kilde | Navn, link og afsender. | Altid |
| Tid | Dag og klokkeslæt, hvis kilden har det. | Valgfrit |
| Kategori | Ét ord eller to. | Altid |

Samlet tekst: 55–80 ord inklusive titel. Ingen mellemrubrikker, ingen faktabokse, ingen grafer.

I fire af de otte notitser fra v2 (Energinet, KMD, Q-Interline, Aarsleff) ender tredje punkt på det ukendte eller en modvægt: »godkendelser udestår«, »værdi ikke offentliggjort«, »ordrens værdi er ikke oplyst«, »færre tilbudsmuligheder«. Det er formatets stærkeste greb. Rummer kilden intet ukendt, er punkt 3 det næste dokumenterede faktum, aldrig fyld.

## Sprog

Aktive, korte sætninger. Datid, når noget er sket, nutid for tilstande. Verbet følger kildens status: »vil investere« er en plan, »har vedtaget« er en afgørelse.

Titlen bruger afsender eller sag som subjekt: »Energinet vil investere op mod 94 milliarder«. Ingen spørgsmål i titlen. Ingen ord, der vurderer uden at dokumentere.

Hvis titlen bruger et tal, skal tallet stå igen i punkterne med sin sammenhæng.

## Journalistiske krav

- Én klart identificeret primærkilde: selskabsmeddelelse, regnskab, børsmeddelelse eller myndighedsmeddelelse. Sekundær kilde kun, hvis originalen ikke findes. Så skal kildens status stå i teksten.
- Hold teksten inden for kildens dokumentation. Ingen baggrund, ingen vurdering, ingen spekulation.
- Selskabets egne påstande attribueres.
- Det ukendte skrives ud.
- Opfind ikke kontekst for at fylde formatet.

Fælles regler: [Faelles-regler.md](../Faelles-regler.md).

## Sådan ser det ud

Komponenten er `details.bull` i `v2.js`, fire steder:

- **Forsiden:** sektionen »Business Bulletin« i to kolonner (`.bulls`).
- **Notitser:** `#notitser`, alle notitser, med fokus på den valgte (`#notitser/energinet`).
- **Seneste:** lille liste med klokkeslæt og titel (`.list`).
- **Business Live:** de fire nyeste fra i dag.

Lukket: miniature på 96 × 72 px (valgfri, billedkredit i `title`), kategori og dato/klokkeslæt i mono, titel (17 px, 600), lead (14 px) og teksten »+ 3 punkter«. Åben: tre punkter som punktliste, billedkredit med licenslink, linjen »Kilde: [navn] · [afsender]«.

## Afvigelser

- Notion siger fire afsnit. Mockuppen bruger lead og tre punkter. Før yRails-style og mock bruger samme felter, skal det besluttes, om punkterne bliver afsnit.
- Notitserne har ikke et felt til »status for kilde«, hvis en sekundær kilde bruges.

## Kvalitetstjek

- Er titlen nyheden, og er verbet den rigtige status (plan eller afgørelse)?
- Står titlens tal i punkterne?
- Er punkt 3 det ukendte eller modvægten, hvis kilden har den?
- Er alt inden for kildens ord?
- Kan en læser, der kun ser titel og lead, gengive nyheden korrekt?

## Records

Se [records/](records/). Otte kandidater: BUL-01 til BUL-08. Alle notitser i `output/v2/content.js` er dermed indlagt.
