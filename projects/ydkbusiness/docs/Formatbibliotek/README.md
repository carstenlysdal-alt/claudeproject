# Formatbibliotek: Bulletin, Standard og Feature

Biblioteket dokumenterer, hvordan tre af Business Pros journalistiske formater skrives, hvordan de ser ud i v2-mockuppen, og hvilken prompt der får en model til at skrive dem. Hvert format har en række records: tekster, der viser, hvordan formatet ser ud, når det virker.

Udgangspunkt: Notion, »10 · Redaktionelle styles og formater« (16. december 2026), mockuppen `output/v2` og `docs/Redaktion - Formater-og-klummer.md`. Skrevet 21. december 2026.

## Indhold

```
Formatbibliotek/
├── README.md
├── Faelles-regler.md            Sprog, journalistik, arbejdsgang, tjekliste
├── Bulletin/   Format.md  Prompt.md  Annoteringer.md  records/  (BUL-01 … BUL-08)
├── Standard/   Format.md  Prompt.md  Annoteringer.md  records/  (STD-01 … STD-04)
└── Feature/    Format.md  Prompt.md  Annoteringer.md  records/  (FEA-01 … FEA-03)
```

| Format | yRails-style | Formål | Records |
|---|---|---|---|
| [Bulletin](Bulletin/Format.md) | Bulletin | Én oplysning, én kilde, 55–80 ord | 8 kandidater |
| [Standard](Standard/Format.md) | Standard | Dækkende erhvervsnyhed med flere kilder | 4 kandidater |
| [Feature](Feature/Format.md) | Feature | Fortælling om person, virksomhed eller forandring | 3 kandidater |

Records er rene artikler: titel, tekst og kilder, uden kommentarer. Redaktionelle noter (style og formål, begrundelse, hvad AI skal lære og ikke må kopiere) ligger i `Annoteringer.md` i hver formatmappe. Prompten ligger i `Prompt.md` i hver mappe. Den bruger records som eksempler: `{{REFERENCER}}` fyldes med to til tre records af samme format og, hvis muligt, samme kategori.

## Sådan bruges det

1. Find formatet i tabellen. Læs `Format.md` og de fælles regler.
2. Saml prompten: system og bruger fra `Prompt.md`, fælles regler indsat ordret og records som eksempler.
3. Kør prompten med en kilde eller et interview. Mangler kilden, svarer modellen `STOP`.
4. Kontroller talrevisionen. Hvert tal skal kunne findes i en kilde.
5. Lad chefredaktøren godkende. Først da har teksten status »godkendt«.

## Status

**Alle femten records er kandidater.** BUL-01 til BUL-08, STD-01 til STD-04 og FEA-01 er hentet ordret fra v2-mockuppen (17. december 2026). FEA-02 og FEA-03 er leveret af redaktionen 21. december 2026 som best practice-eksempler. Ingen er dubletkontrolleret eller publiceret i yRails og er ikke godkendt af chefredaktøren. Jeg har ikke efterprøvet tallene mod kilderne. Begrundelserne i recordsene er udkast til godkendelse, ikke redaktionens egne.

Notion kræver tre til fem godkendte referencecases pr. style:

- **Bulletin:** otte kandidater. BUL-04, BUL-05, BUL-07 og BUL-08 har en svaghed, der er beskrevet i `Bulletin/Annoteringer.md` og skal rettes først. BUL-06 mangler attribution i punkt 3.
- **Standard:** fire kandidater. STD-03 og STD-04 mangler kildelinks.
- **Feature:** tre kandidater. FEA-02 og FEA-03 er de egentlige best practice-eksempler (cirka 860 og 700 ord, med talrevision, citatrevision og modperspektiv). Begge er dokumentbaserede uden interview og har hver en kendt svaghed, der er noteret under »Hvad AI ikke må kopiere«. FEA-01 er kort og uden navngiven stemme og bør kun bruges som eksempel på, hvad der ikke er nok.

## Hvad jeg fandt i mockuppen

Disse afvigelser er bygget ind i specifikationerne, men ikke rettet i koden:

- **Læsetid er håndsat.** `min` i `content.js` og `mockdata.js` følger ikke ordtallet. Vestas står på 3 minutter med 230 ord i brødteksten.
- **Feature har ikke eget layout.** `article()` bruger samme skabelon til alle styles, også »Hvad sker der?«-boksen, som Notion ikke nævner for Feature. Pullquote, faktaboks om person og virksomhed samt lyd og video er ikke bygget.
- **Notitserne har tre punkter.** Notion beskriver Bulletin som cirka fire afsnit. Det skal besluttes, om de to former skal samles.
- **Kildelinks mangler** på to af Standard-recordsene (STD-03 og STD-04). Billedkredit på biz-artiklerne har ikke licenslink.
- **Tre biz-artikler (Porsche, Ørsted, Terma) bygger på andre mediers gengivelser** og er ikke indlagt som records. Seks øvrige (nr. 1, 2, 4, 6, 8 og 9) er ikke gennemgået.

## Beslutninger, der er åbne

| Beslutning | Ejer |
|---|---|
| Godkendelse af de femten kandidater som referencecases | Chefredaktør |
| Mindstekrav på to kilder i Standard (mit forslag, ikke i Notion) | Chefredaktør |
| Ordtalsinterval for Feature (mit forslag: 700–2.000) | Chefredaktør |
| Mindst én Feature med egne interviews, så biblioteket også viser en stemme | Redaktionen |
| Fire afsnit eller lead og tre punkter i Bulletin | Tech Lead og chefredaktør |

Frister er ikke aftalt. De sættes, når chefredaktøren har set kandidaterne.

## Tilføj en record

Læg artiklen i `records/` med titel, tekst og kilder og en kort frontmatter (id, format, adgang, kategori, dato, status). Navngiv filen `FORMAT-nr-emne.md`. Skriv de syv felter, Notion kræver (style og formål, redaktørens begrundelse, struktur og længde, hvad AI skal lære, hvad AI ikke må kopiere, samt researchmateriale), i `Annoteringer.md`. Giv recorden status `kandidat`, til chefredaktøren har godkendt den.
