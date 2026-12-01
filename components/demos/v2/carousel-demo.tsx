'use client';

import { useState } from 'react';
import * as Carousel from '@/components/ui/v2/carousel';

const slides = [
  { id: 'type', page: 1, title: 'Typography', mark: 'Aa', description: 'Build a clear hierarchy with the CoreUI type scale.', color: 'bg-information-lighter' },
  { id: 'color', page: 2, title: 'Color', mark: '◐', description: 'Give every state a consistent color and purpose.', color: 'bg-success-lighter' },
  { id: 'layout', page: 3, title: 'Layout', mark: '▦', description: 'Create a steady rhythm with spacing and alignment.', color: 'bg-warning-lighter' },
  { id: 'interaction', page: 4, title: 'Interaction', mark: '↗', description: 'Make the next action easy to find and use.', color: 'bg-error-lighter' },
];

export default function CarouselDemo() {
  const [page, setPage] = useState(1);
  const [playing, setPlaying] = useState(false);
  return <Carousel.Root aria-label="Design foundations" className="max-w-lg" page={page} onPageChange={setPage} playing={playing} onPlayingChange={setPlaying} interval={5000}>
    <div className="flex items-center justify-between gap-3"><p className="text-label-sm text-text-strong-950">Design foundations</p><Carousel.PlayToggle /></div>
    <Carousel.Viewport>
      <Carousel.Content>{slides.map((slide) => <Carousel.Item key={slide.id} aria-label={slide.title}>
        <article className={'flex min-h-60 flex-col justify-between gap-6 rounded-16 p-8 text-text-strong-950 ' + slide.color}>
          <span aria-hidden="true" className="text-5xl font-semibold">{slide.mark}</span>
          <div><h3 className="text-label-lg">{slide.title}</h3><p className="mt-2 max-w-sm text-paragraph-sm text-text-sub-600">{slide.description}</p></div>
        </article>
      </Carousel.Item>)}</Carousel.Content>
    </Carousel.Viewport>
    <div className="flex items-center justify-between gap-3"><Carousel.Previous aria-label="Previous foundation" /><Carousel.IndicatorGroup aria-label="Choose a foundation">{slides.map((slide) => <Carousel.Indicator key={slide.id} page={slide.page} aria-label={slide.title} />)}</Carousel.IndicatorGroup><Carousel.Next aria-label="Next foundation" /></div>
    <p role="status" aria-live={playing ? 'off' : 'polite'} aria-label="Current foundation" className="text-center text-paragraph-xs text-text-sub-600">Slide {page} of {slides.length}</p>
  </Carousel.Root>;
}

export const code = `'use client';

import { useState } from 'react';
import * as Carousel from '@/components/ui/v2/carousel';

const slides = [
  { id: 'type', page: 1, title: 'Typography', mark: 'Aa', description: 'Build a clear hierarchy with the CoreUI type scale.', color: 'bg-information-lighter' },
  { id: 'color', page: 2, title: 'Color', mark: '◐', description: 'Give every state a consistent color and purpose.', color: 'bg-success-lighter' },
  { id: 'layout', page: 3, title: 'Layout', mark: '▦', description: 'Create a steady rhythm with spacing and alignment.', color: 'bg-warning-lighter' },
  { id: 'interaction', page: 4, title: 'Interaction', mark: '↗', description: 'Make the next action easy to find and use.', color: 'bg-error-lighter' },
];

export function CarouselDemo() {
  const [page, setPage] = useState(1);
  const [playing, setPlaying] = useState(false);
  return <Carousel.Root aria-label="Design foundations" className="max-w-lg" page={page} onPageChange={setPage} playing={playing} onPlayingChange={setPlaying} interval={5000}>
    <div className="flex items-center justify-between gap-3"><p className="text-label-sm text-text-strong-950">Design foundations</p><Carousel.PlayToggle /></div>
    <Carousel.Viewport>
      <Carousel.Content>{slides.map((slide) => <Carousel.Item key={slide.id} aria-label={slide.title}>
        <article className={'flex min-h-60 flex-col justify-between gap-6 rounded-16 p-8 text-text-strong-950 ' + slide.color}>
          <span aria-hidden="true" className="text-5xl font-semibold">{slide.mark}</span>
          <div><h3 className="text-label-lg">{slide.title}</h3><p className="mt-2 max-w-sm text-paragraph-sm text-text-sub-600">{slide.description}</p></div>
        </article>
      </Carousel.Item>)}</Carousel.Content>
    </Carousel.Viewport>
    <div className="flex items-center justify-between gap-3"><Carousel.Previous aria-label="Previous foundation" /><Carousel.IndicatorGroup aria-label="Choose a foundation">{slides.map((slide) => <Carousel.Indicator key={slide.id} page={slide.page} aria-label={slide.title} />)}</Carousel.IndicatorGroup><Carousel.Next aria-label="Next foundation" /></div>
    <p role="status" aria-live={playing ? 'off' : 'polite'} aria-label="Current foundation" className="text-center text-paragraph-xs text-text-sub-600">Slide {page} of {slides.length}</p>
  </Carousel.Root>;
}`;
