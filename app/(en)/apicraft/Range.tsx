// Each contour masks the lines behind it as the ridge folds towards the viewer.
function contour(row: number) {
  const t = row / 76;
  const points = [];
  for (let x = 0; x <= 1280; x += 4) {
    const u = x + 110 * t;
    const peak = (center: number, width: number) => Math.exp(-(((u - center) / width) ** 2));
    const ridge =
      160 * peak(805, 130) + 212 * peak(1240, 148) + 75 * peak(1050, 84) + 52 * peak(592, 90);
    const detail =
      Math.sin(u * 0.028 + t * 11) * 18 +
      Math.sin(u * 0.059 - t * 8) * 9 +
      Math.sin(u * 0.135 + t * 14) * 4 +
      Math.sin(u * 0.33 - t * 5) * 2;
    const y =
      390 +
      178 * t -
      (ridge + detail) * (1 - t * 0.7) +
      32 * Math.cos(x * 0.008 + t * 7) +
      18 * Math.sin(x * 0.013 - t * 5);
    points.push(`${x},${Math.round(y)}`);
  }
  return `M${points.join(' ')}V600H0Z`;
}

export function Range() {
  return (
    <svg
      aria-hidden='true'
      className='absolute inset-0 -z-10 h-full! w-full! stroke-none! max-[801px]:top-auto max-[801px]:left-auto max-[801px]:aspect-[1280/470] max-[801px]:h-[clamp(230px,55vw,350px)]! max-[801px]:w-auto! max-[801px]:max-w-none'
      preserveAspectRatio='xMaxYMax slice'
      viewBox='0 0 1280 470'
    >
      <defs>
        <linearGradient id='sun' x2='0' y2='1'>
          <stop stopColor='#ffcf80' />
          <stop offset='.46' stopColor='#ff6540' />
          <stop offset='1' stopColor='#eb2555' />
        </linearGradient>
        <linearGradient id='rock'>
          <stop stopColor='currentColor' stopOpacity='.18' />
          <stop offset='.48' stopColor='currentColor' stopOpacity='.55' />
          <stop offset='.76' stopColor='#ff815b' />
          <stop offset='1' stopColor='currentColor' stopOpacity='.64' />
        </linearGradient>
      </defs>
      <circle cx='972' cy='216' fill='url(#sun)' r='142' />
      <g fill='var(--bg)' stroke='url(#rock)' strokeWidth='1'>
        {Array.from({ length: 77 }, (_, i) => (
          <path key={i} d={contour(i)} />
        ))}
      </g>
    </svg>
  );
}
