# The MUSEUM of flomado.

Begehbares 3D-Museum mit allen Alben von flomado. – läuft direkt im Browser, ohne Download.

## Struktur
- `public/index.html` – das komplette Spiel (eigene kleine WebGL-Engine, keine externen Bibliotheken)
- `public/covers/` – Albumcover und Logo
- `public/audio/jazz.mp3` – Musik im Museum (**Platzhalter**, später durch eigene Jazzmusik ersetzen)
- `public/audio/indoor.mp3` – leises Publikumsgemurmel drinnen

## Pflege
- Albumdaten (Titel, Jahr, Text, YouTube-Link) stehen oben im Script im Array `ALBUMS`.
- Release-Termin von „seven minutes“: `SEVEN_RELEASE` – danach verschwindet das Milchglas automatisch.
- Eigene Musik: `public/audio/jazz.mp3` ersetzen.

## TODO
- [ ] Lizenzen von Jazz-Track und Crowd-Aufnahme prüfen
- [ ] Storys für die Alben ergänzen
