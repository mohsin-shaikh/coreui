'use client';

import { ImageCropper, ImageCropperViewport, ImageCropperImage, ImageCropperSelection, ImageCropperGrid, ImageCropperHandle, ImageCropperZoom, ImageCropperRotate, ImageCropperFlip } from '@ui-sdk/react/image-cropper';
import { RiClockwiseLine, RiFlipHorizontalLine, RiFlipVerticalLine } from '@remixicon/react';
import { cn } from '@coreui/utils/cn';

function Root({ className, ...props }: React.ComponentProps<typeof ImageCropper>) {
  return <ImageCropper className={(state) => cn('flex w-full min-w-0 flex-col gap-4 text-text-strong-950', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function Viewport({ className, ...props }: React.ComponentProps<typeof ImageCropperViewport>) {
  return <ImageCropperViewport className={(state) => cn('isolate aspect-[var(--image-cropper-aspect-ratio,3/2)] max-h-96 w-full rounded-16 bg-bg-soft-200 ring-1 ring-inset ring-stroke-soft-200 data-[mode=frame]:aspect-square data-[mode=frame]:p-6 data-disabled:opacity-50', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function Image({ className, ...props }: React.ComponentProps<typeof ImageCropperImage>) {
  return <ImageCropperImage className={(state) => cn('block size-full max-w-none select-none object-contain', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function Selection({ className, ...props }: React.ComponentProps<typeof ImageCropperSelection>) {
  return <ImageCropperSelection className={(state) => cn('outline outline-1 outline-static-white shadow-[0_0_0_100vmax_rgb(0_0_0/0.5)] data-[shape=circle]:rounded-full focus-visible:outline-3 focus-visible:outline-offset-2', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function Grid({ className, children, ...props }: React.ComponentProps<typeof ImageCropperGrid>) {
  return <ImageCropperGrid className={(state) => cn('pointer-events-none overflow-hidden rounded-[inherit] opacity-0 transition-opacity data-dragging:opacity-100 motion-reduce:transition-none', typeof className === 'function' ? className(state) : className)} {...props}>
    {children ?? <><span className="absolute inset-y-0 start-1/3 border-s border-static-white/60" /><span className="absolute inset-y-0 start-2/3 border-s border-static-white/60" /><span className="absolute inset-x-0 top-1/3 border-t border-static-white/60" /><span className="absolute inset-x-0 top-2/3 border-t border-static-white/60" /></>}
  </ImageCropperGrid>;
}

function Handle({ className, ...props }: React.ComponentProps<typeof ImageCropperHandle>) {
  return <ImageCropperHandle className={(state) => cn('size-2.5 rounded-sm bg-static-white [translate:-50%_-50%] ring-1 ring-static-black/40 outline-none after:absolute after:-inset-3 after:content-[\'\'] focus-visible:ring-2 focus-visible:ring-primary-base focus-visible:ring-offset-2', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function Zoom({ className, ...props }: React.ComponentProps<typeof ImageCropperZoom>) {
  return <ImageCropperZoom className={(state) => cn('h-8 w-full min-w-0 cursor-pointer accent-primary-base outline-none focus-visible:rounded focus-visible:ring-2 focus-visible:ring-primary-base disabled:cursor-not-allowed disabled:opacity-50', typeof className === 'function' ? className(state) : className)} {...props} />;
}

const actionClass = 'inline-flex h-9 items-center justify-center gap-2 rounded-10 bg-bg-white-0 px-3 text-label-sm text-text-strong-950 ring-1 ring-inset ring-stroke-soft-200 outline-none hover:bg-bg-weak-50 focus-visible:ring-2 focus-visible:ring-primary-base disabled:pointer-events-none disabled:text-text-disabled-300';

function Rotate({ className, children, ...props }: React.ComponentProps<typeof ImageCropperRotate>) {
  return <ImageCropperRotate aria-label="Rotate image clockwise" className={(state) => cn(actionClass, typeof className === 'function' ? className(state) : className)} {...props}>{children ?? <><RiClockwiseLine aria-hidden="true" className="size-4" />Rotate</>}</ImageCropperRotate>;
}

function Flip({ className, children, direction = 'horizontal', ...props }: React.ComponentProps<typeof ImageCropperFlip>) {
  return <ImageCropperFlip direction={direction} aria-label={direction === 'vertical' ? 'Flip image vertically' : 'Flip image horizontally'} className={(state) => cn(actionClass, typeof className === 'function' ? className(state) : className)} {...props}>{children ?? <>{direction === 'vertical' ? <RiFlipVerticalLine aria-hidden="true" className="size-4" /> : <RiFlipHorizontalLine aria-hidden="true" className="size-4" />}{direction === 'vertical' ? 'Flip vertical' : 'Flip horizontal'}</>}</ImageCropperFlip>;
}

export { Root, Viewport, Image, Selection, Grid, Handle, Zoom, Rotate, Flip };
export { createImageCropperController } from '@ui-sdk/react/image-cropper';
export { cropImage } from '@ui-sdk/react/image';
export type { ImageCrop, ImageCropperController, ImageCropperMode, ImageCropperShape, ImageCropperHandlePosition, ImageCropperCropChangeDetails, ImageCropperCropCommitDetails } from '@ui-sdk/react/image-cropper';
export type { CropImageOptions } from '@ui-sdk/react/image';
