(() => {
  const strip = document.getElementById('strip');

  // Координаты в процентах от плитки (квадрат аватарки 1254x1254).
  // x,y — старт пути (левый верхний угол), w — ширина, to — левый край в конце пути,
  // s — 1, если существо в оригинале смотрит в сторону первого движения.
  const sprites = [
    { id: 'shrimp', cls: 'shrimp', x: 64.19, y: 77.67, w: 15.07, to: 40.0, t: 44 },
    { id: 'snail1', cls: 'snail',  x: 27.5,  y: 61.8,  w: 9.57,  to: 44.5, t: 70 },
    { id: 'snail2', cls: 'snail',  x: 88.0,  y: 89.55, w: 10.05, to: 72.5, t: 64 },
  ];

  // 4 плитки: аватарка, зеркало, аватарка, зеркало — лента закольцована без шва.
  for (let i = 0; i < 4; i++) {
    const flip = i % 2 === 1;
    const tile = document.createElement('div');
    tile.className = 'tile' + (flip ? ' flip' : '');
    const bg = new Image();
    bg.src = 'assets/bg.jpg';
    bg.alt = '';
    bg.draggable = false;
    tile.appendChild(bg);

    sprites.forEach((sp, k) => {
      const el = document.createElement('div');
      el.className = 'sp ' + sp.cls;
      const x = flip ? 100 - sp.x - sp.w : sp.x;
      const to = flip ? 100 - sp.to - sp.w : sp.to;
      el.style.setProperty('--x', x);
      el.style.setProperty('--y', sp.y);
      el.style.setProperty('--w', sp.w);
      el.style.setProperty('--d', ((to - x) / sp.w * 100).toFixed(2));
      el.style.setProperty('--s', flip ? -1 : 1);
      el.style.setProperty('--t', sp.t + 's');
      el.style.setProperty('--delay', '-' + (((i * 7 + k * 13) % sp.t)) + 's');
      const img = new Image();
      img.src = 'assets/' + sp.id + '.png';
      img.alt = '';
      img.draggable = false;
      el.appendChild(img);
      tile.appendChild(el);
    });
    strip.appendChild(tile);
  }

  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  // Лёгкий параллакс: мышь и прокрутка двигают ленту по вертикали
  let ty = 0, my = 0;
  addEventListener('pointermove', e => { ty = e.clientY / innerHeight - 0.5; }, { passive: true });
  (function frame() {
    my += (ty - my) * 0.05;
    const max = document.documentElement.scrollHeight - innerHeight;
    const p = max > 0 ? scrollY / max : 0.5;
    strip.style.translate = `0 ${(-my * 2 + (0.5 - p) * 5).toFixed(3)}vh`;
    requestAnimationFrame(frame);
  })();
})();
