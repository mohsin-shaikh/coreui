'use client';

import { Progress, ProgressLabel, ProgressValue } from '@ui-sdk/react/progress';

import { cn } from '@/utils/cn';

const sizes = {
  '80': { diameter: 80, strokeWidth: 6.4, className: 'size-20 text-label-sm' },
  '72': { diameter: 72, strokeWidth: 5.75, className: 'size-18 text-label-sm' },
  '64': { diameter: 64, strokeWidth: 5.1, className: 'size-16 text-label-sm' },
  '56': { diameter: 56, strokeWidth: 4.5, className: 'size-14 text-label-xs' },
  '48': { diameter: 48, strokeWidth: 6.7, className: 'size-12 text-label-xs' },
  '44': { diameter: 44, strokeWidth: 5.5, className: 'size-11 text-label-xs' },
};

const colors = {
  primary: '[--progress-circle-fill:var(--color-primary-base)]',
  blue: '[--progress-circle-fill:var(--color-information-base)]',
  red: '[--progress-circle-fill:var(--color-error-base)]',
  orange: '[--progress-circle-fill:var(--color-warning-base)]',
  green: '[--progress-circle-fill:var(--color-success-base)]',
};

type ProgressCircleSize = keyof typeof sizes;
type ProgressCircleColor = keyof typeof colors;

function Root({
  className,
  size = '80',
  color = 'primary',
  children = <Value />,
  ...props
}: Omit<React.ComponentProps<typeof Progress>, 'color'> & {
  size?: ProgressCircleSize;
  color?: ProgressCircleColor;
}) {
  const { diameter, strokeWidth, className: sizeClassName } = sizes[size];
  const radius = (diameter - strokeWidth) / 2;

  return (
    <Progress
      className={(state) =>
        cn(
          'group/progress-circle relative inline-grid shrink-0 place-items-center rounded-full text-text-strong-950',
          sizeClassName,
          colors[color],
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

export { Root, Value, Label, type ProgressCircleSize, type ProgressCircleColor };
