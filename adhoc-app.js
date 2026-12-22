/* ADHOC — interacciones y animaciones (vanilla) */
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── NAV: estado scrolled + hamburguesa ── */
  var nav = document.querySelector('nav');
  var hamburger = document.getElementById('hamburger');
  var navLinks = document.getElementById('navLinks');

  function onScroll() {
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 12);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  if (hamburger && navLinks) {
    hamburger.addEventListener('click', function () {
      var open = navLinks.classList.toggle('open');
      hamburger.classList.toggle('open', open);
      hamburger.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    navLinks.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        navLinks.classList.remove('open');
        hamburger.classList.remove('open');
      });
    });
  }

  /* ── HERO: dibujar highlight ── */
  var heroTitle = document.querySelector('.hero-title');
  if (heroTitle) {
    heroTitle.classList.add('pre');
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        heroTitle.classList.remove('pre');
        heroTitle.classList.add('lit');
      });
    });
    setTimeout(function () {
      heroTitle.classList.remove('pre');
      heroTitle.classList.add('lit', 'hl-done');
    }, 1300);
  }

  /* ── Fecha de vigencia de la Ley 21.719 ──
     La Ley 21.855 (Diario Oficial, 23-nov-2026) cambió la vigencia del
     1-dic-2026 al 15-oct-2027. Con POSTERGACION_PUBLICADA en true, la barra
     de anuncio y el recuadro del hero de /proteccion-de-datos/ cuentan los
     días a esa fecha. En false muestran solo el texto fijo del HTML. */
  var POSTERGACION_PUBLICADA = true;
  // 15 de octubre de 2027, 00:00 hora de Chile continental (horario de verano, UTC-3)
  var VIGENCIA_LEY = new Date('2027-10-15T00:00:00-03:00').getTime();

  /* ── CONTADOR REGRESIVO Ley 21.719 (solo con la postergación publicada) ── */
  (function () {
    var box = document.getElementById('countdown');
    if (!box || !POSTERGACION_PUBLICADA) return;
    var cd = document.querySelector('.hero-countdown');
    var target = VIGENCIA_LEY;
    if (cd) {
      cd.setAttribute('role', 'timer');
      cd.setAttribute('aria-label', 'Cuenta regresiva para la entrada en vigencia de la Ley 21.719');
      var lbl0 = cd.querySelector('.cd-label');
      if (lbl0) lbl0.textContent = 'Faltan para el 15 de octubre de 2027:';
      var note0 = cd.querySelector('.cd-note');
      if (note0) note0.textContent = 'Se movió la fecha, no la ley.';
    }
    box.innerHTML =
      '<div class="cd-unit"><span class="cd-num" data-cd="days"></span><span class="cd-tag">días</span></div>' +
      '<div class="cd-unit"><span class="cd-num" data-cd="hours"></span><span class="cd-tag">hrs</span></div>' +
      '<div class="cd-unit"><span class="cd-num" data-cd="mins"></span><span class="cd-tag">min</span></div>' +
      '<div class="cd-unit"><span class="cd-num" data-cd="secs"></span><span class="cd-tag">seg</span></div>';
    var elD = box.querySelector('[data-cd="days"]');
    var elH = box.querySelector('[data-cd="hours"]');
    var elM = box.querySelector('[data-cd="mins"]');
    var elS = box.querySelector('[data-cd="secs"]');
    function pad(n) { return (n < 10 ? '0' : '') + n; }
    var timer;
    function tick() {
      var diff = target - Date.now();
      if (diff <= 0) {
        if (timer) clearInterval(timer);
        if (cd) {
          var lbl = cd.querySelector('.cd-label');
          if (lbl) lbl.textContent = 'La Ley 21.719 ya está vigente.';
        }
        box.innerHTML = '<a class="cd-live" href="#evaluacion">Ponte al día ahora →</a>';
        return;
      }
      var s = Math.floor(diff / 1000);
      var d = Math.floor(s / 86400);
      var h = Math.floor((s % 86400) / 3600);
      var m = Math.floor((s % 3600) / 60);
      var sec = s % 60;
      if (elD) elD.textContent = d;
      if (elH) elH.textContent = pad(h);
      if (elM) elM.textContent = pad(m);
      if (elS) elS.textContent = pad(sec);
    }
    tick();
    timer = setInterval(tick, 1000);
  })();

  /* ── Días restantes en la barra de anuncio (solo con la postergación publicada) ── */
  (function () {
    var bar = document.getElementById('announce');
    var txt = bar && bar.querySelector('.announce-txt');
    if (!txt || !POSTERGACION_PUBLICADA) return;
    var target = VIGENCIA_LEY;
    function upd() {
      var diff = target - Date.now();
      if (diff <= 0) {
        bar.innerHTML = '<span class="announce-txt">La Ley 21.719 ya está vigente. Ponte al día ahora.</span><span class="announce-cta">Evalúa tu empresa <span class="arr">&#8594;</span></span>';
        return;
      }
      txt.innerHTML = '⏳ La Ley 21.719 entra en vigencia el 15 de octubre de 2027. Faltan <strong>' + Math.floor(diff / 86400000) + '</strong> días.';
    }
    upd();
    setInterval(upd, 60000);
  })();

  /* ── Pestañas "¿Qué es la Ley?" ── */
  (function () {
    var panel = document.getElementById('qPanel');
    var tabs = document.querySelectorAll('.qtab');
    if (!panel || !tabs.length) return;
    var FACTS = [
      { n: '01', h: 'Nueva ley de datos personales', p: 'La Ley 21.719 reemplaza a la antigua Ley 19.628 y eleva la exigencia para cualquier empresa que trate datos personales.', t: ['GDPR chileno', 'Reemplaza la Ley 19.628'] },
      { n: '02', h: 'Aplica a casi todas las empresas', p: 'Cualquiera que recopile datos de clientes, usuarios o trabajadores: e-commerce, apps, clínicas, fintech y pymes, sin importar el tamaño.', t: ['E-commerce', 'Apps', 'Pymes', 'Salud'] },
      { n: '03', h: 'Multas de hasta 20.000 UTM', p: 'Las infracciones más graves llegan a cerca de $1.400 millones. En caso de reincidencia, hasta el 4% de tus ingresos anuales.', t: ['Hasta 20.000 UTM', 'Reincidencia: 4% de ingresos'] },
      { n: '04', h: 'Rige desde el 15 de octubre de 2027', p: 'La Ley 21.855, publicada el 23 de noviembre de 2026, movió la fecha original del 1 de diciembre de 2026. Se movió la fecha, no la ley: en los primeros 12 meses la Agencia podrá sancionar a las pymes con amonestación escrita en vez de multa.', t: ['15 de octubre de 2027', 'Ley 21.855', 'Ventana pyme: 12 meses'] }
    ];
    function esc(s) { var d = document.createElement('div'); d.textContent = s; return d.innerHTML; }
    function render(i) {
      var f = FACTS[i];
      var tags = f.t.map(function (x) { return '<span class="service-tag-item">' + esc(x) + '</span>'; }).join('');
      panel.innerHTML = '<span class="qtabs-num">' + f.n + '</span><h3 class="qtabs-h">' + esc(f.h) + '</h3><p class="qtabs-p">' + esc(f.p) + '</p><div class="qtabs-tags">' + tags + '</div>';
    }
    tabs.forEach(function (tab, i) {
      tab.addEventListener('click', function () {
        tabs.forEach(function (t) { t.classList.remove('is-on'); t.setAttribute('aria-selected', 'false'); });
        tab.classList.add('is-on'); tab.setAttribute('aria-selected', 'true');
        render(i);
      });
    });
  })();

  /* ── REVEAL on scroll ── */
  function setupReveal() {
    document.querySelectorAll('[data-stagger]').forEach(function (group) {
      var step = parseInt(group.getAttribute('data-stagger'), 10) || 90;
      Array.prototype.forEach.call(group.children, function (child, i) {
        if (child.classList.contains('reveal') || child.classList.contains('reveal-clip')) {
          child.setAttribute('data-delay', i * step);
        }
      });
    });

    var els = Array.prototype.slice.call(document.querySelectorAll('.reveal, .reveal-clip'));
    if (reduce) { els.forEach(function (e) { e.classList.add('in'); }); return; }

    function reveal(el) {
      var delay = el.getAttribute('data-delay');
      if (delay) el.style.setProperty('--reveal-delay', delay + 'ms');
      el.classList.add('in');
      var d = parseInt(delay, 10) || 0;
      setTimeout(function () { el.classList.add('shown'); }, 760 + d);
    }
    function check() {
      var vh = window.innerHeight || document.documentElement.clientHeight;
      for (var i = els.length - 1; i >= 0; i--) {
        var el = els[i];
        var r = el.getBoundingClientRect();
        if (r.top < vh * 0.92 && r.bottom > 0) {
          reveal(el);
          els.splice(i, 1);
        }
      }
    }
    check();
    window.addEventListener('scroll', check, { passive: true });
    window.addEventListener('resize', check, { passive: true });
    setTimeout(function () {
      document.querySelectorAll('.reveal:not(.shown), .reveal-clip:not(.shown)').forEach(function (e) {
        var r = e.getBoundingClientRect();
        var vh = window.innerHeight || document.documentElement.clientHeight;
        if (r.top < vh * 1.1 && r.bottom > -50) { e.classList.add('in'); e.classList.add('shown'); }
      });
    }, 1600);
  }
  setupReveal();

  /* ── COUNT-UP para números ── */
  function countUp(el) {
    var target = parseFloat(el.getAttribute('data-count'));
    var dec = parseInt(el.getAttribute('data-decimals'), 10) || 0;
    var dur = 1400, start = null;
    function tick(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / dur, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = (target * eased).toFixed(dec);
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = target.toFixed(dec);
    }
    requestAnimationFrame(tick);
  }
  var counters = Array.prototype.slice.call(document.querySelectorAll('[data-count]'));
  if (counters.length) {
    if (reduce) {
      counters.forEach(function (c) { c.textContent = parseFloat(c.getAttribute('data-count')).toFixed(parseInt(c.getAttribute('data-decimals'), 10) || 0); });
    } else {
      var checkCount = function () {
        var vh = window.innerHeight || document.documentElement.clientHeight;
        for (var i = counters.length - 1; i >= 0; i--) {
          var c = counters[i];
          var r = c.getBoundingClientRect();
          if (r.top < vh * 0.9 && r.bottom > 0) { countUp(c); counters.splice(i, 1); }
        }
      };
      checkCount();
      window.addEventListener('scroll', checkCount, { passive: true });
      setTimeout(function () {
        counters.slice().forEach(function (c) { c.textContent = parseFloat(c.getAttribute('data-count')).toFixed(parseInt(c.getAttribute('data-decimals'), 10) || 0); });
      }, 1500);
    }
  }

  /* ── Imagen de equipo: fallback a placeholder monograma ── */
  document.querySelectorAll('.team-photo').forEach(function (img) {
    img.addEventListener('error', function () {
      var ph = img.parentElement.querySelector('.team-ph');
      if (ph) { img.style.display = 'none'; ph.style.display = 'flex'; }
    });
    if (img.complete && img.naturalWidth === 0) img.dispatchEvent(new Event('error'));
  });

  /* ── TOGGLE DARK / LIGHT ── */
  var themeToggle = document.getElementById('themeToggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      if (isDark) {
        document.documentElement.removeAttribute('data-theme');
        localStorage.setItem('adhoc-theme', 'light');
      } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        localStorage.setItem('adhoc-theme', 'dark');
      }
    });
  }

  /* ── Botón flotante: agendar una asesoría ── */
  var floatCta = document.querySelector('.float-cta');
  if (!floatCta && document.querySelector('.footer-inner')) {
    /* el blog no lo trae en su HTML: se agrega aquí */
    floatCta = document.createElement('a');
    floatCta.className = 'float-cta';
    floatCta.href = '/#asesoria';
    floatCta.innerHTML = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4.5" width="18" height="16.5" rx="3"/><path d="M3 10h18M8 2.5v4M16 2.5v4"/></svg>Agenda una asesoría';
    document.body.appendChild(floatCta);
  }
  if (floatCta) {
    var enPantalla = function (id) {
      var el = document.getElementById(id);
      if (!el) return false;
      var r = el.getBoundingClientRect();
      return r.top < window.innerHeight * 0.75 && r.bottom > window.innerHeight * 0.25;
    };
    var verBoton = function () {
      var contacto = document.getElementById('contacto') || document.querySelector('footer');
      var pastHero = window.scrollY > window.innerHeight * 0.6;
      var alFinal = contacto && contacto.getBoundingClientRect().top < window.innerHeight * 0.9;
      floatCta.classList.toggle('show', pastHero && !alFinal && !enPantalla('asesoria') && !enPantalla('evaluacion'));
    };
    window.addEventListener('scroll', verBoton, { passive: true });
    window.addEventListener('resize', verBoton, { passive: true });
    verBoton();
  }

  /* ── FORM: validación + envío real vía Formspree ── */
  var form = document.getElementById('contactForm');
  var toast = document.getElementById('toast');
  var errorMsg = document.getElementById('formErrorMsg');

  if (form) {
    form.querySelectorAll('[required]').forEach(function (f) {
      f.addEventListener('input', function () { f.classList.remove('error'); });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      /* validación */
      var valid = true;
      form.querySelectorAll('[required]').forEach(function (f) {
        if (!f.value.trim()) { f.classList.add('error'); valid = false; }
        else f.classList.remove('error');
      });
      var email = form.querySelector('#email');
      if (email && email.value && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.value)) {
        email.classList.add('error'); valid = false;
      }
      if (!valid) {
        var firstErr = form.querySelector('.error');
        if (firstErr) firstErr.focus();
        return;
      }

      /* estado enviando */
      var btn = form.querySelector('.form-submit');
      var label = btn.querySelector('.lbl');
      var orig = label ? label.textContent : btn.textContent;
      if (label) label.textContent = 'Enviando…'; else btn.textContent = 'Enviando…';
      btn.disabled = true;
      if (errorMsg) errorMsg.textContent = '';

      /* envío a Formspree, con la página desde donde escribe (para medir qué páginas traen consultas) */
      var datos = new FormData(form);
      datos.append('pagina', window.location.pathname);
      fetch(form.action, {
        method: 'POST',
        body: datos,
        headers: { Accept: 'application/json' }
      })
        .then(function (res) {
          if (res.ok) {
            form.reset();
            if (label) label.textContent = orig; else btn.textContent = orig;
            btn.disabled = false;
            if (toast) {
              toast.textContent = '✓ Mensaje enviado correctamente';
              toast.classList.add('show');
              setTimeout(function () { toast.classList.remove('show'); }, 3500);
            }
          } else {
            return res.json().then(function (data) {
              throw new Error((data && data.error) || 'Error al enviar');
            });
          }
        })
        .catch(function (err) {
          if (label) label.textContent = orig; else btn.textContent = orig;
          btn.disabled = false;
          if (errorMsg) {
            errorMsg.textContent = 'No se pudo enviar el mensaje. Inténtalo de nuevo o contáctanos por LinkedIn.';
          }
          console.error('Form error:', err);
        });
    });
  }
})();

/* ── Enlaces antiguos: los anclajes de la Ley 21.719 se mudaron a /proteccion-de-datos/ ── */
(function () {
  var MUDADOS = { '#ley': 1, '#pasos': 1, '#informe': 1, '#charlas': 1, '#evaluacion': 1 };
  var h = window.location.hash;
  if (!h || !MUDADOS[h]) return;
  if (document.getElementById(h.slice(1))) return; // el anclaje existe en esta página
  window.location.replace('/proteccion-de-datos/' + h);
}());
