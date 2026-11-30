'use client';

import {
  Meter,
  MeterIndicator,
  MeterLabel,
  MeterTrack,
  MeterValue,
} from '@ui-sdk/react/meter';

import { cn } from '@/utils/cn';

const colors = {
  blue: '[--meter-fill:var(--color-information-base)]',
  red: '[--meter-fill:var(--color-error-base)]',
  orange: '[--meter-fill:var(--color-warning-base)]',
  green: '[--meter-fill:var(--color-success-base)]',
};

type MeterColor = keyof typeof colors;

function Root({
  className,
  color = 'blue',
  ...props
}: Omit<React.ComponentProps<typeof Meter>, 'color'> & { color?: MeterColor }) {
  return (
    <Meter
      className={(state) =>
        cn(
          'flex w-full flex-col gap-2',
          colors[color],
          typeof className === 'function' ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

function Label({
  className,
  ...props
}: React.ComponentProps<typeof MeterLabel>) {
  return (
    <MeterLabel
      className={(state) =>
        cn(
          'text-label-sm text-text-strong-950',
          typeof className === 'function' ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

function Value({
  className,
  ...props
}: React.ComponentProps<typeof MeterValue>) {
  return (
    <MeterValue
      className={(state) =>
        cn(
          'text-label-sm text-text-sub-600 tabular-nums',
          typeof className === 'function' ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

function Track({
  className,
  ...props
}: React.ComponentProps<typeof MeterTrack>) {
  return (
    <MeterTrack
      className={(state) =>
        cn(
          'h-1.5 w-full overflow-hidden rounded-full bg-bg-soft-200',
          typeof className === 'function' ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

function Indicator({
  className,
  ...props
}: React.ComponentProps<typeof MeterIndicator>) {
  return (
    <MeterIndicator
      className={(state) =>
        cn(
          'h-full rounded-full bg-(--meter-fill) transition-[width] duration-300 ease-out',
          'motion-reduce:transition-none',
          typeof className === 'function' ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

export { Root, Label, Value, Track, Indicator, type MeterColor };
