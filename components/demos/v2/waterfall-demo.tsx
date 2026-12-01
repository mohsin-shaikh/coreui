'use client';

import { useState } from 'react';
import * as Button from '@/components/ui/v2/button';
import * as Field from '@/components/ui/v2/field';
import * as SegmentedControl from '@/components/ui/v2/segmented-control';
import * as Waterfall from '@/components/ui/v2/waterfall';

const trace: Waterfall.WaterfallData = [{ value: 'request', label: 'GET /dashboard', start: 0, duration: 980, children: [
  { value: 'session', label: 'Session check', start: 8, duration: 92 },
  { value: 'api', label: 'Load dashboard data', start: 110, duration: 490, children: [{ value: 'database', label: 'Database query', start: 125, duration: 260 }, { value: 'cache', label: 'Cache write', start: 410, duration: 90 }] },
  { value: 'render', label: 'Render page', start: 680, duration: 230 },
]}];
const allSpans = trace.flatMap((item) => [item, ...(item.children ?? []).flatMap((child) => [child, ...(child.children ?? [])])]);
const ranges: Record<'full' | 'backend', [number, number]> = { full: [0, 1000], backend: [100, 600] };
const milliseconds = (time: number) => time + ' ms';

export default function WaterfallDemo() {
  const [controller] = useState(Waterfall.createWaterfallController);
  const [expanded, setExpanded] = useState(['request', 'api']);
  const [value, setValue] = useState<string | null>('database');
  const [range, setRange] = useState<'full' | 'backend'>('full');
  const selected = allSpans.find((item) => item.value === value);
  return <div className="flex w-full max-w-2xl flex-col gap-4">
    <Field.Root><Field.Label>Trace time range</Field.Label><SegmentedControl.Root<'full' | 'backend'> value={range} onValueChange={(next) => { if (next) setRange(next); }}><SegmentedControl.Indicator /><SegmentedControl.Item value="full">Full trace</SegmentedControl.Item><SegmentedControl.Item value="backend">Backend focus</SegmentedControl.Item></SegmentedControl.Root><Field.Description>Show 0–1000 ms, or inspect the backend between 100 and 600 ms.</Field.Description></Field.Root>
    <div className="flex flex-wrap gap-3"><Button.Root onClick={() => { controller.expandAll(); }}>Expand all spans</Button.Root><Button.Root onClick={() => { controller.collapseAll(); }}>Collapse all spans</Button.Root></div>
    <div className="w-full overflow-x-auto rounded-16">
      <Waterfall.Root aria-label="Dashboard request trace" className="min-w-[30rem]" items={trace} controller={controller} value={value} onValueChange={setValue} expanded={expanded} onExpandedChange={setExpanded} range={ranges[range]} format={milliseconds}>
        <Waterfall.HeaderRow><Waterfall.ColumnHeader>Span</Waterfall.ColumnHeader><Waterfall.ColumnHeader>Duration</Waterfall.ColumnHeader><Waterfall.ColumnHeader aria-label="Timeline"><Waterfall.Axis maxTicks={5} /><Waterfall.Mark time={600}>Data ready</Waterfall.Mark></Waterfall.ColumnHeader></Waterfall.HeaderRow>
        {Waterfall.visibleWaterfallRows(trace, expanded).map(({ item }) => <Waterfall.Row key={item.value} value={item.value}><Waterfall.RowHeader>{item.children?.length ? <Waterfall.Indicator /> : null}<span className="truncate">{item.label}</span></Waterfall.RowHeader><Waterfall.Cell>{item.duration} ms</Waterfall.Cell><Waterfall.Bar /></Waterfall.Row>)}
      </Waterfall.Root>
    </div>
    <p role="status" aria-label="Selected trace span" className="text-paragraph-sm text-text-sub-600">{selected ? selected.label + ' · starts at ' + selected.start + ' ms · lasts ' + selected.duration + ' ms' : 'Select a span to inspect its timing.'}</p>
    <p className="text-paragraph-xs text-text-sub-600">Use ↑/↓ to move, →/← to expand or collapse and enter cells, and Enter or Space to select a span.</p>
  </div>;
}

export const code = `'use client';

import { useState } from 'react';
import * as Button from '@/components/ui/v2/button';
import * as Field from '@/components/ui/v2/field';
import * as SegmentedControl from '@/components/ui/v2/segmented-control';
import * as Waterfall from '@/components/ui/v2/waterfall';

const trace: Waterfall.WaterfallData = [{ value: 'request', label: 'GET /dashboard', start: 0, duration: 980, children: [
  { value: 'session', label: 'Session check', start: 8, duration: 92 },
  { value: 'api', label: 'Load dashboard data', start: 110, duration: 490, children: [{ value: 'database', label: 'Database query', start: 125, duration: 260 }, { value: 'cache', label: 'Cache write', start: 410, duration: 90 }] },
  { value: 'render', label: 'Render page', start: 680, duration: 230 },
]}];
const allSpans = trace.flatMap((item) => [item, ...(item.children ?? []).flatMap((child) => [child, ...(child.children ?? [])])]);
const ranges: Record<'full' | 'backend', [number, number]> = { full: [0, 1000], backend: [100, 600] };
const milliseconds = (time: number) => time + ' ms';

export function WaterfallDemo() {
  const [controller] = useState(Waterfall.createWaterfallController);
  const [expanded, setExpanded] = useState(['request', 'api']);
  const [value, setValue] = useState<string | null>('database');
  const [range, setRange] = useState<'full' | 'backend'>('full');
  const selected = allSpans.find((item) => item.value === value);
  return <div className="flex w-full max-w-2xl flex-col gap-4">
    <Field.Root><Field.Label>Trace time range</Field.Label><SegmentedControl.Root<'full' | 'backend'> value={range} onValueChange={(next) => { if (next) setRange(next); }}><SegmentedControl.Indicator /><SegmentedControl.Item value="full">Full trace</SegmentedControl.Item><SegmentedControl.Item value="backend">Backend focus</SegmentedControl.Item></SegmentedControl.Root><Field.Description>Show 0–1000 ms, or inspect the backend between 100 and 600 ms.</Field.Description></Field.Root>
    <div className="flex flex-wrap gap-3"><Button.Root onClick={() => { controller.expandAll(); }}>Expand all spans</Button.Root><Button.Root onClick={() => { controller.collapseAll(); }}>Collapse all spans</Button.Root></div>
    <div className="w-full overflow-x-auto rounded-16">
      <Waterfall.Root aria-label="Dashboard request trace" className="min-w-[30rem]" items={trace} controller={controller} value={value} onValueChange={setValue} expanded={expanded} onExpandedChange={setExpanded} range={ranges[range]} format={milliseconds}>
        <Waterfall.HeaderRow><Waterfall.ColumnHeader>Span</Waterfall.ColumnHeader><Waterfall.ColumnHeader>Duration</Waterfall.ColumnHeader><Waterfall.ColumnHeader aria-label="Timeline"><Waterfall.Axis maxTicks={5} /><Waterfall.Mark time={600}>Data ready</Waterfall.Mark></Waterfall.ColumnHeader></Waterfall.HeaderRow>
        {Waterfall.visibleWaterfallRows(trace, expanded).map(({ item }) => <Waterfall.Row key={item.value} value={item.value}><Waterfall.RowHeader>{item.children?.length ? <Waterfall.Indicator /> : null}<span className="truncate">{item.label}</span></Waterfall.RowHeader><Waterfall.Cell>{item.duration} ms</Waterfall.Cell><Waterfall.Bar /></Waterfall.Row>)}
      </Waterfall.Root>
    </div>
    <p role="status" aria-label="Selected trace span" className="text-paragraph-sm text-text-sub-600">{selected ? selected.label + ' · starts at ' + selected.start + ' ms · lasts ' + selected.duration + ' ms' : 'Select a span to inspect its timing.'}</p>
    <p className="text-paragraph-xs text-text-sub-600">Use ↑/↓ to move, →/← to expand or collapse and enter cells, and Enter or Space to select a span.</p>
  </div>;
}`;
