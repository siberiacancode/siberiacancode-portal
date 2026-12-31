import type { ComponentPropsWithoutRef } from 'react';

import Link from 'next/link';

const radii = {
  none: 'rounded-none',
  sm: 'rounded-[2px]',
  md: 'rounded-[7px]',
  lg: 'rounded-[11px]'
};

type ControlProps =
  | (ComponentPropsWithoutRef<'a'> & { href: string })
  | (ComponentPropsWithoutRef<'button'> & { href?: never });

function Control(props: ControlProps) {
  if (props.href === undefined) return <button type='button' {...props} />;
  if (props.href.startsWith('/') && !props.type) return <Link {...props} />;
  return <a {...props} />;
}

type ButtonProps = ControlProps & {
  radius?: keyof typeof radii;
  size?: 'lg' | 'md';
  variant?: 'outline' | 'primary';
};

export function Button({
  className = '',
  radius = 'none',
  size = 'lg',
  variant = 'primary',
  ...props
}: ButtonProps) {
  const sizing = size === 'md' ? 'min-h-10! gap-2! px-3.5! text-sm! [&_svg]:size-[15px]!' : '';
  return (
    <Control
      {...props}
      className={`btn ${variant === 'primary' ? 'primary' : ''} ${radii[radius]} ${sizing} ${className}`}
    />
  );
}

export function IconButton({ className = '', ...props }: ControlProps & { 'aria-label': string }) {
  return (
    <Control
      {...props}
      className={`inline-flex shrink-0 items-center justify-center hover:bg-hover! ${className}`}
    />
  );
}
