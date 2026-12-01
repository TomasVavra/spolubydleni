# Spolubydlení

Česká platforma pro spolubydlení a střednědobý pronájem — něco mezi inzertním portálem a sociální sítí.
Pro studenty a mladé pracující v Praze.

## Myšlenka

- **skupinové hledání** — dát se dohromady s lidmi a pak spolu pronajmout větší byt
- hledání spolubydlících podle lidí a preferencí, ne jen podle bytu
- sdílení pokoje, dohledání posledního do party
- střednědobý pronájem (měsíce, ne noci ani roky)

## Stav

Ověřování zájmu, bez aplikačního kódu.

| Krok | Stav |
|---|---|
| Brief — [docs/brief.md](docs/brief.md) | hotovo (cílovka, odlišení, MVP) |
| Přehled konkurence — [docs/konkurence.md](docs/konkurence.md) | první verze |
| Landing page — [landing/](landing/) | hotová, čeká na nasazení ([návod](docs/nasazeni.md)) |
| Ověření zájmu — [docs/validace.md](docs/validace.md) | připraveno, nezačato |
| MVP | čeká na výsledek validace |

Rozhodnutí se zapisují do [docs/rozhodnuti.md](docs/rozhodnuti.md).

## Struktura

```
landing/            statická landing page (Netlify)
docs/brief.md       problém, cílovka, odlišení, MVP
docs/konkurence.md  přehled konkurence
docs/validace.md    plán a výsledky ověření zájmu
docs/dotaznik.md    otázky do dotazníku
docs/prispevky.md   texty příspěvků do skupin
docs/rozhovory.md   scénář rozhovorů
docs/nasazeni.md    jak spustit landing page
docs/rozhodnuti.md  log rozhodnutí
nastroje/           pomocné skripty (vytvoření dotazníku v Google Forms)
```
