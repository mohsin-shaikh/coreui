'use client';

import { ColorPicker, ColorPickerArea, ColorPickerAreaCanvas, ColorPickerAreaThumb, ColorPickerEyeDropper, ColorPickerInput, ColorPickerSlider, ColorPickerSliderThumb, ColorPickerSwatch, ColorPickerSwatches, ColorPickerSwatchItem, ColorPickerChannelInput } from '@ui-sdk/react/color-picker';
import { RiDropperLine } from '@remixicon/react';

import { cn } from '@coreui/utils/cn';

function Root({ className, children, space = 'hsv', ...props }: React.ComponentProps<typeof ColorPicker>) {
  return <ColorPicker space={space} className={(state) => cn('flex w-full min-w-0 flex-col gap-4', typeof className === 'function' ? className(state) : className)} {...props}>{children ?? <><Area>{space === 'oklch' || space === 'srgb' ? <><AreaCanvas /><AreaThumb /></> : undefined}</Area><Slider channel={space === 'srgb' ? 'blue' : 'hue'} /><Slider channel="alpha" /><div className="flex items-center gap-3"><Swatch /><Input aria-label="CSS color" /></div></>}</ColorPicker>;
}

function Area({ className, children, ...props }: React.ComponentProps<typeof ColorPickerArea>) {
  return <ColorPickerArea className={(state) => cn('relative isolate h-44 w-full touch-none rounded-lg [background:var(--color-area-background)] ring-1 ring-inset ring-stroke-soft-200 data-disabled:opacity-50', typeof className === 'function' ? className(state) : className)} {...props}>{children ?? <AreaThumb />}</ColorPickerArea>;
}

const thumbClasses = 'size-5 rounded-full border-2 border-static-white bg-(--color-picker-color) shadow-regular-xs ring-1 ring-black/50 outline-none [translate:-50%_-50%] focus-visible:ring-2 focus-visible:ring-primary-base focus-visible:ring-offset-2 focus-visible:ring-offset-bg-white-0 data-disabled:cursor-not-allowed';

function AreaThumb({ className, ...props }: React.ComponentProps<typeof ColorPickerAreaThumb>) {
  return <ColorPickerAreaThumb className={(state) => cn(thumbClasses, typeof className === 'function' ? className(state) : className)} {...props} />;
}

function AreaCanvas({ className, ...props }: React.ComponentProps<typeof ColorPickerAreaCanvas>) {
  return <ColorPickerAreaCanvas className={(state) => cn('pointer-events-none absolute inset-0 size-full rounded-[inherit]', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function Slider({ className, children, ...props }: React.ComponentProps<typeof ColorPickerSlider>) {
  return <ColorPickerSlider className={(state) => cn(
    'relative h-3 w-full touch-none rounded-full [background-image:var(--color-slider-background),repeating-conic-gradient(#d1d5db_0%_25%,#fff_0%_50%)] [background-size:100%_100%,8px_8px] ring-1 ring-inset ring-stroke-soft-200 data-disabled:opacity-50 data-[orientation=vertical]:h-40 data-[orientation=vertical]:w-3',
    typeof className === 'function' ? className(state) : className,
  )} {...props}>{children ?? <SliderThumb />}</ColorPickerSlider>;
}

function SliderThumb({ className, ...props }: React.ComponentProps<typeof ColorPickerSliderThumb>) {
  return <ColorPickerSliderThumb className={(state) => cn(thumbClasses, typeof className === 'function' ? className(state) : className)} {...props} />;
}

const inputClasses = 'h-10 w-full min-w-0 rounded-10 bg-bg-white-0 px-3 text-paragraph-sm text-text-strong-950 shadow-regular-xs ring-1 ring-inset ring-stroke-soft-200 outline-none focus-visible:ring-2 focus-visible:ring-primary-base data-disabled:bg-bg-weak-50 data-disabled:text-text-disabled-300';

function Input({ className, ...props }: React.ComponentProps<typeof ColorPickerInput>) {
  return <ColorPickerInput className={(state) => cn(inputClasses, typeof className === 'function' ? className(state) : className)} {...props} />;
}

const swatchClasses = 'relative isolate size-10 shrink-0 overflow-hidden rounded-lg bg-[repeating-conic-gradient(#d1d5db_0%_25%,#fff_0%_50%)] bg-size-[8px_8px] ring-1 ring-inset ring-stroke-soft-200 before:pointer-events-none before:absolute before:inset-0 before:-z-1 before:rounded-[inherit] before:bg-(--color-picker-color)';

function Swatch({ className, ...props }: React.ComponentProps<typeof ColorPickerSwatch>) {
  return <ColorPickerSwatch className={(state) => cn(swatchClasses, typeof className === 'function' ? className(state) : className)} {...props} />;
}

function EyeDropper({ className, children, ...props }: React.ComponentProps<typeof ColorPickerEyeDropper>) {
  return <ColorPickerEyeDropper className={(state) => cn('inline-flex size-10 shrink-0 items-center justify-center rounded-10 text-text-sub-600 ring-1 ring-inset ring-stroke-soft-200 outline-none hover:bg-bg-weak-50 focus-visible:ring-2 focus-visible:ring-primary-base data-disabled:cursor-not-allowed data-disabled:text-text-disabled-300', typeof className === 'function' ? className(state) : className)} {...props}>{children ?? <RiDropperLine aria-hidden="true" className="size-5" />}</ColorPickerEyeDropper>;
}

function Swatches({ className, ...props }: React.ComponentProps<typeof ColorPickerSwatches>) {
  return <ColorPickerSwatches className={(state) => cn('flex flex-wrap gap-3', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function SwatchItem({ className, ...props }: React.ComponentProps<typeof ColorPickerSwatchItem>) {
  return <ColorPickerSwatchItem className={(state) => cn(swatchClasses, 'size-8 cursor-pointer outline-none data-selected:ring-2 data-selected:ring-primary-base data-selected:ring-offset-2 data-selected:ring-offset-bg-white-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-base data-disabled:cursor-not-allowed data-disabled:opacity-50', typeof className === 'function' ? className(state) : className)} {...props} />;
}

/** Edits one `channel` as a number, like red from 0 to 255. Give it an `aria-label`. */
function ChannelInput({ className, ...props }: React.ComponentProps<typeof ColorPickerChannelInput>) {
  return (
    <ColorPickerChannelInput
      className={(state) => cn(inputClasses, typeof className === 'function' ? className(state) : className)}
      {...props}
    />
  );
}

export { Root, Area, AreaThumb, AreaCanvas, Slider, SliderThumb, Input, Swatch, EyeDropper, Swatches, SwatchItem, ChannelInput };
export { createColorPickerController } from '@ui-sdk/react/color-picker';
export type { Color, ColorChannel, ColorFormat, ColorGamut, ColorPickerSpace, ColorPickerController } from '@ui-sdk/react/color-picker';
