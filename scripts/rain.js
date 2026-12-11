/* Lightweight canvas rain. The loop sleeps when rain is off, motion is reduced, or the tab is hidden. */
(() => {
  const canvas = document.getElementById('rain');
  if (!canvas) return;
  const context = canvas.getContext('2d', { alpha: true });
  if (!context) return;

  const media = window.matchMedia('(prefers-reduced-motion: reduce)');
  const drops = [];
  let width = 0;
  let height = 0;
  let frame = 0;
  let active = !media.matches;
  let lastTime = 0;

  function resize() {
    const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = Math.round(width * ratio);
    canvas.height = Math.round(height * ratio);
    context.setTransform(ratio, 0, 0, ratio, 0, 0);
    const amount = Math.min(115, Math.round(width / 9));
    drops.length = 0;
    for (let i = 0; i < amount; i += 1) {
      drops.push({ x: Math.random() * width, y: Math.random() * height, length: 7 + Math.random() * 14, speed: 110 + Math.random() * 170, opacity: 0.08 + Math.random() * 0.2 });
    }
    paint();
  }

  function paint(time = 0) {
    context.clearRect(0, 0, width, height);
    if (!active || document.hidden) return;
    const delta = lastTime ? Math.min((time - lastTime) / 1000, 0.04) : 0;
    lastTime = time;
    context.lineWidth = 1;
    for (const drop of drops) {
      context.strokeStyle = `rgba(140, 184, 223, ${drop.opacity})`;
      context.beginPath();
      context.moveTo(drop.x, drop.y);
      context.lineTo(drop.x - 2, drop.y + drop.length);
      context.stroke();
      drop.y += drop.speed * delta;
      drop.x -= drop.speed * delta * 0.08;
      if (drop.y > height + drop.length) {
        drop.y = -drop.length;
        drop.x = Math.random() * width;
      }
    }
    frame = window.requestAnimationFrame(paint);
  }

  function setActive(value) {
    active = Boolean(value) && !media.matches;
    if (frame) window.cancelAnimationFrame(frame);
    frame = 0;
    lastTime = 0;
    context.clearRect(0, 0, width, height);
    if (active && !document.hidden) frame = window.requestAnimationFrame(paint);
  }

  window.addEventListener('resize', resize, { passive: true });
  document.addEventListener('visibilitychange', () => setActive(active));
  media.addEventListener?.('change', (event) => setActive(!event.matches));
  resize();
  setActive(active);
  window.MidnightRain = { setActive, get active() { return active; } };
})();
