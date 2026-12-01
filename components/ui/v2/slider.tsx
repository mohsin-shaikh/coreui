'use client';

import {
  Slider,
  SliderControl,
  SliderIndicator,
  SliderThumb,
  SliderTrack,
} from '@ui-sdk/react/slider';

import { cn } from '@/utils/cn';

type RootProps = Omit<React.ComponentProps<typeof Slider>, 'children'> & {
  className?: string;
  children?: React.ReactNode;
};

function Root({ className, children, ...props }: RootProps) {
  return (
    <Slider
      className={cn(
        'relative flex w-full touch-none select-none items-center',
        className,
      )}
      {...props}
    >
      <SliderControl className="relative flex h-4 w-full items-center">
        <SliderTrack className="relative h-1.5 w-full rounded-full bg-bg-soft-200">
          <SliderIndicator className="h-full rounded-full bg-primary-base data-disabled:bg-bg-soft-200" />
          {children}
        </SliderTrack>
      </SliderControl>
    </Slider>
  );
}

function Thumb({
  className,
  ...props
}: React.ComponentProps<typeof SliderThumb>) {
  return (
    <SliderThumb
      className={cn(
        'box-content block size-1.5 shrink-0 cursor-pointer rounded-full border-[5px] border-static-white bg-primary-base shadow-toggle-switch outline-none',
        'top-1/2 -translate-x-1/2 -translate-y-1/2',
        'has-focus-visible:ring-2 has-focus-visible:ring-primary-base',
        'data-disabled:cursor-not-allowed data-disabled:bg-bg-soft-200',
        className,
      )}
      {...props}
    />
  );
}

export { Root, Thumb };
