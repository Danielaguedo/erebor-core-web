/* Pasarela del hero: reproduce las animaciones una tras otra con fundido.
   - Escritorio: webm (VP9) con mp4 de respaldo. Celular (<= 768 px): mp4 de 720.
   - Solo se descarga el video actual y el siguiente.
   - Se pausa cuando el hero sale de pantalla; con "reducir movimiento" solo muestra los pósters. */
(function () {
  const media = document.querySelector('.hero__media');
  if (!media) return;
  const vids = Array.from(media.querySelectorAll('.hero__video'));
  const btns = Array.from(document.querySelectorAll('.hero__dot'));
  const etiqueta = document.querySelector('.hero__reel-label');
  const code = etiqueta && etiqueta.querySelector('.hero__reel-code');
  const name = etiqueta && etiqueta.querySelector('.hero__reel-name');
  if (!vids.length) return;

  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const small = window.matchMedia('(max-width: 768px)').matches;
  let actual = 0;
  let visible = true;

  function fuente(v, src, type) {
    const s = document.createElement('source');
    s.src = src;
    s.type = type;
    v.appendChild(s);
  }

  function cargar(v) {
    if (v.dataset.cargado) return;
    const base = v.dataset.src;
    if (small) {
      fuente(v, base + '-720.mp4', 'video/mp4');
    } else {
      fuente(v, base + '.webm', 'video/webm');
      fuente(v, base + '.mp4', 'video/mp4');
    }
    v.dataset.cargado = '1';
    v.muted = true;
    v.preload = 'auto';
    v.load();
  }

  function reproducir() {
    const v = vids[actual];
    if (!reduce && visible) v.play().catch(function () {});
  }

  function mostrar(n) {
    const antes = vids[actual];
    antes.classList.remove('is-active');
    antes.pause();
    if (btns[actual]) {
      btns[actual].classList.remove('is-active');
      btns[actual].setAttribute('aria-pressed', 'false');
    }
    actual = n;
    const v = vids[actual];
    if (!reduce) {
      cargar(v);
      try { v.currentTime = 0; } catch (e) {}
    }
    v.classList.add('is-active');
    if (btns[actual]) {
      btns[actual].classList.add('is-active');
      btns[actual].setAttribute('aria-pressed', 'true');
      if (code && name) {
        etiqueta.classList.remove('is-in');
        void etiqueta.offsetWidth; // reinicia la animación del nombre
        code.textContent = btns[actual].dataset.code;
        name.textContent = btns[actual].dataset.name;
        etiqueta.classList.add('is-in');
      }
    }
    reproducir();
    if (!reduce) cargar(vids[(actual + 1) % vids.length]);
  }

  vids.forEach(function (v, k) {
    v.addEventListener('ended', function () { mostrar((k + 1) % vids.length); });
  });
  btns.forEach(function (b, k) {
    b.addEventListener('click', function () { if (k !== actual) mostrar(k); });
  });

  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (entradas) {
      visible = entradas[0].isIntersecting;
      if (visible) reproducir(); else vids[actual].pause();
    }, { threshold: 0.15 }).observe(media);
  }

  mostrar(0);
})();
