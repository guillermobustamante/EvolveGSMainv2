(() => {
  const canvas = document.querySelector('.hero-film__particles');
  const frame = canvas.parentElement;
  const enabled = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // 15 x 15 alpha sample of the standalone icon; each set bit anchors a stroke.
  const rows = [0x7fe0, 0x7ff8, 0x7f3c, 0x7c0e, 0x7806, 0x7ce7, 0x6463, 0x6223,
    0x6303, 0x7387, 0x3006, 0x380e, 0x1e3c, 0x0ff8, 0x03e0];
  const styles = getComputedStyle(frame);
  const teal = styles.getPropertyValue('--teal').trim();
  const cyan = styles.getPropertyValue('--cyan').trim();
  const particles = [];
  const idleLifetimeMs = 3300;
  rows.forEach((bits, y) => {
    for (let x = 0; x < 15; x++) {
      if (!(bits & (1 << x))) continue;
      const i = particles.length;
      particles.push({ u: (x - 7) * 5, v: (y - 7) * 5, phase: i * 2.4,
        radius: 35 + (i * 37) % 115, rate: 3 + (i * 11) % 12, x: 0, y: 0 });
    }
  });
  let x, y, moved, previous, energy, tick;
  function stop() {
    cancelAnimationFrame(tick);
    canvas.hidden = true;
  }
  function draw(now) {
    const idle = Math.max(0, now - moved);
    if (idle >= idleLifetimeMs) return stop();
    const dt = Math.min(0.05, Math.max(0.001, (now - previous) / 1000));
    previous = now;
    energy *= Math.exp(-dt * 4);
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.globalAlpha = Math.min(1, (idleLifetimeMs - idle) / 450) * 0.94;
    ctx.lineCap = 'round';
    particles.forEach((p, i) => {
      const angle = p.phase + now * 0.002;
      const follow = 1 - Math.exp(-p.rate * dt);
      const dx = (x + p.u + Math.cos(angle) * p.radius * energy - p.x) * follow;
      const dy = (y + p.v + Math.sin(angle) * p.radius * energy - p.y) * follow;
      p.x += dx;
      p.y += dy;
      const length = Math.hypot(dx, dy) || 1;
      const tail = Math.min(10, length * 0.024 / dt);
      ctx.strokeStyle = i % 8 ? teal : cyan;
      ctx.lineWidth = i % 3 ? 2 : 2.6;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(p.x - dx / length * tail + 0.7, p.y - dy / length * tail - 0.7);
      ctx.stroke();
    });
    tick = requestAnimationFrame(draw);
  }
  function move(event) {
    if (event.pointerType !== 'mouse' || event.target.closest('button')) return stop();
    const bounds = frame.getBoundingClientRect();
    const nx = Math.max(40, Math.min(bounds.width - 40, event.clientX - bounds.left));
    const ny = Math.max(40, Math.min(bounds.height - 40, event.clientY - bounds.top));
    const now = performance.now();
    if (canvas.hidden) {
      canvas.width = frame.clientWidth;
      canvas.height = frame.clientHeight;
      canvas.hidden = false;
      energy = 1;
      previous = now;
      particles.forEach(p => {
        const entryRadius = p.radius * 5;
        p.x = nx + Math.cos(p.phase) * entryRadius;
        p.y = ny + Math.sin(p.phase) * entryRadius;
      });
      tick = requestAnimationFrame(draw);
    } else {
      energy = Math.min(1, energy + Math.hypot(nx - x, ny - y) / 180);
    }
    x = nx; y = ny; moved = now;
  }
  function configure() {
    stop();
    if (enabled.matches) frame.addEventListener('pointermove', move);
    else frame.removeEventListener('pointermove', move);
  }
  configure();
  enabled.addEventListener('change', configure);
  frame.addEventListener('pointerleave', stop);
  frame.addEventListener('pointercancel', stop);
  frame.addEventListener('focusin', stop);
  document.addEventListener('visibilitychange', stop);
  window.addEventListener('resize', stop);
})();
