/* Studio Carra – interazioni del prototipo (JavaScript vanilla, nessuna libreria) */
(function () {
  'use strict';
  document.documentElement.classList.add('js');
  var calmo = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Testata: diventa piena dopo l'inizio della pagina */
  var testata = document.querySelector('[data-testata]');
  function aggiornaTestata() { testata.classList.toggle('is-solida', window.scrollY > 40); }

  /* Menu a scomparsa (mobile) */
  var btn = document.querySelector('[data-menu-btn]');
  var menu = document.querySelector('[data-menu]');
  function chiudiMenu() {
    btn.setAttribute('aria-expanded', 'false');
    btn.querySelector('.sr').textContent = 'Apri il menu';
    menu.classList.remove('is-aperto');
    document.body.style.overflow = '';
  }
  btn.addEventListener('click', function () {
    var aperto = btn.getAttribute('aria-expanded') === 'true';
    if (aperto) { chiudiMenu(); return; }
    btn.setAttribute('aria-expanded', 'true');
    btn.querySelector('.sr').textContent = 'Chiudi il menu';
    menu.classList.add('is-aperto');
    document.body.style.overflow = 'hidden';
    var primo = menu.querySelector('a'); if (primo) primo.focus();
  });
  menu.addEventListener('click', function (e) { if (e.target.closest('a')) chiudiMenu(); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && menu.classList.contains('is-aperto')) { chiudiMenu(); btn.focus(); }
  });

  /* Hero: parallasse tra cupola e parole (la lanterna scorre tra le lettere) */
  var cupola = document.querySelector('[data-hero-cupola]');
  var righe = document.querySelectorAll('.hero__titolo span');
  function parallasse() {
    var y = Math.min(window.scrollY, window.innerHeight * 1.2);
    cupola.style.transform = 'translate3d(0,' + (y * -0.08) + 'px,0)';
    righe.forEach(function (r, i) { r.style.transform = 'translate3d(0,' + (y * (0.28 + i * 0.07)) + 'px,0)'; });
  }

  var inAttesa = false;
  function alloScroll() {
    if (inAttesa) return;
    inAttesa = true;
    requestAnimationFrame(function () {
      aggiornaTestata();
      if (!calmo) { parallasse(); avanzamentoFasi(); }
      inAttesa = false;
    });
  }
  window.addEventListener('scroll', alloScroll, { passive: true });
  aggiornaTestata();

  /* Comparsa degli elementi allo scroll */
  var daMostrare = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !calmo) {
    var oss = new IntersectionObserver(function (voci) {
      voci.forEach(function (v) { if (v.isIntersecting) { v.target.classList.add('is-visibile'); oss.unobserve(v.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    daMostrare.forEach(function (el) { oss.observe(el); });
  } else {
    daMostrare.forEach(function (el) { el.classList.add('is-visibile'); });
  }

  /* Registro dare / avere */
  var voci = document.querySelectorAll('.registro__voce');
  var avere = document.querySelector('.registro__avere');
  var etichetta = document.querySelector('[data-avere-etichetta]');
  var testo = document.querySelector('[data-avere-testo]');
  var dett = document.querySelector('[data-avere-dett]');
  voci.forEach(function (v) {
    v.addEventListener('click', function () {
      if (v.getAttribute('aria-pressed') === 'true') return;
      voci.forEach(function (x) { x.setAttribute('aria-pressed', 'false'); });
      v.setAttribute('aria-pressed', 'true');
      avere.classList.add('is-cambio');
      setTimeout(function () {
        etichetta.textContent = v.dataset.n + ' · ' + v.dataset.area;
        testo.textContent = v.dataset.avere;
        dett.textContent = v.dataset.dett;
        avere.classList.remove('is-cambio');
      }, calmo ? 0 : 220);
    });
  });

  /* Contatore 1950 → 1989 */
  var contatore = document.querySelector('[data-contatore]');
  if (contatore && 'IntersectionObserver' in window && !calmo) {
    var da = +contatore.dataset.da, a = +contatore.dataset.a;
    contatore.textContent = da;
    var ossC = new IntersectionObserver(function (v) {
      if (!v[0].isIntersecting) return;
      ossC.disconnect();
      var t0 = null, durata = 1400;
      function passo(t) {
        if (!t0) t0 = t;
        var p = Math.min((t - t0) / durata, 1), e = 1 - Math.pow(1 - p, 3);
        contatore.textContent = Math.round(da + (a - da) * e);
        if (p < 1) requestAnimationFrame(passo);
      }
      requestAnimationFrame(passo);
    }, { threshold: 0.6 });
    ossC.observe(contatore);
  }

  /* Crisi d'impresa: la linea rossa avanza con lo scroll e accende le fasi */
  var fasi = document.querySelector('[data-fasi]');
  var linea = document.querySelector('[data-fasi-linea]');
  var singole = fasi ? fasi.querySelectorAll('.fase') : [];
  function avanzamentoFasi() {
    if (!fasi) return;
    var r = fasi.getBoundingClientRect(), h = window.innerHeight;
    var p = Math.max(0, Math.min(1, (h * 0.85 - r.top) / (r.height + h * 0.35)));
    linea.parentNode.style.setProperty('--avanzamento', p.toFixed(3));
    singole.forEach(function (f, i) { f.classList.toggle('is-attiva', p >= i / singole.length + 0.02); });
  }
  if (fasi && !calmo) { fasi.classList.add('is-animata'); avanzamentoFasi(); }

  /* Modulo di contatto → invia.php */
  var modulo = document.querySelector('[data-modulo]');
  if (modulo) {
    var esito = modulo.querySelector('[data-esito]');
    modulo.addEventListener('submit', function (e) {
      e.preventDefault();
      var ok = true;
      modulo.querySelectorAll('[required]').forEach(function (c) {
        var valido = c.type === 'checkbox' ? c.checked : c.value.trim() !== '' && (c.type !== 'email' || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.value));
        var campo = c.closest('.campo'); if (campo) campo.classList.toggle('is-errore', !valido);
        c.setAttribute('aria-invalid', valido ? 'false' : 'true');
        if (!valido) ok = false;
      });
      esito.className = 'modulo__esito';
      if (!ok) { esito.textContent = 'Controlla i campi obbligatori e il consenso alla privacy.'; esito.classList.add('is-ko'); return; }
      var invio = modulo.querySelector('[type="submit"]');
      invio.disabled = true; esito.textContent = 'Invio in corso…';
      fetch(modulo.action, { method: 'POST', body: new FormData(modulo), headers: { 'Accept': 'application/json' } })
        .then(function (r) { return r.json(); })
        .then(function (d) {
          esito.textContent = d.messaggio || (d.ok ? 'Grazie, ti risponderemo al più presto.' : 'Invio non riuscito.');
          esito.classList.add(d.ok ? 'is-ok' : 'is-ko');
          if (d.ok) modulo.reset();
        })
        .catch(function () {
          esito.textContent = 'Invio non riuscito. Puoi scriverci a info@carradotcom.it o chiamare lo 0376 326293.';
          esito.classList.add('is-ko');
        })
        .finally(function () { invio.disabled = false; });
    });
  }
})();
