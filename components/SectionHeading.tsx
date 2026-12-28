import Link from 'next/link';

import { Icon } from './Icon';
import { Typography } from './Typography';

interface SectionHeadingProps {
  action?: { href: string; label: string };
  title: string;
}

export function SectionHeading({ title, action }: SectionHeadingProps) {
  return (
    <div className='heading'>
      <Typography as='h2' variant='section'>
        {title}
      </Typography>
      {action && (
        <Link className='more' href={action.href}>
          {action.label}
          <Icon name='arrow' />
        </Link>
      )}
    </div>
  );
}
