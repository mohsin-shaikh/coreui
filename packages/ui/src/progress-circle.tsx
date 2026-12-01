'use client';

import { Progress, ProgressLabel, ProgressValue } from '@ui-sdk/react/progress';

import { cn } from '@coreui/utils/cn';
import { tv, type VariantProps } from '@coreui/utils/v2/tv';

const progressCircleVariants = tv({
  base: 'group/progress-circle relative inline-grid shrink-0 place-items-center rounded-full text-text-strong-950',
  variants: {
    size: {
      '80': 'size-20 text-label-sm',
      '72': 'size-18 text-label-sm',
      '64': 'size-16 text-label-sm',
      '56': 'size-14 text-label-xs',
      '48': 'size-12 text-label-xs',
      '44': 'size-11 text-label-xs',
    },
    // The ring reads --progress-circle-fill.
    color: {
      primary: '[--progress-circle-fill:var(--color-primary-base)]',
      blue: '[--progress-circle-fill:var(--color-information-base)]',
      red: '[--progress-circle-fill:var(--color-error-base)]',
      orange: '[--progress-circle-fill:var(--color-warning-base)]',
      green: '[--progress-circle-fill:var(--color-success-base)]',
    },
  },
  defaultVariants: {
    size: '80',
    color: 'primary',
  },
});

type ProgressCircleVariantProps = VariantProps<typeof progressCircleVariants>;
type ProgressCircleSize = NonNullable<ProgressCircleVariantProps['size']>;
type ProgressCircleColor = NonNullable<ProgressCircleVariantProps['color']>;

/** The SVG ring for each size. */
const geometry: Record<ProgressCircleSize, { diameter: number; strokeWidth: number }> = {
  '80': { diameter: 80, strokeWidth: 6.4 },
  '72': { diameter: 72, strokeWidth: 5.75 },
  '64': { diameter: 64, strokeWidth: 5.1 },
  '56': { diameter: 56, strokeWidth: 4.5 },
  '48': { diameter: 48, strokeWidth: 6.7 },
  '44': { diameter: 44, strokeWidth: 5.5 },
};

function Root({
  className,
  size = '80',
  color,
  children = <Value />,
  ...props
}: Omit<React.ComponentProps<typeof Progress>, 'color'> & ProgressCircleVariantProps) {
  const { diameter, strokeWidth } = geometry[size];
  const radius = (diameter - strokeWidth) / 2;

  return (
    <Progress
      className={(state) =>
        cn(
          progressCircleVariants({ size, color }),
          typeof className === 'function' ? className(state) : className,
        )
      }
      {...props}
    >
      {(state) => (
        <>
          <svg
            viewBox={`0 0 ${diameter} ${diameter}`}
            aria-hidden="true"
            focusable="false"
            className="pointer-events-none absolute inset-0 size-full -rotate-90 motion-safe:group-data-indeterminate/progress-circle:animate-spin"
          >
            <circle
              cx={diameter / 2}
              cy={diameter / 2}
              r={radius}
              strokeWidth={strokeWidth}
              fill="none"
              className="stroke-bg-soft-200"
            />
            {state.percent !== 0 && (
              <circle
                cx={diameter / 2}
                cy={diameter / 2}
                r={radius}
                strokeWidth={strokeWidth}
                fill="none"
                pathLength={100}
                strokeDasharray={100}
                strokeDashoffset={100 - (state.percent ?? 25)}
                strokeLinecap="round"
                className="stroke-(--progress-circle-fill) transition-[stroke-dashoffset] duration-300 ease-out motion-reduce:transition-none"
              />
            )}
          </svg>
          {typeof children === 'function' ? children(state) : children}
        </>
      )}
    </Progress>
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
          'relative text-center tabular-nums',
          typeof className === 'function' ? className(state) : className,
        )
      }
      {...props}
    />
  );
}

const Label = ProgressLabel;

export { Root, Value, Label, progressCircleVariants, type ProgressCircleVariantProps, type ProgressCircleSize, type ProgressCircleColor };
