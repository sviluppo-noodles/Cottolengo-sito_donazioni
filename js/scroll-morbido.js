/* Scorrimento morbido con inerzia (decisione 155).
   Libreria: Lenis 1.3.11 (MIT, darkroomengineering), file js/lenis.min.js, licenza in js/lenis-LICENSE.txt.
   Attivo SOLO con mouse (hover + puntatore preciso): su telefono, tablet e trackpad l'inerzia c'è già.
   Non parte per chi ha chiesto «riduci movimento». Tastiera, ricerca nella pagina e lettori di schermo restano nativi. */
(function () {
  'use strict';
  if (typeof Lenis === 'undefined') return;
  var ridotto = window.matchMedia('(prefers-reduced-motion: reduce)');
  var mouse = window.matchMedia('(hover: hover) and (pointer: fine)');
  if (ridotto.matches || !mouse.matches) return;

  var lenis = new Lenis({
    duration: 0.8,                                                   /* durata della frenata: 0,8 s */
    easing: function (t) { return 1 - Math.pow(1 - t, 4); },          /* parte pronta, frena piano, senza coda lunga */
    smoothWheel: true,
    wheelMultiplier: 1.2,                                            /* ogni scatto di rotellina percorre il 20% in più */
    autoRaf: true,
    prevent: function (nodo) { return !!(nodo.closest && nodo.closest('dialog[open]')); }   /* finestre aperte: non si scorre la pagina sotto */
  });
  window.lenis = lenis;

  /* link interni (#dona, #contatti…): scorrimento morbido, con lo stesso scarto sotto il menu fisso di prima */
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href*="#"]');
    if (!a || (a.target && a.target !== '_self')) return;
    /* vale anche per i link «index.html#sezione» cliccati dalla stessa pagina (es. FAQ nel menu della home) */
    if (a.origin !== location.origin || a.pathname.replace(/index\.html$/, '') !== location.pathname.replace(/index\.html$/, '') || a.search !== location.search) return;
    var id = a.hash.slice(1);
    if (!id) return;
    var el = document.getElementById(decodeURIComponent(id));
    if (!el) return;
    e.preventDefault();
    var pad = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
    var marg = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
    lenis.scrollTo(el, { offset: -(pad + marg) });
    history.pushState(null, '', '#' + id);
    if (!el.hasAttribute('tabindex') && !/^(A|BUTTON|INPUT|SELECT|TEXTAREA|SUMMARY)$/.test(el.tagName)) el.setAttribute('tabindex', '-1');
    el.focus({ preventScroll: true });
  });
})();
