import { createRef } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { act, cleanup, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';

import ScrollAreaDemo from '@/components/demos/v2/scroll-area-demo';
import * as ScrollArea from '@/components/ui/v2/scroll-area';

const agent = createAgent();
const scrollToDescriptor = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'scrollTo');

function size(element: HTMLElement) {
  const viewport = element.matches('[data-slot="scroll-area-viewport"]') ? element : element.closest('[data-slot="scroll-area"]')?.querySelector('[data-slot="scroll-area-viewport"]');
  const label = viewport?.getAttribute('aria-label') ?? '';
  const horizontal = label.includes('Design token') || label.includes('Horizontal');
  return { width: 320, height: horizontal ? 120 : 200, scrollWidth: horizontal || label === 'Canvas' ? 960 : 320, scrollHeight: horizontal ? 120 : 800 };
}

beforeEach(() => {
  // jsdom has no layout or native scrolling; expose fixed viewport dimensions.
  for (const property of ['clientWidth', 'clientHeight', 'offsetWidth', 'offsetHeight', 'scrollWidth', 'scrollHeight'] as const) {
    vi.spyOn(HTMLElement.prototype, property, 'get').mockImplementation(function (this: HTMLElement) {
      const dimensions = size(this);
      if (this.getAttribute('data-slot') === 'scroll-area-scrollbar') {
        const vertical = this.getAttribute('data-orientation') !== 'horizontal';
        if (property === 'clientWidth' || property === 'offsetWidth') return vertical ? 10 : dimensions.width;
        if (property === 'clientHeight' || property === 'offsetHeight') return vertical ? dimensions.height : 10;
      }
      if (this.getAttribute('data-slot') === 'scroll-area-content') return property.endsWith('Width') ? dimensions.scrollWidth : dimensions.scrollHeight;
      return dimensions[property === 'clientWidth' || property === 'offsetWidth' ? 'width' : property === 'clientHeight' || property === 'offsetHeight' ? 'height' : property];
    });
  }
  vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect').mockImplementation(function (this: HTMLElement) { return new DOMRect(0, 0, this.offsetWidth, this.offsetHeight); });
  Object.defineProperty(HTMLElement.prototype, 'scrollTo', { configurable: true, value: function (this: HTMLElement, options: ScrollToOptions) {
    if (options.top !== undefined) this.scrollTop = Math.max(0, Math.min(options.top, this.scrollHeight - this.clientHeight));
    if (options.left !== undefined) this.scrollLeft = Math.max(0, Math.min(options.left, this.scrollWidth - this.clientWidth));
    this.dispatchEvent(new Event('scroll'));
  } });
  vi.stubGlobal('ResizeObserver', class {
    private disconnected = false;
    constructor(private callback: ResizeObserverCallback) {}
    observe(target: Element) {
      queueMicrotask(() => {
        if (this.disconnected) return;
        const rect = target.getBoundingClientRect();
        const box = [{ inlineSize: rect.width, blockSize: rect.height }];
        this.callback([{ target, contentRect: rect, borderBoxSize: box, contentBoxSize: box, devicePixelContentBoxSize: box }], this as unknown as ResizeObserver);
      });
    }
    unobserve() {}
    disconnect() { this.disconnected = true; }
  });
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  if (scrollToDescriptor) Object.defineProperty(HTMLElement.prototype, 'scrollTo', scrollToDescriptor);
  else Reflect.deleteProperty(HTMLElement.prototype, 'scrollTo');
});

function viewport(name: string) {
  return screen.getByRole<HTMLElement>('region', { name });
}

function rootFor(element: HTMLElement) {
  return element.closest<HTMLElement>('[data-slot="scroll-area"]')!;
}

test('demo regions are named, keep all content, and expose the appropriate decorative scrollbar', async () => {
  render(<ScrollAreaDemo />);
  const catalogue = viewport('Component catalogue');
  const tokens = viewport('Design token categories');
  expect(within(catalogue).getAllByRole('listitem')).toHaveLength(30);
  expect(within(tokens).getAllByRole('listitem')).toHaveLength(6);
  expect(within(catalogue).getByText('Accordion')).toBeTruthy();
  expect(within(catalogue).getByText('Tooltip')).toBeTruthy();
  await waitFor(() => expect(rootFor(catalogue).hasAttribute('data-overflow-y')).toBe(true));
  expect(rootFor(tokens).hasAttribute('data-overflow-x')).toBe(true);
  for (const [element, orientation] of [[catalogue, 'vertical'], [tokens, 'horizontal']] as const) {
    const bar = rootFor(element).querySelector('[data-slot="scroll-area-scrollbar"]')!;
    expect(bar.getAttribute('data-orientation')).toBe(orientation);
    expect(bar.getAttribute('aria-hidden')).toBe('true');
    expect(bar.hasAttribute('data-visible')).toBe(true);
    expect(bar.querySelector('[data-slot="scroll-area-thumb"]')).toBeTruthy();
  }
});

test('empty-of-controls viewports become keyboard reachable and demo buttons reach both edges', async () => {
  const user = userEvent.setup();
  render(<ScrollAreaDemo />);
  const catalogue = viewport('Component catalogue');
  await waitFor(() => expect(catalogue.tabIndex).toBe(0));
  await user.tab();
  expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Back to top' }));
  await user.tab();
  expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Jump to bottom' }));
  await user.tab();
  expect(document.activeElement).toBe(catalogue);
  await user.click(screen.getByRole('button', { name: 'Jump to bottom' }));
  await waitFor(() => expect(catalogue.scrollTop).toBe(600));
  await waitFor(() => expect(rootFor(catalogue).hasAttribute('data-at-end')).toBe(true));
  await user.click(screen.getByRole('button', { name: 'Back to top' }));
  await waitFor(() => expect(catalogue.scrollTop).toBe(0));
  await waitFor(() => expect(rootFor(catalogue).hasAttribute('data-at-start')).toBe(true));
});

test('horizontal controllers scroll the inline axis and both-axis content supports a corner', async () => {
  const controller = ScrollArea.createScrollAreaController();
  const { rerender } = render(
    <ScrollArea.Root controller={controller} type="always">
      <ScrollArea.Viewport role="region" aria-label="Horizontal cards"><ScrollArea.Content>Wide content</ScrollArea.Content></ScrollArea.Viewport>
      <ScrollArea.Scrollbar orientation="horizontal"><ScrollArea.Thumb /></ScrollArea.Scrollbar>
    </ScrollArea.Root>,
  );
  const horizontal = viewport('Horizontal cards');
  await waitFor(() => expect(rootFor(horizontal).hasAttribute('data-overflow-x')).toBe(true));
  act(() => { controller.scrollToEnd({ behavior: 'instant' }); });
  await waitFor(() => expect(horizontal.scrollLeft).toBe(640));
  expect(controller.isAtEnd()).toBe(true);
  act(() => { controller.scrollToStart({ behavior: 'instant' }); });
  expect(horizontal.scrollLeft).toBe(0);
  expect(controller.isAtStart()).toBe(true);
  rerender(
    <ScrollArea.Root type="always">
      <ScrollArea.Viewport role="region" aria-label="Canvas"><ScrollArea.Content>Wide and tall content</ScrollArea.Content></ScrollArea.Viewport>
      <ScrollArea.Scrollbar><ScrollArea.Thumb /></ScrollArea.Scrollbar>
      <ScrollArea.Scrollbar orientation="horizontal"><ScrollArea.Thumb /></ScrollArea.Scrollbar>
      <ScrollArea.Corner />
    </ScrollArea.Root>,
  );
  const canvas = viewport('Canvas');
  await waitFor(() => expect(rootFor(canvas).hasAttribute('data-overflow-y')).toBe(true));
  expect(rootFor(canvas).hasAttribute('data-overflow-x')).toBe(true);
  expect(rootFor(canvas).querySelector('[data-slot="scroll-area-corner"]')?.getAttribute('aria-hidden')).toBe('true');
});

test('scroll-to-end follows its state and returns a viewport to the end without submitting a form', async () => {
  const user = userEvent.setup();
  const submit = vi.fn((event: React.SubmitEvent<HTMLFormElement>) => event.preventDefault());
  render(
    <form onSubmit={submit}>
      <ScrollArea.Root type="auto">
        <ScrollArea.Viewport role="region" aria-label="Messages"><ScrollArea.Content>Messages to scroll</ScrollArea.Content></ScrollArea.Viewport>
        <ScrollArea.Scrollbar><ScrollArea.Thumb /></ScrollArea.Scrollbar>
        <ScrollArea.ScrollToEnd>Jump to latest</ScrollArea.ScrollToEnd>
      </ScrollArea.Root>
    </form>,
  );
  const messages = viewport('Messages');
  const jump = await screen.findByRole<HTMLButtonElement>('button', { name: 'Jump to latest' });
  await waitFor(() => expect(jump.hasAttribute('data-visible')).toBe(true));
  expect(jump.type).toBe('button');
  await user.click(jump);
  await waitFor(() => expect(messages.scrollTop).toBeGreaterThan(599));
  await waitFor(() => expect(jump.hasAttribute('data-visible')).toBe(false));
  expect(jump.hasAttribute('inert')).toBe(true);
  expect(submit).not.toHaveBeenCalled();
});

test('follow-to-end initializes at the end and user scrolling toward the start releases it', async () => {
  const controller = ScrollArea.createScrollAreaController();
  render(
    <ScrollArea.Root controller={controller} stickToEnd>
      <ScrollArea.Viewport role="region" aria-label="Activity"><ScrollArea.Content>Activity entries</ScrollArea.Content></ScrollArea.Viewport>
      <ScrollArea.Scrollbar><ScrollArea.Thumb /></ScrollArea.Scrollbar>
    </ScrollArea.Root>,
  );
  const activity = viewport('Activity');
  await waitFor(() => expect(activity.scrollTop).toBe(600));
  expect(controller.isSticking()).toBe(true);
  fireEvent.scroll(activity, { target: { scrollTop: 200 } });
  await waitFor(() => expect(controller.isSticking()).toBe(false));
  act(() => { controller.scrollToEnd({ behavior: 'instant' }); });
  await waitFor(() => expect(controller.isSticking()).toBe(true));
  expect(activity.scrollTop).toBe(600);
});

test('parts preserve refs, render elements, class callbacks, and scrollbar visibility policy', async () => {
  const root = createRef<HTMLElement>();
  const view = createRef<HTMLDivElement>();
  const content = createRef<HTMLElement>();
  const bar = createRef<HTMLDivElement>();
  const thumb = createRef<HTMLDivElement>();
  const corner = createRef<HTMLDivElement>();
  const jump = createRef<HTMLButtonElement>();
  render(
    <ScrollArea.Root render={<section ref={root} />} type="always" className={(state) => state.overflowY ? 'root-overflow' : 'root-fitting'}>
      <ScrollArea.Viewport ref={view} role="region" aria-label="Custom content" className={() => 'custom-viewport'}>
        <ScrollArea.Content render={<article ref={content} />} className={() => 'custom-content'}>Content</ScrollArea.Content>
      </ScrollArea.Viewport>
      <ScrollArea.Scrollbar ref={bar} className={(state) => state.visible ? 'visible-bar' : ''}>
        <ScrollArea.Thumb ref={thumb} className={(state) => state.orientation === 'vertical' ? 'vertical-thumb' : ''} />
      </ScrollArea.Scrollbar>
      <ScrollArea.Corner ref={corner} className={() => 'custom-corner'} />
      <ScrollArea.ScrollToEnd ref={jump} className={(state) => state.visible ? 'visible-jump' : ''} />
    </ScrollArea.Root>,
  );
  await waitFor(() => expect(root.current?.classList.contains('root-overflow')).toBe(true));
  expect(root.current?.tagName).toBe('SECTION');
  expect(view.current?.classList.contains('custom-viewport')).toBe(true);
  expect(content.current?.tagName).toBe('ARTICLE');
  expect(content.current?.classList.contains('custom-content')).toBe(true);
  expect(bar.current?.classList.contains('visible-bar')).toBe(true);
  expect(thumb.current?.classList.contains('vertical-thumb')).toBe(true);
  expect(corner.current?.classList.contains('custom-corner')).toBe(true);
  expect(jump.current?.classList.contains('visible-jump')).toBe(true);
  expect(jump.current?.textContent).toBe('Scroll to end');
});

test('server markup keeps named regions and content available before measurement', () => {
  const host = document.createElement('div');
  host.innerHTML = renderToStaticMarkup(
    <ScrollArea.Root>
      <ScrollArea.Viewport role="region" aria-label="Release notes"><ScrollArea.Content>All release notes</ScrollArea.Content></ScrollArea.Viewport>
      <ScrollArea.Scrollbar><ScrollArea.Thumb /></ScrollArea.Scrollbar>
    </ScrollArea.Root>,
  );
  expect(within(host).getByRole('region', { name: 'Release notes' }).textContent).toBe('All release notes');
  expect(host.querySelector('[data-slot="scroll-area-scrollbar"]')?.getAttribute('aria-hidden')).toBe('true');
});

test('agents can discover both areas and use the demo navigation buttons', async () => {
  render(<ScrollAreaDemo />);
  await waitFor(() => expect(rootFor(viewport('Component catalogue')).hasAttribute('data-overflow-y')).toBe(true));
  const components = agent.snapshot().filter((entry) => !entry.offPage && entry.component !== 'more');
  for (const entry of components) expect(entry.label, `${entry.component} ${entry.ref} has no name`).toBeTruthy();
  const labels = components.map((entry) => entry.label);
  for (const label of ['Component catalogue', 'Design token categories', 'Back to top', 'Jump to bottom']) expect(labels).toContain(label);
  expect(await agent.act({ steps: [{ ref: 'Jump to bottom', action: 'press' }] })).toMatchObject({ ok: true });
  expect(viewport('Component catalogue').scrollTop).toBe(600);
  expect(await agent.act({ steps: [{ ref: 'Back to top', action: 'press' }] })).toMatchObject({ ok: true });
  expect(viewport('Component catalogue').scrollTop).toBe(0);
});
