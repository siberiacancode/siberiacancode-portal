export function parallax(hero: HTMLElement) {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const layers = hero.querySelectorAll<HTMLImageElement>('.land img');
  let tx = 0;
  let ty = 0;
  let x = 0;
  let y = 0;
  let scroll = 0;
  let targetScroll = 0;
  let frame = 0;
  let last = 0;
  let visible = true;
  function paint(now: number) {
    const step = 1 - Math.exp(-Math.min(now - last, 45) / 140);
    last = now;
    x += (tx - x) * step;
    y += (ty - y) * step;
    scroll += (targetScroll - scroll) * step;
    layers.forEach((layer, i) => {
      const dx = x * [1.8, 5, 11][i];
      const dy = y * [0.9, 2, 4][i] + scroll * [12, 6, 0][i];
      layer.style.transform = `translate3d(${dx}px,${dy}px,0)`;
    });
    frame =
      Math.max(Math.abs(x - tx), Math.abs(y - ty), Math.abs(scroll - targetScroll)) > 0.001
        ? requestAnimationFrame(paint)
        : 0;
  }
  function schedule() {
    if (visible && !reduce.matches && !frame) frame = requestAnimationFrame(paint);
  }
  function onScroll() {
    if (!visible || reduce.matches) return;
    targetScroll = Math.min(1, window.scrollY / Math.max(1, hero.offsetHeight));
    schedule();
  }
  hero.onpointermove = (e) => {
    if (reduce.matches || e.pointerType !== 'mouse') return;
    const rect = hero.getBoundingClientRect();
    tx = 1 - (2 * (e.clientX - rect.left)) / rect.width;
    ty = 1 - (2 * (e.clientY - rect.top)) / rect.height;
    schedule();
  };
  hero.onpointerleave = () => {
    tx = ty = 0;
    schedule();
  };
  function reset() {
    cancelAnimationFrame(frame);
    frame = tx = ty = x = y = scroll = targetScroll = 0;
    layers.forEach((layer) => (layer.style.transform = ''));
  }
  const onChange = () => {
    reset();
    onScroll();
  };
  reduce.addEventListener('change', onChange);
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) onScroll();
    else reset();
  });
  observer.observe(hero);
  window.addEventListener('scroll', onScroll, { passive: true });
  return () => {
    observer.disconnect();
    window.removeEventListener('scroll', onScroll);
    reduce.removeEventListener('change', onChange);
    hero.onpointermove = null;
    hero.onpointerleave = null;
    reset();
  };
}
