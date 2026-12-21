// KLM meritev uporabniskega casa za kontaktni obrazec (TS-02)
// Uporaba: odpri kontakt.html v brskalniku, odpri konzolo (F12 -> Console),
// prilepi to skripto in pritisni Enter.
// Skripta sledi tvojim dejanjem in meri cas vsakega koraka.

(function () {
  var koraki = [
    '1. Klikni zavihek "Splosno sporocilo"',
    '2. Klikni v polje "Ime in priimek" in vpisi ime',
    '3. Klikni v polje "E-posta" in vpisi e-posto',
    '4. Klikni v polje "Sporocilo" in vpisi besedilo',
    '5. Klikni potrditveno polje "Strinjam se ..."',
    '6. Klikni gumb "Poslji"'
  ];

  var casi = [];
  var trenutniKorak = 0;
  var casKoraka = null;
  var zacetek = null;
  var stariAlert = window.alert;

  function zapisi(tekst) {
    console.log('%c' + tekst, 'color: #0af; font-weight: bold;');
  }

  function naslednji() {
    if (casKoraka !== null) {
      var trajanje = performance.now() - casKoraka;
      casi.push({ korak: koraki[trenutniKorak - 1], cas: trajanje });
      console.log('  -> ' + (trajanje / 1000).toFixed(2) + ' s');
    }
    if (trenutniKorak >= koraki.length) {
      zakljuci();
      return;
    }
    zapisi(koraki[trenutniKorak]);
    casKoraka = performance.now();
    trenutniKorak++;
  }

  function zakljuci() {
    window.alert = stariAlert;
    var skupaj = performance.now() - zacetek;

    console.log('\n%c--- REZULTATI ---', 'color: #0f0; font-weight: bold; font-size: 14px;');
    console.log('');
    casi.forEach(function (c) {
      console.log(c.korak + ':  ' + (c.cas / 1000).toFixed(2) + ' s');
    });
    console.log('');
    console.log('%cSkupni cas: ' + (skupaj / 1000).toFixed(2) + ' s', 'font-weight: bold; font-size: 13px;');
    console.log('%c-----------------', 'color: #0f0;');

    document.removeEventListener('click', obravnavajKlik, true);
    document.removeEventListener('keydown', obravnavajTipko, true);
  }

  // Korak 1: klik na zavihek "Splosno sporocilo"
  var btnSplosno = document.getElementById('btn-splosno');

  // Korak 2-4: klik v polja obrazca
  var poljeIme = document.getElementById('ime-s');
  var poljeEmail = document.getElementById('email-s');
  var poljeSporocilo = document.getElementById('sporocilo-s');

  // Korak 5: potrditveno polje
  var tabSplosno = document.getElementById('tab-splosno');

  function obravnavajKlik(e) {
    var el = e.target;

    if (trenutniKorak === 1 && el === btnSplosno) {
      naslednji(); // konec koraka 1, zacetek koraka 2
    }

    if (trenutniKorak === 2 && el === poljeIme) {
      naslednji();
    }

    if (trenutniKorak === 3 && el === poljeEmail) {
      naslednji();
    }

    if (trenutniKorak === 4 && el === poljeSporocilo) {
      naslednji();
    }

    if (trenutniKorak === 5 && el.type === 'checkbox' && tabSplosno.contains(el)) {
      naslednji();
    }

    if (trenutniKorak === 6 && el.type === 'submit' && tabSplosno.contains(el)) {
      // meritev se zakljuci v alert presretniku
    }
  }

  function obravnavajTipko(e) {
    // tipke belezimo za polja, da vemo kdaj zacne tipkat
  }

  window.alert = function (msg) {
    naslednji(); // konec koraka 6
    stariAlert(msg);
  };

  document.addEventListener('click', obravnavajKlik, true);
  document.addEventListener('keydown', obravnavajTipko, true);

  zapisi('=== KLM MERITEV - ZACNI! ===');
  zapisi(koraki[0]);
  zacetek = performance.now();
  casKoraka = performance.now();
  trenutniKorak = 1;
})();
