/* Plantenkwekerij Van Engeland: gedrag. Geen bibliotheken.
   Alles wat beweegt is gekoppeld aan de scrollpositie en gebruikt alleen transform en opacity. */
(function () {
  'use strict';
  var doc = document.documentElement;
  var rustig = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var klem = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var alle = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };

  /* ---------- kop: weg bij omlaag, terug bij omhoog ---------- */
  var kop = document.querySelector('[data-kop]');
  var vorige = window.pageYOffset;
  function kopBij() {
    var y = window.pageYOffset;
    if (!kop) return;
    if (document.body.classList.contains('menu-open')) return;
    if (y < 40) { kop.classList.remove('kop--weg', 'kop--balk'); }
    else if (y > vorige + 4) { kop.classList.add('kop--weg'); }
    else if (y < vorige - 4) { kop.classList.remove('kop--weg'); kop.classList.add('kop--balk'); }
    vorige = y;
  }

  // toetsenbord: zodra iets in de kop focus krijgt, komt de kop terug in beeld
  if (kop) kop.addEventListener('focusin', function () { kop.classList.remove('kop--weg'); });

  /* ---------- schermvullend menu ---------- */
  var knop = document.querySelector('.kop-knop');
  var menu = document.getElementById('menu');
  function menuZet(open) {
    if (!knop || !menu) return;
    menu.hidden = !open;
    knop.setAttribute('aria-expanded', open ? 'true' : 'false');
    knop.querySelector('[data-open]').hidden = open;
    knop.querySelector('[data-dicht]').hidden = !open;
    document.body.classList.toggle('menu-open', open);
    if (open) { kop.classList.remove('kop--weg'); var eerste = menu.querySelector('a'); if (eerste) eerste.focus(); }
  }
  if (knop && menu) {
    knop.addEventListener('click', function () { menuZet(menu.hidden); });
    document.addEventListener('keydown', function (e) {
      if (menu.hidden) return;
      if (e.key === 'Escape') { menuZet(false); knop.focus(); return; }
      if (e.key !== 'Tab') return;
      // focus blijft binnen de kop en het menu
      var f = alle('a,button', kop).concat(alle('a,button', menu)).filter(function (el) { return el.offsetParent !== null; });
      var eerste = f[0], laatste = f[f.length - 1];
      if (e.shiftKey && document.activeElement === eerste) { e.preventDefault(); laatste.focus(); }
      else if (!e.shiftKey && document.activeElement === laatste) { e.preventDefault(); eerste.focus(); }
    });
    window.addEventListener('resize', function () { if (!menu.hidden && window.innerWidth > 900) menuZet(false); });
  }

  /* ---------- woorden van de uitspraak apart zetten ---------- */
  var woordBlokken = alle('[data-woorden]').map(function (p) {
    var tekst = p.textContent.replace(/\s+/g, ' ').trim();
    var veilig = function (s) { return s.replace(/&/g, '&amp;').replace(/</g, '&lt;'); };
    // schermlezers krijgen de hele zin in één keer; de losse woorden zijn alleen voor het oog
    p.innerHTML = '<span class="sr">' + veilig(tekst) + '</span>' + tekst.split(' ').map(function (w) { return '<span class="wd" aria-hidden="true">' + veilig(w) + '</span>'; }).join(' ');
    return { vast: p.closest('[data-vast]'), woorden: alle('.wd', p) };
  });

  /* ---------- het blok groeit ---------- */
  var groei = document.querySelector('[data-groei]');
  var fotos = groei ? alle('.opening-fig img', groei) : [];
  var stadia = groei ? alle('.stadia li', groei) : [];

  var zooms = alle('[data-zoom]');
  var vasten = alle('[data-vast]');

  function voortgang(el) {
    var r = el.getBoundingClientRect();
    var ruimte = r.height - window.innerHeight;
    return ruimte <= 0 ? 0 : klem(-r.top / ruimte, 0, 1);
  }

  // Het blok volgt de scrollpositie met een kleine vertraging (sNu loopt naar sDoel toe), zodat het
  // ook bij scrollen in stappen (muiswiel) vloeiend blijft. Elke foto vloeit met een zachte curve in
  // en blijft daarna even staan; de labels komen één voor één in beeld, elk met zijn eigen balk.
  var sDoel = 0, sNu = -1, loopt = false;
  var zacht = function (x) { x = klem(x, 0, 1); return x * x * (3 - 2 * x); };
  function tekenBlok() {
    fotos.forEach(function (im, i) { im.style.opacity = i === 0 ? 1 : zacht((sNu - (i - 1) - 0.12) / 0.76).toFixed(3); });
    stadia.forEach(function (li, i) {
      li.style.setProperty('--f', klem(sNu - i + 1, 0, 1).toFixed(3));
      li.classList.toggle('aan', Math.round(sNu) === i);
      li.classList.toggle('zicht', i === 0 || sNu > i - 1 + 0.02);
    });
  }
  function volgBlok() {
    var rest = sDoel - sNu;
    if (Math.abs(rest) < 0.002) { sNu = sDoel; tekenBlok(); loopt = false; return; }
    sNu += rest * 0.14;
    tekenBlok();
    window.requestAnimationFrame(volgBlok);
  }

  var bezig = false;
  function teken() {
    bezig = false;
    kopBij();
    if (rustig) return;
    if (groei) {
      sDoel = klem(voortgang(groei) * 3.5, 0, 3);
      if (sNu < 0) { sNu = sDoel; tekenBlok(); }                       // bij het laden: meteen de juiste stand
      else if (!loopt && sDoel !== sNu) { loopt = true; window.requestAnimationFrame(volgBlok); }
    }
    woordBlokken.forEach(function (b) {
      if (!b.vast) return;
      var q = voortgang(b.vast);
      var n = Math.floor(klem(q * 1.25, 0, 1) * b.woorden.length + 0.5);
      b.woorden.forEach(function (w, i) { w.classList.toggle('aan', i < n); });
      b.vast.style.setProperty('--z', (1.1 - q * 0.1).toFixed(4));
    });
    zooms.forEach(function (el) {
      var r = el.getBoundingClientRect();
      if (r.bottom < -200 || r.top > window.innerHeight + 200) return;
      var t = klem((window.innerHeight - r.top) / (window.innerHeight + r.height), 0, 1);
      el.style.setProperty('--z', (1.12 - t * 0.12).toFixed(4));
    });
  }
  function vraag() { if (!bezig) { bezig = true; window.requestAnimationFrame(teken); } }
  window.addEventListener('scroll', vraag, { passive: true });
  window.addEventListener('resize', vraag);
  if (rustig && stadia.length) stadia[stadia.length - 1].classList.add('aan');
  teken();

  /* ---------- rustige opkomst ---------- */
  var op = alle('[data-opkomst]');
  if (rustig || !('IntersectionObserver' in window)) {
    op.forEach(function (el) { el.classList.add('aan'); });
  } else {
    var io = new IntersectionObserver(function (items) {
      items.forEach(function (it) { if (it.isIntersecting) { it.target.classList.add('aan'); io.unobserve(it.target); } });
    }, { rootMargin: '0px 0px -3% 0px' });
    op.forEach(function (el) { io.observe(el); });
  }

  /* ---------- een getal telt op vanaf nul zodra het in beeld komt ---------- */
  var tellers = alle('[data-tel]');
  if (!rustig && tellers.length && 'IntersectionObserver' in window) {
    var tio = new IntersectionObserver(function (items) {
      items.forEach(function (it) {
        if (!it.isIntersecting) return;
        tio.unobserve(it.target);
        var el = it.target, doel = parseInt(el.getAttribute('data-tel'), 10), start = null;
        var stap = function (nu) {
          if (start === null) start = nu;
          var p = klem((nu - start) / 1800, 0, 1);
          el.textContent = Math.round(doel * (1 - Math.pow(1 - p, 3)));   // snel beginnen, rustig eindigen
          if (p < 1) window.requestAnimationFrame(stap);
        };
        window.requestAnimationFrame(stap);
      });
    }, { threshold: 0.6 });
    // De breedte van het eindgetal blijft gereserveerd (in em, dus ook na het draaien van het scherm):
    // zo verspringt er tijdens het tellen niets, ook niet de tekst onder het getal.
    tellers.forEach(function (el) {
      var zet = function () {
        var letter = parseFloat(window.getComputedStyle(el).fontSize) || 16;
        // vaste breedte, cijfers rechts uitgelijnd: een breder tussencijfer (444) loopt naar links uit,
        // zodat het woord achter het getal niet meeschuift
        el.style.display = 'inline-flex';
        el.style.justifyContent = 'flex-end';
        el.style.width = (el.getBoundingClientRect().width / letter).toFixed(3) + 'em';
        el.textContent = '0';
        tio.observe(el);
      };
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(zet); else zet();
    });
  }

  /* ---------- contactformulier: versturen zonder herladen ---------- */
  var form = document.querySelector('[data-formulier]');
  if (form && window.fetch && window.FormData) {
    var melding = form.querySelector('.melding');
    var verstuur = form.querySelector('button[type="submit"]');
    var rust = verstuur.textContent;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      verstuur.disabled = true;
      verstuur.textContent = form.getAttribute('data-bezig') || rust;
      melding.className = 'melding';
      melding.textContent = '';
      fetch(form.action, { method: 'POST', body: new FormData(form), headers: { Accept: 'application/json' } })
        .then(function (r) { return r.json().then(function (d) { return { ok: r.ok, d: d }; }); })
        .then(function (uit) {
          var goed = uit.ok && uit.d && uit.d.success;
          melding.className = 'melding ' + (goed ? 'goed' : 'fout');
          melding.textContent = (uit.d && uit.d.message) || form.getAttribute('data-fout');
          if (goed) form.reset();
          else { var fout = form.querySelector(':invalid'); if (fout) fout.focus(); }
        })
        .catch(function () {
          melding.className = 'melding fout';
          melding.textContent = form.getAttribute('data-fout');
        })
        .then(function () { verstuur.disabled = false; verstuur.textContent = rust; });
    });
  }
})();
