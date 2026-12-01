# CLAUDE.md

Projekt: česká platforma pro spolubydlení a střednědobý pronájem (Praha).

## Stav

Ověřování zájmu přes landing page. Aplikační kód zatím není, technologie pro MVP
nevybrané. Než začneš psát kód, zkontroluj `docs/brief.md` a `docs/rozhodnuti.md`.

## Předávka (k 2026-12-01)

Vše pro validaci je připravené, ale **nic ještě neběží**. Další kroky v tomto pořadí:

1. **Nasadit landing page na Netlify** — postup v `docs/nasazeni.md`. Pokus udělat to přes
   vestavěný prohlížeč aplikace Claude selhal (prohlížeč nebyl pro vlákno dostupný); z cloudového
   prostředí je Netlify zablokované. Buď to udělá uživatel ručně, nebo znovu přes vestavěný prohlížeč.
   Netlify nasazuje z větve `main`.
2. **Zapnout Netlify Forms + e-mailové notifikace**, otestovat formulář, testovací záznam smazat.
3. **Založit dotazník** skriptem `nastroje/vytvor-dotaznik.gs` (Google Apps Script), odkaz zapsat
   do `docs/dotaznik.md`.
4. **Doplnit správce a kontakt** do `landing/zasady.html` (`[JMÉNO SPRÁVCE]`, `[KONTAKTNÍ E-MAIL]`).
   Uživatel to doplní později — **před šířením odkazu ve skupinách to musí být hotové**.
5. Šířit příspěvky (`docs/prispevky.md`), vést výsledky v `docs/validace.md`, udělat 5–10 rozhovorů.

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
