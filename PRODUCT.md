# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Statisches HTML/CSS/JS (Single-Page `index.html` + Legal-Seiten). Deploy: Cloudflare Pages. Kein Framework.

## Users

Primär: Privat- und Firmenkunden in Rockenhausen und Umgebung, die einen unabhängigen Versicherungsmakler suchen — persönlich, erreichbar, ohne Gesellschaftsbindung.

Sekundär: Bestandskunden, die das Kundenportal oder den Ordner-Service nutzen wollen.

## Product Purpose

Öffentliche Firmenwebsite der FVM GmbH. Vertrauen aufbauen, Leistungen und Erreichbarkeit klar machen, Kontakte und Einstiege in Ordner-Service / Kundenportal erzeugen.

## Positioning

Echter Makler vor Ort (Rockenhausen), nicht Vergleichsportal und nicht Produkt-SaaS. Unabhängig — Kunde, nicht Versicherer, steht im Zentrum. Digital hilfreich (Portal, Ordner-Service), ohne die persönliche Beratung zu ersetzen.

## Operating Context

- Live-Domain historisch: `fvm-versicherung.de` (Umstellung auf Cloudflare Pages geplant/teilweise)
- Preview: Cloudflare Pages (`fvm-website.pages.dev`)
- Kontaktkanäle auf der Seite: Telefon, E-Mail, WhatsApp, Google-Bewertungen
- Ordner-Service als Einstieg für Neukunden; Portal für Bestandskunden
- Getrennt von Find-&-Solve Produkt-App und FS-Marketing-Repo

## Capabilities and Constraints

- Eine Hauptoberfläche: `index.html` (Hero, Leistungen, Portal, Ordner-Service, About, Kontakt)
- Legal: `impressum.html`, `datenschutz.html`, `erstinformation.html`, `eu-transparenzverordnung.html`
- Assets: Logo, Favicons, Portal-Bild, Ordner-Story-Stills + Promo-Video
- Keine Backend-Logik auf dieser Site; keine erfundenen Testimonials oder Zahlen
- Copy und Kontaktdaten sind verbindlich — keine „Marketing-Erfindungen“

## Brand Commitments

- Name: **FVM GmbH**
- Ort: Rockenhausen
- Stimme: klar, persönlich, maklerhaft — Sie-Form, ohne Startup-Slang
- Logo: `assets/fvm-logo.png`
- Farbschema: bestehendes Teal/Dark (Dark/Light-Toggle) — visuelle Welt erst ändern nach explizitem Redesign-Auftrag (`impeccable` / `new-work`), nicht stillschweigend

## Evidence on Hand

- Google-Bewertungen (auf der Seite referenziert: 5,0 / 10 Bewertungen) — Zahlen nur aktualisieren, wenn verifiziert
- Echte Kontakte: `kunden@fvm-makler.de`, `06361 / 7744`, WhatsApp `0155 / 61849025`
- Medien: `assets/kundenportal.jpg`, Ordner-Bilder, `assets/ordner-service.mp4`
- Keine Fake-Kundenstimmen, keine erfundenen Case Studies

## Product Principles

1. Mensch und Ort zuerst — Technik dient der Beratung, ersetzt sie nicht.
2. Keine erfundenen Beweise — nur belegbare Fakten und Assets.
3. Klarer nächster Schritt: Kontakt, Ordner-Service oder Portal-Zugang.
4. Getrennt von Find-&-Solve: diese Site verkauft FVM als Maklerbüro, nicht die SaaS-Plattform.
5. Barrierearmut und Lesbarkeit vor Effekt-Show.

## Accessibility & Inclusion

Lesbare Kontraste in Dark- und Light-Mode; Fokus-Zustände und mobile Navigation erhalten. Keine Motion, die Inhalt unbenutzbar macht (`prefers-reduced-motion` respektieren).
