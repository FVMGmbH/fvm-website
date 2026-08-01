# CLAUDE.md — FVM GmbH Website

Du arbeitest im Repo der **FVM-Firmenwebsite** (Versicherungsmakler Rockenhausen).

## Kurz

- Statisches HTML: `index.html` + Legal-Seiten + `assets/`
- Produktwahrheit: `PRODUCT.md`
- Agent-Regeln: `AGENTS.md`
- Design-Skills liegen in `.agents/skills/` und `.claude/skills/`

## Trennung

Diese Site ist **nicht** Find-&-Solve. Keine SaaS-Marketing-Claims, keine Klartext-v4-Muster hierher kopieren, außer Andy fordert es.

## Skills

Bei Design-/UI-/Motion-Aufgaben Skills lesen und befolgen — besonders `impeccable`.  
Session-Start Design: `node .agents/skills/impeccable/scripts/context.mjs`

Lokaler Preview: `npx --yes serve .`

## Erlaubt ohne Rückfrage

- Layout, CSS, Accessibility, Performance, Motion-Polish
- Copy-Feinschliff ohne Sinnänderung
- Bugfixes (Klicks, Mobile-Nav, Theme)

## Rückfrage nötig

- Neuer visueller Stil / Rebrand
- Neue Leistungsversprechen oder Zahlen
- Domain/DNS/Cloudflare-Prod-Cutover
- Vermischung mit Find-&-Solve-Produkt
