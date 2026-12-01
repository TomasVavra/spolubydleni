# CLAUDE.md

Projekt: česká platforma pro spolubydlení a střednědobý pronájem (Praha).

## Stav

Ověřování zájmu přes landing page. Aplikační kód zatím není, technologie pro MVP
nevybrané. Než začneš psát kód, zkontroluj `docs/brief.md` a `docs/rozhodnuti.md`.

## Struktura

- `landing/` — statická landing page (HTML + CSS, bez buildu), hostuje Netlify (`netlify.toml`),
  formulář `zajem` přes Netlify Forms. Při úpravách formuláře zachovej `data-netlify`,
  `form-name` a jména polí (`hledam`, `jsem`, `email`, `zdroj`).
- `docs/brief.md` — problém, cílovka, odlišení, rozsah MVP
- `docs/konkurence.md` — přehled konkurence
- `docs/validace.md` — plán a výsledky ověření zájmu (+ `dotaznik.md`, `prispevky.md`, `rozhovory.md`)
- `docs/nasazeni.md` — jak spustit landing page
- `docs/rozhodnuti.md` — log rozhodnutí; každé zásadní rozhodnutí sem zapiš

## Vzhled landing page

Motiv barevného půdorysu bytu 4+1. Barvy: papír `#F4F6F8`, tuš `#1E2A38`, pokoje žlutá `#F5C842`,
šalvějová `#9CCBB4`, růžová `#F3A6B5`, modrá `#BFD8EC`. Písmo Bricolage Grotesque (jediné).

## Pravidla

- Dokumentace i komunikace česky.
- Kód (identifikátory, commity v kódu) může být anglicky.
- Uživatelské rozhraní česky.
