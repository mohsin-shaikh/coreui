'use client';

import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
  SliderValue,
} from '@ui-sdk/react/slider';

import { cn } from '@coreui/utils/cn';

type RootProps = React.ComponentProps<typeof Slider>;

function Root({ className, children, ...props }: RootProps) {
  return (
    <Slider
      className={(state) => cn(
        'relative flex w-full touch-none select-none items-center',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    >
      {(state) => (
        <SliderControl className="relative flex h-4 w-full items-center">
          <SliderTrack className="relative h-1.5 w-full rounded-full bg-bg-soft-200">
            <SliderIndicator className="h-full rounded-full bg-primary-base data-disabled:bg-bg-soft-200" />
            {typeof children === 'function' ? children(state) : children}
          </SliderTrack>
        </SliderControl>
      )}
    </Slider>
  );
}

function Thumb({
  className,
  ...props
}: React.ComponentProps<typeof SliderThumb>) {
  return (
    <SliderThumb
      className={(state) => cn(
        'box-content block size-1.5 shrink-0 cursor-pointer rounded-full border-[5px] border-static-white bg-primary-base shadow-toggle-switch outline-none',
        'has-focus-visible:ring-2 has-focus-visible:ring-primary-base',
        'data-disabled:cursor-not-allowed data-disabled:bg-bg-soft-200',
        typeof className === 'function' ? className(state) : className,
      )}
      {...props}
    />
  );
}

/** Shows the formatted value, or a range joined with an en dash. Put it inside `Root`. */
function Value({ className, ...props }: React.ComponentProps<typeof SliderValue>) {
  return (
    <SliderValue
      className={(state) => cn('pointer-events-none absolute -top-7 end-0 text-label-xs text-text-sub-600 tabular-nums', typeof className === 'function' ? className(state) : className)}
      {...props}
    />
  );
}

export { Root, Thumb, Value };
export { createSliderController } from '@ui-sdk/react/slider';
