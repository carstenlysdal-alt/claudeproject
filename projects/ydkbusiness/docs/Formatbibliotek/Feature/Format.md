# Feature (Business Portraits og erhvervsfortællinger)

## Formål

At fortælle større historier om erhvervsledere, virksomheder, iværksættere og forandringer i erhvervslivet. En Feature skal give læseren en forståelse, som en nyhed ikke kan: hvordan noget er blevet, som det er, og hvad det betyder nu.

yRails-style: **Feature** (aktiv). Business Pro genbruger den.

## Hvornår

Erhvervsportrætter, ledelsesfilosofi, AI-transformation, generationsskifter, kriser, væksthistorier og markante forretningsmodeller. Der skal være en person, en virksomhed eller en bevægelse at følge, og en grund til, at historien er værd at læse nu.

Ikke Feature: en nyhed, der skal forklares hurtigt (Standard), eller en tese om betydning uden fortælling (Quick Analysis).

## Læserforløb

Åbningen er konkret og dokumenteret og griber læseren. Hurtigt efter får læseren at vide, hvorfor historien er relevant nu. Derefter skifter hvert afsnit perspektiv: konteksten, det konkrete eksempel, modsætningen, betydningen. Til sidst har læseren lært noget nyt og står tilbage med et spørgsmål, historien ikke har lukket.

En Feature skal kunne læses til ende uden »Hvad sker der?«-boksen. Fortællingen bærer sig selv.

## Opbygning

| Felt | Indhold | Grænse |
|---|---|---|
| Titel | Et udsagn, der rummer fortællingens spænding. | 60–95 tegn |
| Manchet | Hvem, hvad og hvorfor nu. | 25–35 ord |
| Åbning | Et dokumenteret konkret udgangspunkt: et tal, et sted med kildebelæg, et ordret citat. Ikke opdigtet scene. | 1–3 afsnit |
| Nutidig relevans | Hvorfor historien er værd at læse nu. | Inden for første fjerdedel |
| Forløb | Mellemrubrikker med eget skift: kontekst, konkret eksempel, modsætning, betydning. | 3–6 stk. |
| Stemmer | Mindst én navngiven, ordret citeret kilde. | Mindst 1 |
| Modperspektiv | En kilde eller et tal, der trækker i den anden retning. | Altid |
| Pullquote | Ét ordret citat, markeret i layoutet. | 0–1 |
| Faktaboks | Virksomhed og person, hvis historien handler om dem. | 0–1 |
| Slutning | Det, der er åbent eller kommer næste. Ikke en opsummering. | 1–3 sætninger |
| Kilder | Primære kilder og interviews med link eller dato. | Altid |

**Længde.** Notion fastsætter intet ordtal: længden følger materialets substans. Mit forslag er 700–2.000 ord. Kandidaterne i biblioteket har cirka 860 (FEA-02), 700 (FEA-03) og 287 ord (FEA-01). De to første ligger i bunden af forslaget.

**»Hvad sker der?«-boksen** er ikke en del af Feature i Notion. Mockuppen viser den på Marokko-artiklen, fordi `article()` bruger samme skabelon til alle styles. Anbefaling: skjul den for Feature.

## Sprog

Fortællende og præcis. Længere sætninger end i Standard er tilladt, men hver rummer stadig én idé. Billedsprog kun hvis det er sandt og kan dokumenteres. Ord som »karismatisk«, »visionær« og »skæbnesvanger« kræver belæg i et citat eller et forløb.

Citater er ordrette. Personens egne påstande attribueres og efterprøves, hvor det er muligt: »siger han«, »ifølge selskabet«.

## Journalistiske krav

- **Intet opdigtet.** Ingen scener, citater, motiver eller sanseindtryk, som kilderne ikke dokumenterer. Åbningen bygger på noget, redaktionen kan pege på.
- **Interview er centralt.** AI forbereder research og struktur. Interviews og menneskelig kontrol er forudsætningen. Uden interview eller primære dokumenter, der bærer personen, leveres ingen Feature.
- **Egne kilder først:** egne interviews, årsrapporter, offentlige dokumenter, virksomhedsdata, tidligere udtalelser, medarbejdere, kunder, konkurrenter og eksperter.
- **Modperspektiv skal med.**
- **Ukendt skrives ud.** (»Købsprisen er ikke offentliggjort.«)

Fælles regler: [Faelles-regler.md](../Faelles-regler.md).

## Sådan ser det ud

Samme `article()` som Standard, men med udstilling, som Notion beskriver for Feature: stort portræt eller miljøbillede, rubrik og manchet, evt. fremhævet citat, faktaboks, relaterede historier og evt. video eller lyd.

I mockuppen i dag:

- Mærket »Feature« i mono, kategori, titel (42 px), manchet (20 px).
- Hovedbillede 16:9, bredere end teksten (margin −40 px).
- Brødtekst med mellemrubrikker, graf (`::chart`) og kildeliste.

Ikke bygget endnu: pullquote-komponent, faktaboks om person og virksomhed, lyd eller video, og et Feature-layout uden »Hvad sker der?«. De skal bygges, før Feature adskiller sig fra Standard andet end med et mærke.

## Afvigelser

- Marokko-artiklen er den eneste Feature i mockuppen. Den er en erhvervsfortælling om kapital og verdenshandel uden en navngiven person, der taler. Stifteren Omar El Kadiri nævnes, men citeres ikke. Se FEA-01.
- Læsetiden (»4 min.«) er håndsat. 287 ord er under to minutter.

## Kvalitetstjek

- Er åbningen noget, redaktionen kan dokumentere?
- Er der en navngiven, ordret citeret stemme?
- Står relevansen »hvorfor nu« i første fjerdedel?
- Er der et modperspektiv?
- Er hvert citat fundet i transskriptionen eller dokumentet?
- Slutter teksten på noget åbent og ikke på en opsummering?

## Records

Se [records/](records/). Tre kandidater, alle betingede: FEA-02 (IT-konsulenter og AI) og FEA-03 (Mærsk og overkapacitet) er best practice-eksempler leveret af redaktionen 21. december 2026. FEA-01 (Marokko) er den korte version fra mockuppen. Notion kræver tre til fem godkendte.

FEA-02 og FEA-03 er dokumentbaserede og har ingen interview. De viser, hvordan en Feature kan bære sig på kilder, revision og modperspektiv, men ikke hvordan en navngiven stemme føres ind. Emner, der kræver interview, før nogen tekst skrives (ikke vedtaget): Rasmus Errboes turnaround i Ørsted, Michael Leiters' omlægning af Porsche og Omar El Kadiri og Globex.
