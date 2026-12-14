# Demos (werden NICHT deployt – nur `public/` geht live)
- `casino/` – Casino-Demo gegenüber der Straße. `casino.js` ist der eingefügte Block; `index.html` = komplettes Spiel + Casino.
  Zum Testen: Ordner `casino/` zusammen mit `public/covers` lokal ausliefern. Spieltische/Slots haben feste IDs (`CASINO.tables`).
- `make_admin_vault.mjs` – erzeugt neue verschlüsselte Admin-Codes (Node 20+). Codes im Skript vor dem Ausführen ändern,
  Ausgabe als `VAULT` in `public/index.html` eintragen. Das Skript mit echten Codes NIE committen.
- `backstreet/` – Hinterstraße (seit 14.12.2026 **live** in `public/index.html`): Rush Hour Coffee, The Low Note, Side B Records, RS Motors (Seven-Familie, 10.000 $), ai-slop shop (50 Autos, 1.000 $), Bob's Gaming, the fresh cut, Parkplatz, Plakatwand, Stadtplan (M).
  Quellen: `build.py`, `famgen.js`, `src/*.js`. Live-Build: `git show 1a33c3c:public/index.html > /tmp/base.html` und `BASE=/tmp/base.html python3 demo/backstreet/build.py --live`.
  Ohne `--live` entsteht `demo/backstreet/index.html` mit Demo-Extras (50.000 $ Guthaben, Test-Hook). Café-Musik: `public/audio/leaves_turn_brown.mp3`.
