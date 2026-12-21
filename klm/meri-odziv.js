// KLM meritev odzivnega časa (R) za kontaktni obrazec
// Uporaba: odpri kontakt.html v brskalniku, odpri konzolo (F12 → Console),
// prilepi to skripto in pritisni Enter.
// Skripta samodejno izpolni obrazec in izmeri čas od klika "Pošlji" do alerta.

(function () {
  var ponovitve = 5;
  var rezultati = [];
  var stari_alert = window.alert;
  var start;

  // Preklopi na zavihek "Splošno sporočilo"
  var btnSplosno = document.getElementById('btn-splosno');
  if (btnSplosno) btnSplosno.click();

  function izpolniObrazec() {
    var panel = document.getElementById('tab-splosno');
    var form = panel.querySelector('form');
    form.reset();

    document.getElementById('ime-s').value = 'Janez Novak';
    document.getElementById('email-s').value = 'janez.novak@test.si';
    document.getElementById('sporocilo-s').value = 'Pozdravljeni, zanima me vec informacij o vasih storitvah.';
    panel.querySelector('input[type="checkbox"]').checked = true;

    return form;
  }

  function pozeniMeritev(i) {
    if (i >= ponovitve) {
      window.alert = stari_alert;

      rezultati.sort(function (a, b) { return a - b; });
      var mediana = rezultati[Math.floor(rezultati.length / 2)];

      console.log('--- KLM meritev odzivnega casa (R) ---');
      console.log('Ponovitve: ' + ponovitve);
      console.log('Rezultati (ms): ' + rezultati.map(function (r) { return r.toFixed(3); }).join(', '));
      console.log('Mediana: ' + mediana.toFixed(3) + ' ms (' + (mediana / 1000).toFixed(4) + ' s)');
      console.log('--------------------------------------');
      return;
    }

    var form = izpolniObrazec();

    window.alert = function () {
      var konec = performance.now();
      var cas = konec - start;
      rezultati.push(cas);
      console.log('Meritev ' + (i + 1) + ': ' + cas.toFixed(3) + ' ms');

      setTimeout(function () { pozeniMeritev(i + 1); }, 200);
    };

    start = performance.now();
    form.querySelector('button[type="submit"]').click();
  }

  pozeniMeritev(0);
})();
