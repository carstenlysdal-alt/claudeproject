# Fælles regler for Bulletin, Standard og Feature

Gælder alle tre formater. Format-specifikke regler står i hver formatmappe og går forud, hvis de er skarpere.

Grundlag: Notion, »10 · Redaktionelle styles og formater« (16. december 2026), v2-mockuppen (`output/v2`) og `docs/Redaktion - Formater-og-klummer.md`.

## Sprog

Teksten er dansk, med dansk grammatik, kommatering og tegnsætning. Den er færdig, når den afleveres: ingen pladsholdere, ingen alternativer, ingen forslag til senere.

Aktiv stemme. Korteste præcise ord: »bruger«, ikke »anvender«. Afsnit på en til tre sætninger. Én idé pr. sætning.

Tal står med enhed og i dansk format: »94 milliarder kroner«, »7,4 procent«, »11,1 millioner tyvefodscontainere«. Datoer står fulde, når de bærer nyheden: »1. januar 2027«. »I dag« bruges kun, når publiceringsdatoen er sikker.

Ord, der vurderer uden at dokumentere, bliver væk: »historisk«, »gigant«, »markant«, »spændende«, »afgørende«. Vurderingen skal stå i et tal eller en kilde, ellers udgår den. Kildens eget værdiladede sprog (fx en kommunes »historisk dag«) overtager vi ikke.

Teksten må ikke indeholde disse mønstre: bekræftende indledning (»Her er …«), metakommentarer (»I denne artikel …«), opsummerende afslutning (»Som vi har set …«), tre eksempler som pynt, vage tilskrivninger (»eksperter mener«).

## Journalistik

**Ét sted, hvor hver oplysning kan findes.** Hvert tal, hver dato, hvert navn og hver rolle skal kunne peges ud i en kilde. Kan det ikke, udgår det.

**Pressemeddelelser er kildemateriale, ikke bekræftelse.** En selskabsmeddelelse dokumenterer, hvad selskabet siger. Selskabets egne vurderinger attribueres: »KMD oplyser«, »ifølge Vestas«, »EG begrunder«. Det dokumenterede (en regnskabstal, en dato i en lov) står uden attribution, men med kilde.

**Det ukendte skrives ud.** Hvis prisen, værdien, tidsplanen eller godkendelsen ikke er offentliggjort, siger teksten det: »Købsprisen er ikke offentliggjort«, »Ordrens værdi er ikke oplyst«. Teksten gætter aldrig.

**Ingen årsag uden belæg.** »Forklaringen skal ifølge Vestas blandt andet findes i …« er en attribueret forklaring. »Det skyldes …« er et journalistisk udsagn og kræver dokumentation.

**Plan er ikke afgørelse.** »Vil investere«, »planlægger«, »forventer« og »har besluttet« er forskellige tilstande. Verbet følger kilden.

**Modvægt, når kilden har den.** Kilden giver ofte selv en modsætning: et fald ved siden af en stigning, en frist ved siden af en usikkerhed. Den skal med.

**Intet opdigtet.** Ingen scener, citater, motiver eller sanseindtryk, som kilderne ikke dokumenterer. Citater er ordrette. Oversatte citater mærkes »(oversat fra engelsk)«.

**Stop frem for at fylde.** Mangler primærkilden, tallet eller interviewet, leverer skribenten hverken tekst eller gæt. Svaret er `STOP`, hvad der mangler, hvor det findes, og hvilken beslutning det bruges til.

## Arbejdsgang og status

1. **Kladde.** AI eller journalist skriver efter formatets prompt.
2. **Talrevision.** Hvert tal, dato, navn og rolle slås op i kilden. Resultatet står i en tabel (påstand, kildested, status).
3. **Redaktionel godkendelse.** Chefredaktøren godkender. Først da får teksten status »godkendt« og kan blive referencecase.
4. **Publicering** i yRails.

AI skriver og kontrollerer. Prioritering, kildekritik og godkendelse ligger hos redaktionen.

Alle records i biblioteket har i dag status **kandidat**: teksterne er hentet ordret fra v2-mockuppen (17. december 2026), er ikke dubletkontrolleret eller publiceret i yRails og har ikke fået chefredaktørens godkendelse. Jeg har ikke selv efterprøvet tallene mod kilderne.

## Metadata på alle tekster

| Felt | Indhold |
|---|---|
| `id` | Kort, entydig, med bindestreger |
| `format` | Bulletin, Standard eller Feature |
| `adgang` | Åben, Pro eller DI |
| `cat` | Kategori, fx »Energi« eller »Regnskab · Vindenergi« |
| `kilder` | Mindst én primærkilde med link |
| `status` | kladde, kontrolleret, godkendt |

## Tjekliste før aflevering

- Står nyheden i titel og første afsnit, ikke først i afsnit tre?
- Kan hvert tal findes i en kilde?
- Er selskabets egne påstande attribueret?
- Står det ukendte skrevet ud?
- Er der et ord, der vurderer uden at dokumentere?
- Slutter teksten på noget, læseren kan bruge, og ikke på en opsummering?
