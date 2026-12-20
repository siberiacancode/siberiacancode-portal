interface IconProps {
  className?: string;
  name: string;
}

export function Icon({ name, className }: IconProps) {
  return (
    <svg aria-hidden='true' className={className}>
      <use href={`#icon-${name}`} />
    </svg>
  );
}

export function Logo({ name }: IconProps) {
  return <Icon className='logo' name={name} />;
}
