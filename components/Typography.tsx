import type { HTMLAttributes } from 'react';

interface TypographyProps extends HTMLAttributes<HTMLElement> {
  as: 'div' | 'h1' | 'h2' | 'h3' | 'p';
  variant:
    | 'body'
    | 'callout'
    | 'caption'
    | 'card'
    | 'community'
    | 'display'
    | 'featured'
    | 'lead'
    | 'post'
    | 'section'
    | 'summary'
    | 'video';
}

export function Typography({ as: Tag, variant, ...props }: TypographyProps) {
  return <Tag data-typography={variant} {...props} />;
}
