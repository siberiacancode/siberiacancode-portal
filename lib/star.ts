export function animateStar(canvas: HTMLCanvasElement) {
  const context = canvas.getContext('2d');
  if (!context) return;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let anim = 0;
  const hold = 2650;
  const cycle = 4000;
  let elapsed = 0;
  let lastFrame = 0;
  let visible = false;
  let paused = false;
  function createPoints() {
    let seed = 1432;
    const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    const points = [];
    function curve(m: number, a: number, r: number, jitter: number) {
      let b = a - Math.PI / 2;
      const petal = (0.5 + 0.5 * Math.cos(a * 6)) ** 3;
      let radius = (110 + 290 * petal) * r;
      if (m === 0) {
        b += 0.07 * Math.sin(8 * r) * Math.sin(a * 6);
        radius += 22 * Math.sin(5 * r + a * 6) * r;
      } else if (m === 1) {
        radius = (300 * r) / (0.94 + 0.16 * Math.cos(6 * a));
        b += r * 0.94;
      } else if (m === 2) {
        b += r * 0.85;
        radius = 325 * (0.45 + 0.53 * Math.cos(3 * a) ** 2) * (0.46 + 0.6 * r);
      } else {
        radius = (284 + 88 * Math.cos(6 * a + 4 * r)) * (0.11 + 0.93 * r);
        b += 0.6 * Math.cos(r * 4);
      }
      radius += jitter;
      return [radius * Math.cos(b), radius * Math.sin(b)];
    }
    for (let j = 0; j < 90; j++) {
      const r = Math.sqrt((j + 1) / 90);
      for (let k = 0; k < 216; k++) {
        const a = ((k + 0.5 * (j % 2)) * Math.PI) / 108;
        const mist = rnd() > 0.78;
        const d = (rnd() - 0.5) * (mist ? 210 : 6) * r;
        const phase = 3 * a + 5 * r + (mist ? d : d * 0.1);
        const amplitude = (mist ? 16 : 6) * r;
        const alpha = Math.floor((mist ? 0.3 : 0.95) * (0.18 + rnd() * 0.82) * 10);
        points.push({
          shapes: [0, 1, 2, 3].map((mode) => curve(mode, a, r, d)),
          color: `rgba(245,245,245,${0.065 + alpha * 0.091})`,
          size: rnd() * 2.2 + 1.15,
          dx: amplitude * Math.cos(phase),
          dy: amplitude * Math.sin(phase)
        });
      }
    }
    return points;
  }
  let points: ReturnType<typeof createPoints> | undefined;
  function paint(time: number) {
    if (!context) return;
    if (!reduce.matches) anim = requestAnimationFrame(paint);
    points ??= createPoints();
    if (lastFrame) elapsed += time - lastFrame;
    lastFrame = time;

    const mode = Math.floor(elapsed / cycle) % 4;
    const next = (mode + 1) % 4;
    const position = elapsed % cycle;
    const f = Math.max(0, (position - hold) / (cycle - hold));
    const t = f * f * (3 - 2 * f);

    const phase = (2 * Math.PI * elapsed) / hold;
    const cos = reduce.matches ? 0 : Math.cos(phase);
    const sin = reduce.matches ? 0 : Math.sin(phase);
    context.resetTransform();
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.save();
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    context.globalCompositeOperation = 'lighter';
    for (const { shapes, color, size, dx, dy } of points) {
      const a = shapes[mode];
      const b = shapes[next];
      context.fillStyle = color;
      context.fillRect(
        centerX + a[0] + (b[0] - a[0]) * t + dx * cos - dy * sin,
        centerY + a[1] + (b[1] - a[1]) * t + dx * sin + dy * cos,
        size,
        size
      );
    }
    context.restore();
  }
  function stop() {
    cancelAnimationFrame(anim);
    lastFrame = 0;
  }
  function sync() {
    stop();
    if (paused || !visible || document.hidden) return;
    paint(performance.now());
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  observer.observe(canvas);
  document.addEventListener('visibilitychange', sync);
  reduce.addEventListener('change', sync);
  return {
    setPaused(value: boolean) {
      paused = value;
      sync();
    },
    dispose() {
      observer.disconnect();
      reduce.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
      stop();
    }
  };
}
