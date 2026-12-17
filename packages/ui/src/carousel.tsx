'use client';

import { Carousel, CarouselContent, CarouselIndicator, CarouselIndicatorGroup, CarouselItem, CarouselNext, CarouselPlayToggle, CarouselPrevious, CarouselViewport } from '@ui-sdk/react/carousel';
import { RiArrowLeftSLine, RiArrowRightSLine, RiPauseLine, RiPlayLine } from '@remixicon/react';
import { cn } from '@coreui/utils/cn';

function Root({ className, ...props }: React.ComponentProps<typeof Carousel>) {
  return <Carousel className={(state) => cn('group/carousel relative flex min-w-0 w-full flex-col gap-4', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function Viewport({ className, ...props }: React.ComponentProps<typeof CarouselViewport>) {
  return <CarouselViewport className={(state) => cn('relative w-full min-w-0 rounded-16 outline-none [scrollbar-width:none] [&::-webkit-scrollbar]:hidden focus-visible:ring-2 focus-visible:ring-primary-base focus-visible:ring-offset-2 focus-visible:ring-offset-bg-white-0', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function Content({ className, ...props }: React.ComponentProps<typeof CarouselContent>) {
  return <CarouselContent className={(state) => cn('flex min-w-0 data-[orientation=vertical]:flex-col', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function Item({ className, ...props }: React.ComponentProps<typeof CarouselItem>) {
  return <CarouselItem className={(state) => cn('min-w-0 basis-full', typeof className === 'function' ? className(state) : className)} {...props} />;
}

const stepClasses = 'inline-flex size-9 shrink-0 items-center justify-center rounded-10 bg-bg-white-0 text-text-sub-600 ring-1 ring-inset ring-stroke-soft-200 outline-none hover:bg-bg-weak-50 focus-visible:ring-2 focus-visible:ring-primary-base data-disabled:cursor-not-allowed data-disabled:text-text-disabled-300 data-disabled:hover:bg-transparent';

function Previous({ className, children, 'aria-label': label, ...props }: React.ComponentProps<typeof CarouselPrevious>) {
  return <CarouselPrevious aria-label={label ?? (children == null ? 'Previous slide' : undefined)} className={(state) => cn(stepClasses, typeof className === 'function' ? className(state) : className)} {...props}>{children ?? <RiArrowLeftSLine aria-hidden="true" className="size-5 rtl:rotate-180 group-data-[orientation=vertical]/carousel:rotate-90" />}</CarouselPrevious>;
}

function Next({ className, children, 'aria-label': label, ...props }: React.ComponentProps<typeof CarouselNext>) {
  return <CarouselNext aria-label={label ?? (children == null ? 'Next slide' : undefined)} className={(state) => cn(stepClasses, typeof className === 'function' ? className(state) : className)} {...props}>{children ?? <RiArrowRightSLine aria-hidden="true" className="size-5 rtl:rotate-180 group-data-[orientation=vertical]/carousel:rotate-90" />}</CarouselNext>;
}

function IndicatorGroup({ className, 'aria-label': label = 'Choose a page', ...props }: React.ComponentProps<typeof CarouselIndicatorGroup>) {
  return <CarouselIndicatorGroup aria-label={label} className={(state) => cn('flex flex-wrap items-center justify-center gap-1', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function Indicator({ className, children, ...props }: React.ComponentProps<typeof CarouselIndicator>) {
  return <CarouselIndicator className={(state) => cn('relative inline-flex size-7 shrink-0 items-center justify-center rounded-full outline-none before:size-2 before:rounded-full before:bg-bg-soft-200 hover:before:bg-text-sub-600 data-selected:before:bg-primary-base focus-visible:ring-2 focus-visible:ring-primary-base', typeof className === 'function' ? className(state) : className)} {...props}>{children ?? ((state) => <span className="sr-only">{state.page > 0 ? `Page ${state.page}` : 'Page'}</span>)}</CarouselIndicator>;
}

function PlayToggle({ className, children, ...props }: React.ComponentProps<typeof CarouselPlayToggle>) {
  return <CarouselPlayToggle className={(state) => cn('inline-flex min-h-9 items-center justify-center gap-2 rounded-10 px-3 text-label-xs text-text-sub-600 ring-1 ring-inset ring-stroke-soft-200 outline-none hover:bg-bg-weak-50 focus-visible:ring-2 focus-visible:ring-primary-base', typeof className === 'function' ? className(state) : className)} {...props}>{children ?? ((state) => <>{state.playing ? <RiPauseLine aria-hidden="true" className="size-4" /> : <RiPlayLine aria-hidden="true" className="size-4" />}{state.playing ? 'Stop rotation' : 'Start rotation'}</>)}</CarouselPlayToggle>;
}

export { Root, Viewport, Content, Item, Previous, Next, IndicatorGroup, Indicator, PlayToggle };
export { createCarouselController } from '@ui-sdk/react/carousel';
export type { CarouselController, CarouselOrientation, CarouselAlign, CarouselSlidesPerPage } from '@ui-sdk/react/carousel';
