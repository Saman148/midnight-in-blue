/* Tiny grid game: redraw only after input, so it does not keep an idle animation loop alive. */
(() => {
  const canvas = document.getElementById('game-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const tile = 16;
  const columns = canvas.width / tile;
  const rows = canvas.height / tile;
  const starts = { player: { x: 1, y: 9 }, treats: [{ x: 5, y: 8 }, { x: 12, y: 3 }, { x: 17, y: 8 }], lily: { x: 18, y: 2 } };
  const walls = new Set(['3,2','3,3','3,4','7,5','8,5','9,5','14,2','14,3','14,4','6,9','10,8','10,9','11,9','16,5','17,5']);
  const status = document.getElementById('game-status');
  const count = document.getElementById('game-count');
  const win = document.getElementById('game-win');
  let player = { ...starts.player };
  let treats = starts.treats.map((point) => ({ ...point, found: false }));
  let started = false;
  let finished = false;

  function drawLily(x, y) {
    const cx = x * tile + 8;
    const cy = y * tile + 8;
    ctx.fillStyle = '#d7e5ef';
    for (let i = 0; i < 5; i += 1) {
      const angle = (Math.PI * 2 * i) / 5;
      ctx.beginPath();
      ctx.ellipse(cx + Math.cos(angle) * 4, cy + Math.sin(angle) * 4, 3, 5, angle, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#98b7d2';
    ctx.fillRect(cx - 1, cy - 1, 3, 3);
  }

  function drawTreat(point, index) {
    const x = point.x * tile;
    const y = point.y * tile;
    ctx.fillStyle = index % 2 ? '#c56d78' : '#d87882';
    ctx.fillRect(x + 4, y + 5, 8, 8);
    ctx.fillRect(x + 5, y + 3, 6, 2);
    ctx.fillStyle = '#8bad9a';
    ctx.fillRect(x + 6, y + 1, 2, 3);
    ctx.fillRect(x + 9, y + 2, 3, 2);
    ctx.fillStyle = 'rgba(255,230,221,.7)';
    ctx.fillRect(x + 6, y + 7, 2, 2);
  }

  function drawCat() {
    const x = player.x * tile;
    const y = player.y * tile;
    ctx.fillStyle = '#050a12';
    ctx.fillRect(x + 3, y + 6, 10, 8);
    ctx.fillRect(x + 4, y + 3, 3, 4);
    ctx.fillRect(x + 9, y + 3, 3, 4);
    ctx.fillRect(x + 12, y + 9, 3, 3);
    ctx.fillStyle = '#b9d1e5';
    ctx.fillRect(x + 5, y + 8, 1, 1);
    ctx.fillRect(x + 10, y + 8, 1, 1);
  }

  function render() {
    ctx.fillStyle = '#0a1929';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    for (let y = 0; y < rows; y += 1) {
      for (let x = 0; x < columns; x += 1) {
        const tint = (x + y) % 2 === 0 ? '#0d2032' : '#0b1c2d';
        ctx.fillStyle = tint;
        ctx.fillRect(x * tile, y * tile, tile, tile);
        if ((x * 7 + y * 3) % 13 === 0) {
          ctx.fillStyle = 'rgba(134,177,214,.12)';
          ctx.fillRect(x * tile + 4, y * tile + 5, 1, 1);
        }
      }
    }
    ctx.fillStyle = '#172d40';
    for (const wall of walls) {
      const [x, y] = wall.split(',').map(Number);
      ctx.fillRect(x * tile, y * tile, tile, tile);
      ctx.fillStyle = 'rgba(146,183,211,.13)';
      ctx.fillRect(x * tile + 3, y * tile + 3, 2, 2);
      ctx.fillStyle = '#172d40';
    }
    treats.forEach((point, index) => { if (!point.found) drawTreat(point, index); });
    if (started && treats.every((point) => point.found)) drawLily(starts.lily.x, starts.lily.y);
    drawCat();
  }

  function reset() {
    player = { ...starts.player };
    treats = starts.treats.map((point) => ({ ...point, found: false }));
    started = true;
    finished = false;
    win.hidden = true;
    status.textContent = 'Find the three little treats.';
    count.textContent = '0 / 3';
    render();
  }

  function move(direction) {
    if (!started || finished) return;
    const offsets = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
    const [dx, dy] = offsets[direction] || [0, 0];
    const next = { x: player.x + dx, y: player.y + dy };
    if (next.x < 0 || next.x >= columns || next.y < 0 || next.y >= rows || walls.has(`${next.x},${next.y}`)) return;
    player = next;
    const treat = treats.find((point) => !point.found && point.x === player.x && point.y === player.y);
    if (treat) {
      treat.found = true;
      const found = treats.filter((point) => point.found).length;
      count.textContent = `${found} / ${treats.length}`;
      status.textContent = found === treats.length ? 'A little flower appeared. Go find it.' : 'A treat! There’s another one out there.';
    }
    if (treats.every((point) => point.found) && player.x === starts.lily.x && player.y === starts.lily.y) {
      finished = true;
      status.textContent = 'You found the lily. Happy birthday, Mateo.';
      win.hidden = false;
      window.setTimeout(() => window.dispatchEvent(new Event('birthday-game-won')), 900);
    }
    render();
  }

  document.querySelectorAll('[data-move]').forEach((button) => {
    button.addEventListener('click', () => move(button.dataset.move));
  });
  window.addEventListener('keydown', (event) => {
    if (event.altKey || event.ctrlKey || event.metaKey || /INPUT|TEXTAREA|SELECT/.test(document.activeElement?.tagName || '')) return;
    const keys = { ArrowUp: 'up', w: 'up', W: 'up', ArrowDown: 'down', s: 'down', S: 'down', ArrowLeft: 'left', a: 'left', A: 'left', ArrowRight: 'right', d: 'right', D: 'right' };
    if (keys[event.key]) {
      if (started) event.preventDefault();
      move(keys[event.key]);
    }
  });
  window.addEventListener('show-cat-game', reset);
  render();
})();
