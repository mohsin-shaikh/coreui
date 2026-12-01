'use client';

import {
  Progress,
  ProgressIndicator,
  ProgressLabel,
  ProgressTrack,
  ProgressValue,
} from '@ui-sdk/react/progress';

import { cn } from '@/utils/cn';

const colors = {
  blue: '[--progress-fill:var(--color-information-base)]',
  red: '[--progress-fill:var(--color-error-base)]',
  orange: '[--progress-fill:var(--color-warning-base)]',
  green: '[--progress-fill:var(--color-success-base)]',
};

type ProgressBarColor = keyof typeof colors;

function Root({
  className,
  color = 'blue',
  ...props
}: Omit<React.ComponentProps<typeof Progress>, 'color'> & { color?: ProgressBarColor }) {
  return (
    <Progress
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
}: React.ComponentProps<typeof ProgressLabel>) {
  return (
    <ProgressLabel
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
}: React.ComponentProps<typeof ProgressValue>) {
  return (
    <ProgressValue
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
}: React.ComponentProps<typeof ProgressTrack>) {
  return (
    <ProgressTrack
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
}: React.ComponentProps<typeof ProgressIndicator>) {
  return (
    <ProgressIndicator
      className={(state) =>
        cn(
          'h-full rounded-full bg-(--progress-fill) transition-[width] duration-300 ease-out',
          'data-indeterminate:w-full data-indeterminate:animate-pulse motion-reduce:animate-none motion-reduce:transition-none',
          typeof className === 'function' ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

export { Root, Label, Value, Track, Indicator, type ProgressBarColor };
