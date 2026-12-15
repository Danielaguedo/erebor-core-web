/* Visor de fotos de Materiales.
   - Las fotos pasan solas con fundido cada pocos segundos mientras el visor está en pantalla.
   - Con el mouse encima se detiene; los puntos de abajo eligen la foto.
   - En celular, tocar la foto pasa a la siguiente.
   - Con "reducir movimiento" no pasa sola. */
(function () {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const PAUSA = 4000;

  document.querySelectorAll('[data-viewer]').forEach(function (viewer) {
    const frame = viewer.querySelector('.mat-viewer__frame');
    const slides = Array.from(viewer.querySelectorAll('.mat-viewer__slide'));
    const dots = Array.from(viewer.querySelectorAll('.mat-viewer__dots button'));
    const name = viewer.querySelector('.mat-viewer__name');
    const count = viewer.querySelector('.mat-viewer__count');
    const total = slides.length;
    let actual = 0;
    let reloj = null;
    let enPantalla = false;
    let encima = false;

    function dos(n) { return (n < 10 ? '0' : '') + n; }

    function mostrar(n) {
      if (n === actual) return;
      slides[actual].classList.remove('is-active');
      if (dots[actual]) { dots[actual].classList.remove('is-active'); dots[actual].setAttribute('aria-pressed', 'false'); }
      actual = n;
      slides[actual].classList.add('is-active');
      if (dots[actual]) { dots[actual].classList.add('is-active'); dots[actual].setAttribute('aria-pressed', 'true'); }
      if (name) name.textContent = slides[actual].dataset.name;
      if (count) count.textContent = dos(actual + 1) + ' / ' + dos(total);
    }

    function siguiente() { mostrar((actual + 1) % total); }

    function revisar() {
      const debe = !reduce && enPantalla && !encima;
      if (debe && !reloj) reloj = setInterval(siguiente, PAUSA);
      if (!debe && reloj) { clearInterval(reloj); reloj = null; }
    }

    function reiniciar() { if (reloj) { clearInterval(reloj); reloj = null; } revisar(); }

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (e) {
        enPantalla = e[0].isIntersecting;
        if (enPantalla) slides.forEach(function (s) { const i = s.querySelector('img'); if (i) i.loading = 'eager'; });
        revisar();
      }, { threshold: 0.3 }).observe(viewer);
    }

    frame.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') { encima = true; revisar(); } });
    frame.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') { encima = false; revisar(); } });
    frame.addEventListener('pointerup', function (e) { if (e.pointerType !== 'mouse') { siguiente(); reiniciar(); } });
    dots.forEach(function (d, k) {
      d.addEventListener('click', function () { mostrar(k); reiniciar(); });
    });
  });
})();
