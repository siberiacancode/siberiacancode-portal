import type { PACKAGES } from '@/lib/catalog';

export function CardArtwork({ name }: { name: (typeof PACKAGES)[number]['id'] }) {
  return (
    <img
      alt=''
      className='wire'
      data-artwork={name}
      height='600'
      loading='lazy'
      src={`/artwork/${name}.webp`}
      width='600'
    />
  );
}
