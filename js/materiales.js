/* Visor de fotos de Materiales.
   - Con mouse: la foto cambia según la parte de la imagen sobre la que está el puntero
     (la imagen se divide en franjas verticales, una por foto) y vuelve a la primera al salir.
   - Con el dedo: cada toque pasa a la foto siguiente.
   - Los puntos de abajo también cambian la foto. */
(function () {
  document.querySelectorAll('[data-viewer]').forEach(function (viewer) {
    const frame = viewer.querySelector('.mat-viewer__frame');
    const slides = Array.from(viewer.querySelectorAll('.mat-viewer__slide'));
    const dots = Array.from(viewer.querySelectorAll('.mat-viewer__dots button'));
    const name = viewer.querySelector('.mat-viewer__name');
    const count = viewer.querySelector('.mat-viewer__count');
    const total = slides.length;
    let actual = 0;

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

    // Carga las demás fotos cuando el visor se acerca a la pantalla, para que el cambio sea inmediato
    slides.forEach(function (s) {
      const img = s.querySelector('img');
      if (img && 'IntersectionObserver' in window) {
        new IntersectionObserver(function (e, o) {
          if (e[0].isIntersecting) { img.loading = 'eager'; o.disconnect(); }
        }, { rootMargin: '400px' }).observe(viewer);
      }
    });

    frame.addEventListener('pointermove', function (e) {
      if (e.pointerType !== 'mouse') return;
      const r = frame.getBoundingClientRect();
      const n = Math.min(total - 1, Math.max(0, Math.floor((e.clientX - r.left) / r.width * total)));
      mostrar(n);
    });
    frame.addEventListener('pointerleave', function (e) {
      if (e.pointerType === 'mouse') mostrar(0);
    });
    frame.addEventListener('pointerup', function (e) {
      if (e.pointerType !== 'mouse') mostrar((actual + 1) % total);
    });
    dots.forEach(function (d, k) {
      d.addEventListener('click', function () { mostrar(k); });
    });
  });
})();
