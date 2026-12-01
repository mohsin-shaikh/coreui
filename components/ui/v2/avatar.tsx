'use client';

import { Avatar, AvatarFallback, AvatarImage } from '@ui-sdk/react/avatar';

import { cn } from '@/utils/cn';

const sizes = {
  '80': 'size-20 text-title-h5',
  '72': 'size-18 text-title-h5',
  '64': 'size-16 text-title-h5',
  '56': 'size-14 text-label-lg',
  '48': 'size-12 text-label-lg',
  '40': 'size-10 text-label-md',
  '32': 'size-8 text-label-sm',
  '24': 'size-6 text-label-xs',
  '20': 'size-5 text-label-xs',
};

const colors = {
  gray: 'bg-bg-soft-200 text-text-strong-950',
  yellow: 'bg-yellow-200 text-yellow-950',
  blue: 'bg-blue-200 text-blue-950',
  sky: 'bg-sky-200 text-sky-950',
  purple: 'bg-purple-200 text-purple-950',
  red: 'bg-red-200 text-red-950',
};

type AvatarSize = keyof typeof sizes;
type AvatarColor = keyof typeof colors;

function Root({
  className,
  size = '80',
  color = 'gray',
  ...props
}: Omit<React.ComponentProps<typeof Avatar>, 'color'> & {
  size?: AvatarSize;
  color?: AvatarColor;
}) {
  return (
    <Avatar
      className={(state) =>
        cn(
          'relative inline-flex shrink-0 items-center justify-center rounded-full text-center select-none',
          sizes[size],
          colors[color],
          typeof className === 'function' ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

function Image({
  className,
  ...props
}: React.ComponentProps<typeof AvatarImage>) {
  return (
    <AvatarImage
      className={(state) =>
        cn(
          'size-full rounded-full object-cover',
          typeof className === 'function' ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

function Fallback({
  className,
  ...props
}: React.ComponentProps<typeof AvatarFallback>) {
  return (
    <AvatarFallback
      className={(state) =>
        cn(
          'flex size-full items-center justify-center rounded-full uppercase',
          typeof className === 'function' ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

export { Root, Image, Fallback, type AvatarSize, type AvatarColor };
