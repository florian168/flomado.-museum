# Demos (werden NICHT deployt – nur `public/` geht live)
- `casino/` – Casino-Demo gegenüber der Straße. `casino.js` ist der eingefügte Block; `index.html` = komplettes Spiel + Casino.
  Zum Testen: Ordner `casino/` zusammen mit `public/covers` lokal ausliefern. Spieltische/Slots haben feste IDs (`CASINO.tables`).
- `make_admin_vault.mjs` – erzeugt neue verschlüsselte Admin-Codes (Node 20+). Codes im Skript vor dem Ausführen ändern,
  Ausgabe als `VAULT` in `public/index.html` eintragen. Das Skript mit echten Codes NIE committen.
