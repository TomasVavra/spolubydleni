/**
 * Vytvoří dotazník „Hledání spolubydlení v Praze“ v Google Forms
 * a tabulku Google Sheets, kam se budou ukládat odpovědi.
 *
 * Použití:
 *   1. Otevři https://script.google.com → Nový projekt.
 *   2. Smaž obsah Code.gs a vlož celý tento soubor.
 *   3. Nahoře vyber funkci „vytvorDotaznik“ a klikni na Spustit.
 *   4. Povol přístup ke Google Forms a Sheets (jen tvůj účet).
 *   5. Odkazy na formulář a tabulku najdeš v „Protokolu provádění“ dole.
 *
 * Otázky odpovídají docs/dotaznik.md.
 */
function vytvorDotaznik() {
  var form = FormApp.create('Hledání spolubydlení v Praze – krátký dotazník');
  form.setDescription(
    'Připravujeme web, kde se dá hledat spolubydlení podle lidí, ne jen podle bytu, ' +
    'a dát se dohromady na větší byt. Pomoz nám pochopit, jak spolubydlící hledáš teď. ' +
    'Pár otázek, 2 minuty.'
  );
  form.setCollectEmail(false);
  form.setAllowResponseEdits(false);
  form.setShowLinkToRespondAgain(false);
  form.setConfirmationMessage(
    'Díky! Pomohl(a) jsi víc, než si myslíš. ' +
    'Znáš někoho, kdo zrovna hledá spolubydlící? Pošli mu tenhle dotazník.'
  );

  // 1 – filtr: kdo spolubydlení nehledá, končí
  var q1 = form.addMultipleChoiceItem()
    .setTitle('Hledáš teď spolubydlení, nebo jsi ho hledal(a) v posledním roce?')
    .setRequired(true);

  var stranka2 = form.addPageBreakItem().setTitle('Jak hledáš');

  q1.setChoices([
    q1.createChoice('Teď hledám', stranka2),
    q1.createChoice('Hledal(a) jsem v posledním roce', stranka2),
    q1.createChoice('Ne', FormApp.PageNavigationType.SUBMIT)
  ]);

  // 2
  form.addCheckboxItem()
    .setTitle('Co přesně hledáš / jsi hledal(a)?')
    .setHelpText('Můžeš zaškrtnout víc možností.')
    .setChoiceValues([
      'Lidi, se kterými si pronajmu celý byt',
      'Spolubydlícího do bytu, který mám',
      'Volný pokoj u někoho'
    ])
    .showOtherOption(true)
    .setRequired(true);

  // 3
  form.addCheckboxItem()
    .setTitle('Kde jsi hledal(a)?')
    .setHelpText('Můžeš zaškrtnout víc možností.')
    .setChoiceValues([
      'Facebookové skupiny',
      'Bezrealitky',
      'Sreality / jiný realitní portál',
      'Známí'
    ])
    .showOtherOption(true)
    .setRequired(true);

  // 4
  form.addParagraphTextItem()
    .setTitle('Co tě na hledání nejvíc štvalo?')
    .setRequired(false);

  // 5 – hlavní hypotéza
  form.addMultipleChoiceItem()
    .setTitle('Zkusil(a) bys dát se dohromady s lidmi, které ještě neznáš, a pronajmout si spolu větší byt?')
    .setChoiceValues([
      'Ano',
      'Možná, kdybych o nich věděl(a) víc',
      'Ne'
    ])
    .setRequired(true);

  // 6 – segment
  form.addMultipleChoiceItem()
    .setTitle('Studuješ, nebo pracuješ?')
    .setChoiceValues(['Studuju', 'Pracuju', 'Obojí'])
    .setRequired(false);

  // 7 – nepovinný e-mail
  form.addTextItem()
    .setTitle('Chceš vědět, až spustíme? Nech nám e-mail.')
    .setHelpText('Nepovinné. E-mail použijeme jen k tomu, abychom ti dali vědět o spuštění, a pak ho smažeme.')
    .setValidation(FormApp.createTextValidation()
      .requireTextIsEmail()
      .setHelpText('Tohle nevypadá jako e-mail. Zkontroluj ho, nebo pole nech prázdné.')
      .build())
    .setRequired(false);

  // odpovědi do tabulky
  var tabulka = SpreadsheetApp.create('Dotazník spolubydlení – odpovědi');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, tabulka.getId());

  Logger.log('Odkaz pro respondenty: ' + form.getPublishedUrl());
  Logger.log('Úprava formuláře:      ' + form.getEditUrl());
  Logger.log('Tabulka s odpověďmi:   ' + tabulka.getUrl());
}
