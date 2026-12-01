import { createRef, useState } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';

import CarouselDemo from '@/components/demos/v2/carousel-demo';
import * as Carousel from '@/components/ui/v2/carousel';

const agent = createAgent();
const status = () => screen.getByRole('status', { name: 'Current foundation' }).textContent;

// jsdom has no layout; give only carousel parts a fixed viewport and slide geometry.
beforeEach(() => {
  const original = HTMLElement.prototype.getBoundingClientRect;
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (this: HTMLElement) {
    if (!this.getAttribute('data-slot')?.startsWith('carousel')) return original.call(this);
    const viewport = this.closest('[data-slot="carousel"]')?.querySelector<HTMLElement>('[data-slot="carousel-viewport"]');
    const items = [...(this.closest('[data-slot="carousel"]')?.querySelectorAll('[data-slot="carousel-item"]') ?? [])];
    const vertical = viewport?.getAttribute('data-orientation') === 'vertical';
    const index = items.indexOf(this); const position = index < 0 ? 0 : index * (vertical ? 240 : 600) - (vertical ? viewport?.scrollTop ?? 0 : viewport?.scrollLeft ?? 0);
    return { x: vertical ? 0 : position, y: vertical ? position : 0, left: vertical ? 0 : position, top: vertical ? position : 0, right: (vertical ? 0 : position) + 600, bottom: (vertical ? position : 0) + 240, width: 600, height: 240, toJSON: () => ({}) } as DOMRect;
  });
  for (const [property, axis, multiple] of [['clientWidth', 600, false], ['offsetWidth', 600, false], ['clientHeight', 240, false], ['offsetHeight', 240, false], ['scrollWidth', 600, true], ['scrollHeight', 240, true]] as const) {
    vi.spyOn(HTMLElement.prototype, property, 'get').mockImplementation(function (this: HTMLElement) {
      if (!this.getAttribute('data-slot')?.startsWith('carousel')) return 0;
      return axis * (multiple ? this.querySelectorAll('[data-slot="carousel-item"]').length || 1 : 1);
    });
  }
  for (const [property, axis] of [['offsetLeft', 600], ['offsetTop', 240]] as const) {
    vi.spyOn(HTMLElement.prototype, property, 'get').mockImplementation(function (this: HTMLElement) {
      const root = this.closest('[data-slot="carousel"]');
      if (!root || this.getAttribute('data-slot') !== 'carousel-item') return 0;
      const vertical = root.getAttribute('data-orientation') === 'vertical';
      return (property === 'offsetTop') === vertical ? [...root.querySelectorAll('[data-slot="carousel-item"]')].indexOf(this) * axis : 0;
    });
  }
});
afterEach(() => vi.restoreAllMocks());

test('demo exposes a named region, named slides, paging controls, and indicators', async () => {
  render(<CarouselDemo />);
  expect(screen.getByRole('region', { name: 'Design foundations' }).getAttribute('aria-roledescription')).toBe('carousel');
  await waitFor(() => expect(screen.getAllByRole('tab')).toHaveLength(4));
  expect(screen.getByRole('tablist', { name: 'Choose a foundation' })).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Start rotation' })).toBeTruthy();
  const previous = screen.getByRole<HTMLButtonElement>('button', { name: 'Previous foundation' }); expect(previous.getAttribute('aria-disabled')).toBe('true'); expect(previous.disabled).toBe(false);
  expect(status()).toBe('Slide 1 of 4'); expect(document.querySelectorAll('[data-slot="carousel-item"]')).toHaveLength(4);
});

test('demo Previous, Next, and indicators update controlled page state and boundary controls', async () => {
  const user = userEvent.setup(); render(<CarouselDemo />); await screen.findByRole('tab', { name: 'Interaction' });
  await user.click(screen.getByRole('button', { name: 'Next foundation' })); expect(status()).toBe('Slide 2 of 4');
  await user.click(screen.getByRole('button', { name: 'Previous foundation' })); expect(status()).toBe('Slide 1 of 4');
  await user.click(screen.getByRole('tab', { name: 'Interaction' })); expect(status()).toBe('Slide 4 of 4');
  expect(screen.getByRole('button', { name: 'Next foundation' }).getAttribute('aria-disabled')).toBe('true');
  await user.click(screen.getByRole('button', { name: 'Next foundation' })); expect(status()).toBe('Slide 4 of 4');
});

test('viewport arrows and Home/End page, and indicator arrows preserve one tab stop', async () => {
  const user = userEvent.setup(); render(<CarouselDemo />); await screen.findByRole('tab', { name: 'Interaction' });
  const viewport = document.querySelector<HTMLElement>('[data-slot="carousel-viewport"]')!; viewport.focus();
  await user.keyboard('{ArrowRight}'); expect(status()).toBe('Slide 2 of 4'); await user.keyboard('{ArrowLeft}'); expect(status()).toBe('Slide 1 of 4');
  await user.keyboard('{End}'); expect(status()).toBe('Slide 4 of 4'); await user.keyboard('{Home}'); expect(status()).toBe('Slide 1 of 4');
  screen.getByRole('tab', { name: 'Typography' }).focus(); await user.keyboard('{ArrowRight}'); expect(status()).toBe('Slide 2 of 4');
  expect(screen.getAllByRole('tab').filter((tab) => tab.tabIndex === 0)).toHaveLength(1);
});

test('rotation starts only on request, updates its accessible label, and manual paging stops it', async () => {
  const user = userEvent.setup(); render(<CarouselDemo />); await screen.findByRole('tab', { name: 'Interaction' });
  await user.click(screen.getByRole('button', { name: 'Start rotation' })); expect(screen.getByRole('button', { name: 'Stop rotation' })).toBeTruthy(); expect(screen.getByRole('status', { name: 'Current foundation' }).getAttribute('aria-live')).toBe('off');
  await user.click(screen.getByRole('button', { name: 'Stop rotation' })); expect(screen.getByRole('button', { name: 'Start rotation' })).toBeTruthy();
  await user.click(screen.getByRole('button', { name: 'Start rotation' })); await user.click(screen.getByRole('button', { name: 'Next foundation' }));
  expect(screen.getByRole('button', { name: 'Start rotation' })).toBeTruthy();
});

function Slides() { return <Carousel.Viewport><Carousel.Content>{['One', 'Two', 'Three'].map((name) => <Carousel.Item key={name} aria-label={name}>{name}</Carousel.Item>)}</Carousel.Content></Carousel.Viewport>; }

test('controller paging and cancellation preserve callbacks, and looping wraps page state', async () => {
  const controller = Carousel.createCarouselController(); const changed = vi.fn();
  function Controlled() { const [page, setPage] = useState(1); return <Carousel.Root aria-label="Managed slides" controller={controller} loop page={page} onPageChange={(next, details) => { changed(next); if (next === 2) details.cancel(); else setPage(next); }}><Slides /></Carousel.Root>; }
  render(<Controlled />); await waitFor(() => expect(controller.getPageCount()).toBe(3));
  await act(async () => { expect(controller.setPage(2)).toBe(false); }); expect(controller.getPage()).toBe(1);
  await act(async () => { controller.setPage(3); }); expect(controller.getPage()).toBe(3);
  await act(async () => { controller.next(); }); expect(controller.getPage()).toBe(1); expect(changed).toHaveBeenCalled();
});

test('vertical orientation and disabled mode forward SDK behavior', async () => {
  const controller = Carousel.createCarouselController(); const user = userEvent.setup();
  const view = render(<Carousel.Root aria-label="Vertical slides" orientation="vertical" controller={controller}><Slides /><Carousel.Next>Next item</Carousel.Next></Carousel.Root>);
  await waitFor(() => expect(controller.getPageCount()).toBe(3));
  const viewport = document.querySelector<HTMLElement>('[data-slot="carousel-viewport"]')!; expect(viewport.getAttribute('data-orientation')).toBe('vertical'); viewport.focus();
  await user.keyboard('{ArrowDown}'); expect(controller.getPage()).toBe(2);
  view.rerender(<Carousel.Root aria-label="Vertical slides" disabled controller={controller}><Slides /><Carousel.Next>Next item</Carousel.Next></Carousel.Root>);
  expect(screen.queryByRole('region')).toBeNull(); expect(screen.queryByRole('button', { name: 'Next item' })).toBeNull();
});

test('styled parts preserve refs, render props, state classes, and custom play/control content', async () => {
  const root = createRef<HTMLDivElement>(); const viewport = createRef<HTMLDivElement>(); const content = createRef<HTMLDivElement>(); const item = createRef<HTMLDivElement>(); const previous = createRef<HTMLButtonElement>(); const next = createRef<HTMLButtonElement>(); const group = createRef<HTMLDivElement>(); const indicator = createRef<HTMLButtonElement>(); const play = createRef<HTMLButtonElement>();
  render(<Carousel.Root ref={root} render={<section />} aria-label="Custom slides" className={() => 'custom-root'}><Carousel.Viewport ref={viewport} className={() => 'custom-viewport'}><Carousel.Content ref={content} className={() => 'custom-content'}><Carousel.Item ref={item} className={() => 'custom-item'}>One</Carousel.Item><Carousel.Item>Two</Carousel.Item></Carousel.Content></Carousel.Viewport><Carousel.Previous ref={previous} className={() => 'custom-previous'}>Back</Carousel.Previous><Carousel.Next ref={next} className={() => 'custom-next'}>Forward</Carousel.Next><Carousel.IndicatorGroup ref={group} className={() => 'custom-group'} aria-label="Custom pages"><Carousel.Indicator ref={indicator} className={() => 'custom-indicator'} page={1} aria-label="First" /></Carousel.IndicatorGroup><Carousel.PlayToggle ref={play} className={() => 'custom-play'}>Rotate</Carousel.PlayToggle></Carousel.Root>);
  await screen.findByRole('tab', { name: 'First' });
  for (const [ref, name] of [[root, 'root'], [viewport, 'viewport'], [content, 'content'], [item, 'item'], [previous, 'previous'], [next, 'next'], [group, 'group'], [indicator, 'indicator'], [play, 'play']] as const) expect(ref.current?.classList.contains('custom-' + name)).toBe(true);
  expect(root.current?.tagName).toBe('SECTION'); expect(play.current?.textContent).toBe('Rotate');
});

test('server markup contains named slides, explicit indicator pages, and rotation off', () => {
  const host = document.createElement('div'); host.innerHTML = renderToStaticMarkup(<CarouselDemo />);
  expect(host.querySelector('[role="region"]')?.getAttribute('aria-label')).toBe('Design foundations'); expect(host.querySelectorAll('[data-slot="carousel-item"]')).toHaveLength(4);
  expect(host.querySelectorAll('[data-slot="carousel-indicator"]')).toHaveLength(4); expect(host.querySelector('[data-playing]')).toBeNull(); expect(host.textContent).toContain('Start rotation');
});

test('agents find the named carousel and page it through the SDK', async () => {
  render(<CarouselDemo />); await screen.findByRole('tab', { name: 'Interaction' });
  const entries = agent.snapshot().filter((entry) => !entry.offPage && entry.component !== 'more' && entry.component !== 'closed');
  for (const entry of entries) expect(entry.label, `${entry.component} has no name`).toBeTruthy();
  const carousel = entries.find((entry) => entry.component === 'carousel'); expect(carousel?.label).toBe('Design foundations');
  const result = await agent.act({ steps: [{ ref: 'Design foundations', action: 'setPage', args: [3] }] }); expect(result.ok, result.error?.message).toBe(true); expect(status()).toBe('Slide 3 of 4');
});
