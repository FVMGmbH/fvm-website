# AGENTS.md — FVM Firmenwebsite

## Was das ist

Statische Marketing-Website der **FVM GmbH** (Versicherungsmakler, Rockenhausen).  
Repo: `FVMGmbH/fvm-website` · Preview: Cloudflare Pages · Ziel-Domain: `fvm-versicherung.de`.

## Was das nicht ist

| Thema | Wohin |
|---|---|
| Find-&-Solve App | `frontend` + `vorzimmer-backend` → `find-and-solve.de` |
| FS Marketing / Klartext / Demos | `findandsolve-website` |
| ReferLink Verkaufsseite | noch `frontend/public/empfehlung.html` |

Nicht mischen. Keine FS-Produkt-Claims auf die FVM-Firmenwebsite schreiben, außer der User fordert das explizit.

## Pre-Flight

1. `PRODUCT.md` lesen (Produktwahrheit für Impeccable).
2. Bei Design-/Motion-Aufgaben: Skills unter `.agents/skills/` nutzen (siehe unten).
3. Bestehende Copy, Kontakte und Legal-Seiten nicht „kreativ verbessern“, außer Auftrag.

## Lokal

```bash
npx --yes serve .
```

Öffnen: `http://localhost:3000` (oder Port aus Terminal).

## Design-Skills (Claude / Cursor)

Installiert im Repo (identisch zu FS-Marketing):

| Skill | Wann |
|---|---|
| `impeccable` | Redesign, Audit, Polish, Init, Shape — Einstieg für UI-Arbeit |
| `design-taste-frontend` | Anti-Slop / Landing-Taste |
| `emil-design-eng` | Design-Engineering-Philosophie |
| `improve-animations` | Motion verbessern |
| `find-animation-opportunities` | Wo Motion fehlt / übertrieben ist |
| `review-animations` | Motion-Review gegen Craft-Bar |
| `animation-vocabulary` | Motion-Begriff → Technik |
| `apple-design` | Apple-ähnliche Fluidität |
| `prototype` | Schnelle UI-Prototypen |
| `pick-ui-library` | Library-Wahl (hier meist: keine — statisches HTML) |

**Empfohlene Reihenfolge bei Redesign:** `impeccable` → (ggf. `design-taste-frontend`) → Motion erst danach (`find-animation-opportunities` / `improve-animations`).

Impeccable erwartet: `node .agents/skills/impeccable/scripts/context.mjs` einmal pro Session.

## Invarianten

- Keine erfundenen Testimonials, Zahlen, Partnerlogos.
- Kontaktdaten und Legal-Inhalte nur mit Beleg ändern.
- `PRODUCT.md` / Brand Commitments vor visuellem Richtungswechsel.
- Deploy bleibt Cloudflare Pages (statisch) — kein Next.js-Zwang ohne Auftrag.
