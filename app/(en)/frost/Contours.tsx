const palette = [
  'light-dark(#c3ddff, #183167)',
  'light-dark(#7089f4, #336bf6)',
  'light-dark(#267dec, #51d5ff)',
  'light-dark(#04afdb, #93dfff)',
  'light-dark(#3175b7, #89acda)',
  'light-dark(#7b92bc, #657992)',
  'light-dark(#d8e3f2, #3d4862)'
];

function stroke(t: number) {
  const position = t * (palette.length - 1);
  const index = Math.floor(position);
  if (position === index) return palette[index];
  const percent = Math.round((position - index) * 100);
  return `color-mix(in srgb, ${palette[index]}, ${palette[index + 1]} ${percent}%)`;
}

function rings(side: string, count: number) {
  return Array.from({ length: count }, (_, index) => {
    const t = index / (count - 1);
    const x = 30 + 90 * t;
    const y = side === 'left' ? 168 + 204 * t : 364 - 193 * t;
    const angle = side === 'left' ? -1.23 + 0.72 * t : 0.42 + 0.76 * t;
    return (
      <ellipse
        key={index}
        rx='234'
        ry='119'
        stroke={stroke(t)}
        transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${((angle * 180) / Math.PI).toFixed(2)})`}
      />
    );
  });
}

export function Contours() {
  return (
    <>
      {['left', 'right'].map((side) => (
        <svg
          key={side}
          className={`pointer-events-none absolute top-0 -z-10 h-full! w-[min(29.74%,50%_-_216px)]! stroke-[1.3]! max-[761px]:h-[227px]! max-[761px]:w-40! max-[761px]:stroke-[2.38]! [&_ellipse]:opacity-64 ${
            side === 'left'
              ? 'left-0 max-[761px]:-top-0.5 max-[761px]:left-[clamp(-90px,50%_-_255px,-20px)]'
              : 'right-0 -scale-x-100 max-[761px]:top-auto max-[761px]:right-[clamp(-100px,50%_-_255px,-20px)] max-[761px]:bottom-[25px] [&_g]:[animation-direction:alternate-reverse] [&_g]:[animation-duration:12s]'
          }`}
          aria-hidden='true'
          preserveAspectRatio='none'
          viewBox='0 0 380 540'
        >
          <g className='motion-safe:animate-frost-glow max-[761px]:hidden'>{rings(side, 18)}</g>
          <g className='hidden motion-safe:animate-frost-glow max-[761px]:block'>
            {rings(side, 12)}
          </g>
        </svg>
      ))}
    </>
  );
}
