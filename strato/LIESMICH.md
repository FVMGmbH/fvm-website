# 1:1-Klon der alten WordPress-Seite (Stand 27.12.2026)

Statische Kopie von `fvm-versicherung.de` für den Webspace bei Strato, ohne WordPress und ohne Datenbank.
Der neue Entwurf im Hauptverzeichnis des Repos ist davon unabhängig.

- Den gesamten Inhalt dieses Ordners (auch `.htaccess`) in das Verzeichnis hochladen, auf das die Domain zeigt.
- Kontakt- und Schadenformular laufen über `formular/senden.php` (PHP 8.1 oder neuer). Empfänger und Absender stehen in `formular/config.php`; der Absender muss ein Postfach bei Strato sein.
- HTTPS-Weiterleitung in `.htaccess` erst einschalten, wenn das SSL-Zertifikat bei Strato aktiv ist. Ohne HTTPS merkt sich der Cookie-Banner die Auswahl nicht.
- Bei Strato nur den A-Record umstellen, nicht "DNS zurücksetzen" (das löscht auch DMARC und andere Einträge).
- Zurück zum alten Stand: A-Record auf `85.215.117.59`.
