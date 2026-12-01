'use client';

import {
  Meter,
  MeterIndicator,
  MeterLabel,
  MeterTrack,
  MeterValue,
} from '@ui-sdk/react/meter';

import { cn } from '@coreui/utils/cn';
import { tv, type VariantProps } from '@coreui/utils/v2/tv';

const meterVariants = tv({
  base: 'flex w-full flex-col gap-2',
  variants: {
    // The indicator reads --meter-fill.
    color: {
      blue: '[--meter-fill:var(--color-information-base)]',
      red: '[--meter-fill:var(--color-error-base)]',
      orange: '[--meter-fill:var(--color-warning-base)]',
      green: '[--meter-fill:var(--color-success-base)]',
    },
  },
  defaultVariants: {
    color: 'blue',
  },
});

type MeterVariantProps = VariantProps<typeof meterVariants>;
type MeterColor = NonNullable<MeterVariantProps['color']>;

function Root({
  className,
  color,
  ...props
}: Omit<React.ComponentProps<typeof Meter>, 'color'> & MeterVariantProps) {
  return (
    <Meter
      className={(state) =>
        cn(
          meterVariants({ color }),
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

export { Root, Label, Value, Track, Indicator, meterVariants, type MeterVariantProps, type MeterColor };
