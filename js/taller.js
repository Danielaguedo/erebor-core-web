/* Sección "En el taller".
   - Cada video carga sus fuentes (webm y mp4) solo cuando se acerca a la pantalla.
   - Se reproduce mientras se ve al menos un 40 % y se pausa al salir.
   - La doble vista usa la versión vertical (data-vertical) en pantallas de hasta 768 px,
     y sus pestañas cambian entre el molde de adoquines y el troquel.
   - Con "reducir movimiento" solo se muestran los pósters. */
(function () {
  const seccion = document.getElementById('taller');
  if (!seccion) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const small = window.matchMedia('(max-width: 768px)').matches;
  const videos = Array.from(seccion.querySelectorAll('.taller-video'));

  function fuente(v, src, type) {
    const s = document.createElement('source');
    s.src = src;
    s.type = type;
    v.appendChild(s);
  }

  function cargar(v) {
    if (v.dataset.cargado) return;
    const base = (small && v.dataset.vertical) ? v.dataset.vertical : v.dataset.src;
    fuente(v, base + '.webm', 'video/webm');
    fuente(v, base + '.mp4', 'video/mp4');
    v.dataset.cargado = '1';
    v.muted = true;
    v.load();
  }

  // Pósters verticales de la doble vista en celular
  if (small) {
    videos.forEach(function (v) { if (v.dataset.posterV) v.poster = v.dataset.posterV; });
  }

  function activo(v) {
    return !v.classList.contains('doble__video') || v.classList.contains('is-active');
  }

  function revisar(v) {
    if (reduce) return;
    if (v._visible && activo(v)) {
      cargar(v);
      v.play().catch(function () {});
    } else {
      v.pause();
    }
  }

  if ('IntersectionObserver' in window) {
    // Precarga cuando falta poco para llegar
    const cerca = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting && !reduce && activo(e.target)) { cargar(e.target); cerca.unobserve(e.target); }
      });
    }, { rootMargin: '300px 0px' });
    // Reproduce o pausa según se vea
    const vista = new IntersectionObserver(function (es) {
      es.forEach(function (e) { e.target._visible = e.isIntersecting; revisar(e.target); });
    }, { threshold: 0.4 });
    videos.forEach(function (v) { cerca.observe(v); vista.observe(v); });
  }

  // Pestañas de la doble vista
  const tabs = Array.from(seccion.querySelectorAll('.doble__tab'));
  tabs.forEach(function (t) {
    t.addEventListener('click', function () {
      tabs.forEach(function (o) {
        const on = o === t;
        o.classList.toggle('is-active', on);
        o.setAttribute('aria-selected', on ? 'true' : 'false');
        const v = document.getElementById(o.getAttribute('aria-controls'));
        v.classList.toggle('is-active', on);
        if (on) { v._visible = true; try { v.currentTime = 0; } catch (e) {} }
        revisar(v);
      });
    });
  });
})();
