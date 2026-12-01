'use client';

import { useState } from 'react';

import * as Button from '@/components/ui/v2/button';
import * as Timeline from '@/components/ui/v2/timeline';

const delivery = [
  { value: 'placed', title: 'Order placed', dateTime: '2026-11-27', time: 'November 27', description: 'Your order was received.', status: 'complete' },
  { value: 'packed', title: 'Order packed', dateTime: '2026-11-28', time: 'November 28', description: 'Your items are ready for the carrier.', status: 'complete' },
  { value: 'delivery', title: 'Out for delivery', dateTime: '2026-11-30', time: 'November 30', description: 'The carrier is on the way to your address.', status: 'current' },
  { value: 'delivered', title: 'Delivered', dateTime: '2026-12-01', time: 'Estimated December 1', description: 'Delivery will be confirmed here.', status: 'upcoming' },
] satisfies { value: string; title: string; dateTime: string; time: string; description: string; status: Timeline.TimelineStatus }[];

const milestones = [
  { value: 'planning', title: 'Planning', dateTime: '2026-09', time: 'September', status: 'complete' },
  { value: 'development', title: 'Development', dateTime: '2026-10', time: 'October', status: 'complete' },
  { value: 'beta', title: 'Beta testing', dateTime: '2026-11', time: 'November', status: 'current' },
  { value: 'launch', title: 'Launch', dateTime: '2026-12', time: 'December', status: 'upcoming' },
] satisfies { value: string; title: string; dateTime: string; time: string; status: Timeline.TimelineStatus }[];

export default function TimelineDemo() {
  const [controller] = useState(() => Timeline.createTimelineController());

  return <div className="flex w-full min-w-0 max-w-2xl flex-col gap-8">
    <div className="flex flex-col items-start gap-4">
      <p className="text-label-md text-text-strong-950">Order journey</p>
      <Timeline.Root aria-label="Order journey" controller={controller} loop={false}>
        {delivery.map((event) => <Timeline.Item key={event.value} value={event.value} status={event.status}>
          <Timeline.Marker /><Timeline.Connector />
          <Timeline.Title>{event.title}</Timeline.Title>
          <Timeline.Time dateTime={event.dateTime}>{event.time}</Timeline.Time>
          <Timeline.Description>{event.description}</Timeline.Description>
        </Timeline.Item>)}
      </Timeline.Root>
      <Button.Root onClick={() => controller.focus('delivery')}>Jump to delivery update</Button.Root>
    </div>
    <div className="flex min-w-0 flex-col gap-4">
      <p className="text-label-md text-text-strong-950">Release milestones</p>
      <Timeline.Root aria-label="Release milestones" orientation="horizontal" loop={false}>
        {milestones.map((event) => <Timeline.Item key={event.value} value={event.value} status={event.status}>
          <Timeline.Marker /><Timeline.Connector />
          <Timeline.Title>{event.title}</Timeline.Title>
          <Timeline.Time dateTime={event.dateTime}>{event.time}</Timeline.Time>
        </Timeline.Item>)}
      </Timeline.Root>
    </div>
  </div>;
}

export const code = `'use client';

import { useState } from 'react';

import * as Button from '@/components/ui/v2/button';
import * as Timeline from '@/components/ui/v2/timeline';

const delivery = [
  { value: 'placed', title: 'Order placed', dateTime: '2026-11-27', time: 'November 27', description: 'Your order was received.', status: 'complete' },
  { value: 'packed', title: 'Order packed', dateTime: '2026-11-28', time: 'November 28', description: 'Your items are ready for the carrier.', status: 'complete' },
  { value: 'delivery', title: 'Out for delivery', dateTime: '2026-11-30', time: 'November 30', description: 'The carrier is on the way to your address.', status: 'current' },
  { value: 'delivered', title: 'Delivered', dateTime: '2026-12-01', time: 'Estimated December 1', description: 'Delivery will be confirmed here.', status: 'upcoming' },
] satisfies { value: string; title: string; dateTime: string; time: string; description: string; status: Timeline.TimelineStatus }[];

const milestones = [
  { value: 'planning', title: 'Planning', dateTime: '2026-09', time: 'September', status: 'complete' },
  { value: 'development', title: 'Development', dateTime: '2026-10', time: 'October', status: 'complete' },
  { value: 'beta', title: 'Beta testing', dateTime: '2026-11', time: 'November', status: 'current' },
  { value: 'launch', title: 'Launch', dateTime: '2026-12', time: 'December', status: 'upcoming' },
] satisfies { value: string; title: string; dateTime: string; time: string; status: Timeline.TimelineStatus }[];

export function TimelineDemo() {
  const [controller] = useState(() => Timeline.createTimelineController());

  return <div className="flex w-full min-w-0 max-w-2xl flex-col gap-8">
    <div className="flex flex-col items-start gap-4">
      <p className="text-label-md text-text-strong-950">Order journey</p>
      <Timeline.Root aria-label="Order journey" controller={controller} loop={false}>
        {delivery.map((event) => <Timeline.Item key={event.value} value={event.value} status={event.status}>
          <Timeline.Marker /><Timeline.Connector />
          <Timeline.Title>{event.title}</Timeline.Title>
          <Timeline.Time dateTime={event.dateTime}>{event.time}</Timeline.Time>
          <Timeline.Description>{event.description}</Timeline.Description>
        </Timeline.Item>)}
      </Timeline.Root>
      <Button.Root onClick={() => controller.focus('delivery')}>Jump to delivery update</Button.Root>
    </div>
    <div className="flex min-w-0 flex-col gap-4">
      <p className="text-label-md text-text-strong-950">Release milestones</p>
      <Timeline.Root aria-label="Release milestones" orientation="horizontal" loop={false}>
        {milestones.map((event) => <Timeline.Item key={event.value} value={event.value} status={event.status}>
          <Timeline.Marker /><Timeline.Connector />
          <Timeline.Title>{event.title}</Timeline.Title>
          <Timeline.Time dateTime={event.dateTime}>{event.time}</Timeline.Time>
        </Timeline.Item>)}
      </Timeline.Root>
    </div>
  </div>;
}`;
