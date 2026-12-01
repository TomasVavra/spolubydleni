# Nasazení landing page

Landing page je ve složce `landing/` (čisté HTML + CSS, žádný build). Hostuje se na Netlify,
formulář sbírá Netlify Forms. Vše zdarma, funguje i ze soukromého repa.

## Aktuální stav

- Web: https://spolubydleni-praha.netlify.app (Netlify projekt `spolubydleni-praha`, tým `tomas-vavra`)
- Napojeno na GitHub, každý push do `main` se nasadí automaticky.
- Form detection zapnutá, formulář `zajem` funguje (otestováno 2026-12-01).
- Viditelnost: produkce veřejná, deploy previews jen pro tým.
- Notifikace o novém zájemci chodí na info@vypovednik.cz (předmět „Nový zájemce – spolubydlení“).
- Správce v zásadách: Tomáš Vávra, info@vypovednik.cz.

## Postup (jednorázově, ~10 minut)

1. Přihlas se na https://app.netlify.com přes GitHub.
2. Otevři https://app.netlify.com/start → **Import an existing project → GitHub** → vyber `TomasVavra/spolubydleni`
   (Netlify si řekne o přístup k repu).
3. Nastavení buildu nech prázdné — `netlify.toml` v repu říká, že se publikuje složka `landing`.
4. **Deploy**. Web poběží na adrese typu `nazev.netlify.app`; v *Site configuration → Change site name*
   si ji přejmenuj, např. `spolubydleni-praha`.
5. V *Forms* zapni **Form detection** (pokud není zapnutá) a udělej ještě jeden deploy
   (*Deploys → Trigger deploy*). Pak se formulář `zajem` objeví v seznamu.
6. *Forms → zajem → Form notifications*: přidej e-mailovou notifikaci, ať ti chodí každý nový zájemce.
7. Vyplň formulář sám, ověř, že se objeví v *Forms* a přijde notifikace. Testovací záznam pak smaž.

Každý push do `main` se nasadí automaticky.

## Limity zdarma

Netlify Forms má na bezplatném plánu omezený počet odeslání za měsíc (stovky) — pro validaci
bohatě stačí. Aktuální limit ověř v nastavení účtu.

## Vlastní doména (volitelné)

Až bude jasný název projektu: koupit doménu (`.cz` u českého registrátora, cca 200–300 Kč/rok)
a v Netlify ji přidat v *Domain management*.

## Export zájemců

*Forms → zajem → Download as CSV*. Výsledky průběžně zapisuj do [validace.md](validace.md).
