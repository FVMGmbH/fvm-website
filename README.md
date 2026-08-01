# FVM GmbH – Website

Öffentliche Marketing-Website für [FVM GmbH](https://fvm-versicherung.de) (Versicherungsmakler, Rockenhausen).

> **Bucket 1 — Firmenwebsite.** Getrennt von Find-&-Solve Marketing (`findandsolve-website`) und der App (`find-and-solve.de`).

## Struktur

- `index.html` – Single-Page-Website (statisch)
- `PRODUCT.md` – Produktwahrheit für Design-Agenten (Impeccable)
- `AGENTS.md` / `CLAUDE.md` – Regeln für Cursor & Claude Code
- `assets/ordner-service.mp4` – Ordner-Service Promo (~26s, 16:9, Untertitel + Off-Stimme)
- `scripts/build-ordner-video.py` – Video aus Story-Stills neu rendern
- `scripts/add-ordner-voiceover.py` – Deutsche Off-Stimme (edge-tts) aufs Video legen

```bash
python scripts/build-ordner-video.py
python scripts/add-ordner-voiceover.py
```

## Claude / Cursor (Design-Skills)

Skills liegen im Repo unter `.agents/skills/` und `.claude/skills/` (u. a. `impeccable`, Emil-Pack, `design-taste-frontend`).

1. Dieses Repo in Cursor/Claude öffnen (Workspace-Ordner `fvm-website`).
2. Design-Session: Claude soll `PRODUCT.md` + `AGENTS.md` lesen, dann z. B. `$impeccable` / Skill `impeccable`.
3. Preview: `npx --yes serve .`
4. Motion: `improve-animations` / `review-animations` — nicht alle Skills auf einmal freischalten.

Lock-Datei: `skills-lock.json` (gleiche Quellen wie FS-Marketing).

## Cloudflare Pages

1. **Workers & Pages** → **Create** → **Pages** → **Connect to Git**
2. Repository `fvm-website` auswählen
3. Build-Einstellungen:
   - **Framework preset:** None
   - **Build command:** *(leer)*
   - **Build output directory:** `/`
4. **Save and Deploy**
5. Unter **Custom domains** → `fvm-versicherung.de` hinzufügen
6. Erst nach Test: Nameserver bei Strato auf Cloudflare umstellen

## Lokal testen

Die Datei `index.html` im Browser öffnen oder:

```bash
npx --yes serve .
```
