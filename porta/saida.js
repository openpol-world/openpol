// OpenPOL. AGPL-3.0 with additional terms: see LICENSES.md
// Quick exit when the program does not load. Written the oldest way on purpose, so every browser reads it.
// As soon as app.js loads, it marks the button with data-pronto and takes over the exit.
(function () {
  var botao = document.getElementById('sair'), shifts = 0, relogio;
  function sair() { if (botao.hasAttribute('data-pronto')) return; document.body.style.display = 'none'; try { sessionStorage.removeItem('openpol-neocop'); } catch (e) { } location.replace('https://www.google.com/'); }
  botao.addEventListener('click', sair);
  document.addEventListener('keydown', function (ev) {
    if (ev.repeat) return; if (ev.key !== 'Shift') { shifts = 0; return; }
    clearTimeout(relogio); shifts += 1; if (shifts >= 3) return sair(); relogio = setTimeout(function () { shifts = 0; }, 1200);
  });
})();
(function () { var alto = document.querySelector('.sc-fixo'); if (!alto) return; document.body.className += ' dia'; })();
