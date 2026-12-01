import { createRef } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { act, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test } from 'vitest';

import TimelineDemo from '@/components/demos/v2/timeline-demo';
import * as Button from '@/components/ui/v2/button';
import * as Slider from '@/components/ui/v2/slider';
import * as Timeline from '@/components/ui/v2/timeline';

const agent = createAgent();
const order = () => screen.getByRole('list', { name: 'Order journey' });
const roadmap = () => screen.getByRole('list', { name: 'Release milestones' });
const event = (name: string) => screen.getByRole('listitem', { name });

test('demo lists name every event, connect dates and descriptions, expose status, and hide decorative parts', () => {
  render(<TimelineDemo />);
  expect(within(order()).getAllByRole('listitem')).toHaveLength(4);
  expect(within(roadmap()).getAllByRole('listitem')).toHaveLength(4);
  expect(order().getAttribute('data-orientation')).toBe('vertical');
  expect(roadmap().getAttribute('data-orientation')).toBe('horizontal');
  for (const [name, status, dateTime, body] of [
    ['Order placed', 'complete', '2026-11-27', 'Your order was received.'],
    ['Order packed', 'complete', '2026-11-28', 'Your items are ready for the carrier.'],
    ['Out for delivery', 'current', '2026-11-30', 'The carrier is on the way to your address.'],
    ['Delivered', 'upcoming', '2026-12-01', 'Delivery will be confirmed here.'],
  ]) {
    const item = event(name);
    expect(item.hasAttribute('data-' + status)).toBe(true);
    expect(item.hasAttribute('aria-disabled')).toBe(false);
    const title = item.querySelector<HTMLElement>('[data-slot="timeline-title"]')!;
    const time = item.querySelector<HTMLTimeElement>('[data-slot="timeline-time"]')!;
    const description = item.querySelector<HTMLElement>('[data-slot="timeline-description"]')!;
    expect(item.getAttribute('aria-labelledby')).toBe(title.id);
    expect(item.getAttribute('aria-describedby')?.split(' ')).toEqual([time.id, description.id]);
    expect(time.tagName).toBe('TIME');
    expect(time.dateTime).toBe(dateTime);
    expect(description.textContent).toBe(body);
    for (const slot of ['marker', 'connector', 'title', 'time', 'description']) expect(item.querySelector(`[data-slot="timeline-${slot}"]`)?.hasAttribute('data-' + status)).toBe(true);
    for (const slot of ['marker', 'connector']) expect(item.querySelector(`[data-slot="timeline-${slot}"]`)?.getAttribute('aria-hidden')).toBe('true');
  }
  expect(event('Out for delivery').getAttribute('aria-current')).toBe('step');
  expect(event('Delivered').hasAttribute('aria-current')).toBe(false);
  expect(event('Order placed').querySelector('[data-slot="timeline-marker"] svg')).toBeTruthy();
  expect(event('Delivered').querySelector('[data-slot="timeline-marker"] svg')).toBeNull();
  expect(event('Order placed').hasAttribute('data-first')).toBe(true);
  expect(event('Delivered').hasAttribute('data-last')).toBe(true);
});

test('the vertical timeline enters on its current event, navigates both ways, and stops at the ends', async () => {
  const user = userEvent.setup();
  render(<TimelineDemo />);
  await user.tab();
  expect(document.activeElement).toBe(event('Out for delivery'));
  await user.keyboard('{ArrowUp}');
  expect(document.activeElement).toBe(event('Order packed'));
  await user.keyboard('{ArrowDown}{End}{ArrowDown}');
  expect(document.activeElement).toBe(event('Delivered'));
  await user.keyboard('{Home}{ArrowUp}');
  expect(document.activeElement).toBe(event('Order placed'));
  expect(within(order()).getAllByRole('listitem').filter((item) => item.tabIndex === 0)).toEqual([event('Order placed')]);
  await user.keyboard('{ArrowLeft}{ArrowRight}');
  expect(document.activeElement).toBe(event('Order placed'));
});

test('the jump button works by pointer, Space, and Enter and restores focus to the named current event', async () => {
  const user = userEvent.setup();
  render(<TimelineDemo />);
  const jump = screen.getByRole<HTMLButtonElement>('button', { name: 'Jump to delivery update' });
  expect(jump.type).toBe('button');
  await user.click(jump);
  expect(document.activeElement).toBe(event('Out for delivery'));
  await user.tab();
  expect(document.activeElement).toBe(jump);
  await user.keyboard(' ');
  expect(document.activeElement).toBe(event('Out for delivery'));
  await user.tab(); await user.keyboard('{Enter}');
  expect(document.activeElement).toBe(event('Out for delivery'));
});

test('horizontal demo uses Left and Right, preserves a single tab stop, and stops at the final milestone', async () => {
  const user = userEvent.setup();
  render(<TimelineDemo />);
  await user.click(event('Beta testing'));
  await user.keyboard('{ArrowLeft}');
  expect(document.activeElement).toBe(event('Development'));
  await user.keyboard('{ArrowRight}{End}{ArrowRight}');
  expect(document.activeElement).toBe(event('Launch'));
  await user.keyboard('{Home}');
  expect(document.activeElement).toBe(event('Planning'));
  expect(within(roadmap()).getAllByRole('listitem').filter((item) => item.tabIndex === 0)).toEqual([event('Planning')]);
});

test('horizontal keyboard direction follows an RTL ancestor', async () => {
  const user = userEvent.setup();
  render(<div dir="rtl"><Timeline.Root aria-label="RTL events" orientation="horizontal"><Timeline.Item value="first"><Timeline.Marker /><Timeline.Connector /><Timeline.Title>First event</Timeline.Title></Timeline.Item><Timeline.Item value="second"><Timeline.Marker /><Timeline.Connector /><Timeline.Title>Second event</Timeline.Title></Timeline.Item></Timeline.Root></div>);
  await user.tab(); await user.keyboard('{ArrowLeft}');
  expect(document.activeElement).toBe(event('Second event'));
  await user.keyboard('{ArrowRight}');
  expect(document.activeElement).toBe(event('First event'));
});

test('controls inside an event retain their own keys and stay reachable after the event tab stop', async () => {
  const user = userEvent.setup();
  render(<><Timeline.Root aria-label="Events with controls"><Timeline.Item><Timeline.Title>Interactive event</Timeline.Title>
    <Button.Root>Event action</Button.Root><Slider.Root defaultValue={25}><Slider.Thumb aria-label="Event volume" /></Slider.Root>
  </Timeline.Item><Timeline.Item><Timeline.Title>Following event</Timeline.Title></Timeline.Item></Timeline.Root><Button.Root>After timeline</Button.Root></>);
  await user.tab(); expect(document.activeElement).toBe(event('Interactive event'));
  await user.tab(); expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Event action' }));
  await user.keyboard('{ArrowDown}');
  expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Event action' }));
  await user.tab();
  const slider = screen.getByRole<HTMLInputElement>('slider', { name: 'Event volume' });
  expect(document.activeElement).toBe(slider);
  await user.keyboard('{ArrowRight}');
  expect(slider.value).toBe('26');
  expect(document.activeElement).toBe(slider);
  await user.tab(); expect(document.activeElement).toBe(screen.getByRole('button', { name: 'After timeline' }));
});

test('status changes and reordered events update current state, tab stop, edge markers, and SDK positions', async () => {
  function Events({ reverse = false, current = 'one' }: { reverse?: boolean; current?: string }) {
    return <Timeline.Root aria-label="Changing events">{(reverse ? ['two', 'one'] : ['one', 'two']).map((value) => <Timeline.Item key={value} value={value} status={value === current ? 'current' : 'complete'}><Timeline.Marker /><Timeline.Connector /><Timeline.Title>{value}</Timeline.Title></Timeline.Item>)}</Timeline.Root>;
  }
  const { rerender } = render(<Events />);
  expect(event('one').tabIndex).toBe(0);
  expect(event('one').getAttribute('aria-current')).toBe('step');
  rerender(<Events reverse current="two" />);
  await waitFor(() => expect(event('two').hasAttribute('data-first')).toBe(true));
  expect(event('two').getAttribute('aria-current')).toBe('step');
  expect(event('two').tabIndex).toBe(0);
  expect(event('one').tabIndex).toBe(-1);
  expect(event('one').hasAttribute('data-last')).toBe(true);
  expect(event('two').style.getPropertyValue('--timeline-index')).toBe('0');
  expect(event('one').style.getPropertyValue('--timeline-index')).toBe('1');
  expect(screen.getByRole('list').style.getPropertyValue('--timeline-count')).toBe('2');
});

test('feed mode exposes busy articles and supports page navigation from a nested control', async () => {
  const user = userEvent.setup();
  const { rerender } = render(<Timeline.Root aria-label="Activity feed" feed busy><Timeline.Item value="first"><Timeline.Title>First article</Timeline.Title><Button.Root>Article action</Button.Root></Timeline.Item><Timeline.Item value="second"><Timeline.Title>Second article</Timeline.Title></Timeline.Item></Timeline.Root>);
  const feed = screen.getByRole('feed', { name: 'Activity feed' });
  expect(feed.getAttribute('aria-busy')).toBe('true');
  const first = screen.getByRole('article', { name: 'First article' }); const second = screen.getByRole('article', { name: 'Second article' });
  expect(first.getAttribute('aria-posinset')).toBe('1'); expect(second.getAttribute('aria-setsize')).toBe('2');
  await user.click(screen.getByRole('button', { name: 'Article action' }));
  await user.keyboard('{PageDown}'); expect(document.activeElement).toBe(second);
  await user.keyboard('{PageUp}'); expect(document.activeElement).toBe(first);
  rerender(<Timeline.Root aria-label="Activity feed" feed busy={false}><Timeline.Item><Timeline.Title>Updated article</Timeline.Title></Timeline.Item></Timeline.Root>);
  expect(screen.getByRole('feed').getAttribute('aria-busy')).not.toBe('true');
});

test('refs, custom elements, state classes, and custom marker children reach all styled parts', async () => {
  const controller = Timeline.createTimelineController();
  const root = createRef<HTMLElement>(); const item = createRef<HTMLElement>(); const marker = createRef<HTMLDivElement>(); const connector = createRef<HTMLDivElement>(); const title = createRef<HTMLDivElement>(); const time = createRef<HTMLTimeElement>(); const description = createRef<HTMLDivElement>();
  render(<Timeline.Root aria-label="Custom events" controller={controller} render={<section ref={root} />} className={() => 'custom-root'}>
    <Timeline.Item value="custom" status="current" render={<article ref={item} />} className={(state) => state.status === 'current' ? 'custom-item' : ''}>
      <Timeline.Marker ref={marker} className={() => 'custom-marker'}>{(state) => state.status === 'current' ? 'Now' : 'Later'}</Timeline.Marker>
      <Timeline.Connector ref={connector} className={() => 'custom-connector'} />
      <Timeline.Title ref={title} className={() => 'custom-title'}>Custom event</Timeline.Title>
      <Timeline.Time ref={time} dateTime="2026-11-30" className={() => 'custom-time'}>November 30</Timeline.Time>
      <Timeline.Description ref={description} className={() => 'custom-description'}>Custom description</Timeline.Description>
    </Timeline.Item>
  </Timeline.Root>);
  for (const [ref, name] of [[root, 'root'], [item, 'item'], [marker, 'marker'], [connector, 'connector'], [title, 'title'], [time, 'time'], [description, 'description']] as const) expect(ref.current?.classList.contains('custom-' + name)).toBe(true);
  expect(root.current?.tagName).toBe('SECTION'); expect(item.current?.tagName).toBe('ARTICLE');
  expect(marker.current?.textContent).toBe('Now'); expect(time.current?.dateTime).toBe('2026-11-30');
  await act(async () => { controller.focus('custom'); });
  expect(document.activeElement).toBe(item.current);
});

test('server markup preserves names, dates, statuses, and one initial tab stop per timeline', () => {
  const host = document.createElement('div'); host.innerHTML = renderToStaticMarkup(<TimelineDemo />);
  const lists = host.querySelectorAll('[role="list"]');
  expect(lists).toHaveLength(2);
  for (const list of lists) {
    const items = [...list.querySelectorAll<HTMLElement>('[role="listitem"]')];
    expect(items).toHaveLength(4);
    expect(items.filter((item) => item.tabIndex === 0)).toHaveLength(1);
    expect(items[0].tabIndex).toBe(0);
    expect(items[2].getAttribute('aria-current')).toBe('step');
    expect(items.every((item) => item.getAttribute('aria-labelledby'))).toBe(true);
    expect(items.every((item) => item.querySelector('time[datetime]'))).toBe(true);
    expect(items.at(-1)?.className).toContain('last:[&_[data-slot=timeline-connector]]:hidden');
  }
});

test('agents find both timelines and use the jump control to focus the delivery update', async () => {
  render(<TimelineDemo />);
  const entries = agent.snapshot().filter((entry) => !entry.offPage && entry.component !== 'more' && entry.component !== 'closed');
  for (const entry of entries) expect(entry.label, `${entry.component} ${entry.ref} has no name`).toBeTruthy();
  const labels = entries.map((entry) => entry.label);
  for (const label of ['Order journey', 'Release milestones', 'Jump to delivery update']) expect(labels).toContain(label);
  const focused = await agent.act({ steps: [{ ref: 'Jump to delivery update', action: 'press' }] });
  expect(focused.ok, focused.error?.message).toBe(true);
  expect(document.activeElement).toBe(event('Out for delivery'));
});
