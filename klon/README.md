# 1:1-Klon der alten WordPress-Seite (Stand 27.12.2026)

Statische Kopie von `fvm-versicherung.de` als eigener Cloudflare Worker `fvm-klon`, ohne WordPress.
Der neue Entwurf im Hauptverzeichnis (Pages-Projekt `fvm-website`) ist davon unabhängig.

- `public/`: die Seiten. `src/worker.js`: Versand von Kontakt-, Schaden- und Rückrufformular.
- Startseite: neues Design in `public/index.html` und `public/start/`. Ordner-Service, Kundenportal und Team sind oben in `public/start/app.js` einzeln einschaltbar. Die alte Startseite liegt in der Git-Historie. Alle anderen Seiten sind weiter der 1:1-Klon.
- Empfänger und Absender stehen in `wrangler.jsonc`. Der Empfänger muss in Cloudflare als Zieladresse bestätigt sein, `fvm-versicherung.de` muss dort für den E-Mail-Versand eingerichtet sein. Das geht erst nach dem Nameserver-Wechsel.
- `www` leitet eine Weiterleitungsregel der Domain auf `fvm-versicherung.de` um.
- Lokal: `cd klon && npx wrangler dev`
- Zurück zum alten Server: A-Record auf `85.215.117.59`.
