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

## Multiplayer
- `multiplayer/` – Cloudflare Worker `flomado-museum-mp` mit Durable Object `Lobby`: max. 10 Spieler pro Museum, leitet nur Positionsdaten weiter (keine Namen, keine Speicherung).
- `functions/mp.js` – Pages-Function: `/mp` wird per Service-Binding `MP` an den Worker durchgereicht.
- Im Spiel: „Play Online“ verbindet sich mit `/mp`, „Play Offline“ nicht. Zum Testen: `?mp=ws://localhost:8790`.
- Geteilte Objekte (Auto, Kofferraum, Cap, Jetpack …) bleiben für jeden lokal; Spieler kollidieren nicht.

## Besucherlisten (privat)
- `/mp?stats=SCHLÜSSEL` zeigt die Museumsbesucher, `&v=sniper` die Spieler von „A Quiet Apartment“ (Auswahl oben per Dropdown, Sniper-Überschrift gelb).
- Das Sniper-Spiel (a-quiet-apartment.pages.dev) meldet sich an `/mp?g=sniper&pid=…`: zufällige Geräte-ID, Gerätetyp, System/Browser (nur Kurzname), Ländercode, Dauer, beendete/gewonnene Missionen. Keine IP, keine Namen. Zählt nicht im Museumszähler mit.
