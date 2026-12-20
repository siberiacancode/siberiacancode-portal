interface IconProps {
  className?: string;
  name: string;
}

export function Icon({ name, className }: IconProps) {
  return (
    <svg aria-hidden='true' className={className}>
      <use href={`/symbols.svg#${name}`} />
    </svg>
  );
}

export function Logo({ name }: IconProps) {
  return name === 'pets' ? (
    <img alt='' className='logo' height='128' src='/branding/siberia-pets.png' width='128' />
  ) : (
    <Icon className='logo' name={name} />
  );
}
