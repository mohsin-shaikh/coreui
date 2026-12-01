'use client';

import { Fragment } from 'react';
import { Waterfall, WaterfallHeaderRow, WaterfallColumnHeader, WaterfallAxis, WaterfallTick, WaterfallMark, WaterfallRow, WaterfallRowHeader, WaterfallIndicator, WaterfallCell, WaterfallBar, type WaterfallData, type WaterfallProps } from '@ui-sdk/react/waterfall';
import { RiArrowRightSLine } from '@remixicon/react';
import { cn } from '@coreui/utils/cn';

function Root({ className, children, items, ...props }: WaterfallProps) {
  return <Waterfall items={items} className={(state) => cn('relative flex w-full min-w-0 flex-col overflow-hidden rounded-16 bg-bg-white-0 p-1 text-paragraph-sm text-text-strong-950 ring-1 ring-inset ring-stroke-soft-200 outline-none', typeof className === 'function' ? className(state) : className)} {...props}>
    {children ?? <><HeaderRow><ColumnHeader>Span</ColumnHeader><ColumnHeader aria-label="Timeline"><Axis /></ColumnHeader></HeaderRow><Items items={items} /></>}
  </Waterfall>;
}

const rowClass = 'flex min-h-10 min-w-0 items-center gap-2 rounded-lg px-2';
const focusClass = 'outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary-base';

function HeaderRow({ className, ...props }: React.ComponentProps<typeof WaterfallHeaderRow>) {
  return <WaterfallHeaderRow className={(state) => cn(rowClass, 'text-label-xs text-text-sub-600', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function ColumnHeader({ className, ...props }: React.ComponentProps<typeof WaterfallColumnHeader>) {
  return <WaterfallColumnHeader className={(state) => cn('w-16 shrink-0 self-stretch content-center first:w-40 first:max-w-[45%] last:relative last:min-w-0 last:flex-1', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function Axis({ className, children, ...props }: React.ComponentProps<typeof WaterfallAxis>) {
  return <WaterfallAxis className={(state) => cn('relative h-full min-h-10 @container', typeof className === 'function' ? className(state) : className)} {...props}>{children ?? ((state) => state.ticks.map((tick) => <Tick key={tick.time} time={tick.time} />))}</WaterfallAxis>;
}

function Tick({ className, children, ...props }: React.ComponentProps<typeof WaterfallTick>) {
  return <WaterfallTick className={(state) => cn('group/waterfall-tick absolute inset-y-0 start-(--waterfall-tick) content-center whitespace-nowrap border-s border-stroke-soft-200 ps-1 text-paragraph-xs tabular-nums text-text-sub-600 [@container(width<16rem)]:even:text-transparent [@container(width<8rem)]:not-first:text-transparent', typeof className === 'function' ? className(state) : className)} {...props}>{children ?? ((state) => <span className="inline-block group-last/waterfall-tick:-ms-1 group-last/waterfall-tick:-translate-x-full rtl:group-last/waterfall-tick:translate-x-full">{state.label}</span>)}</WaterfallTick>;
}

function Mark({ className, ...props }: React.ComponentProps<typeof WaterfallMark>) {
  return <WaterfallMark className={(state) => cn('pointer-events-none absolute top-0 start-(--waterfall-mark) z-10 h-screen whitespace-nowrap border-s border-dashed border-warning-base ps-1 text-paragraph-xs text-text-sub-600 data-outside:hidden', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function Row({ className, ...props }: React.ComponentProps<typeof WaterfallRow>) {
  return <WaterfallRow className={(state) => cn(rowClass, focusClass, 'cursor-default select-none hover:bg-bg-weak-50 data-selected:bg-primary-alpha-10 data-[level=1]:font-medium hidden:hidden', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function RowHeader({ className, ...props }: React.ComponentProps<typeof WaterfallRowHeader>) {
  return <WaterfallRowHeader className={(state) => cn(focusClass, 'flex w-40 max-w-[45%] shrink-0 items-center gap-1 self-stretch overflow-hidden rounded [padding-inline-start:calc((var(--waterfall-level,1)-1)*0.75rem)] [&:not([data-branch])]:[padding-inline-start:calc((var(--waterfall-level,1)-1)*0.75rem+1.25rem)]', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function Indicator({ className, children, ...props }: React.ComponentProps<typeof WaterfallIndicator>) {
  return <WaterfallIndicator className={(state) => cn('inline-flex size-4 shrink-0 items-center justify-center text-text-sub-600 transition-transform rtl:rotate-180 data-expanded:rotate-90 rtl:data-expanded:rotate-90 motion-reduce:transition-none', typeof className === 'function' ? className(state) : className)} {...props}>{children ?? <RiArrowRightSLine aria-hidden="true" className="size-4" />}</WaterfallIndicator>;
}

function Cell({ className, ...props }: React.ComponentProps<typeof WaterfallCell>) {
  return <WaterfallCell className={(state) => cn(focusClass, 'w-16 shrink-0 self-stretch content-center rounded text-paragraph-xs tabular-nums text-text-sub-600', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function Bar({ className, ...props }: React.ComponentProps<typeof WaterfallBar>) {
  return <WaterfallBar className={(state) => cn(focusClass, 'relative min-w-0 flex-1 self-stretch rounded before:absolute before:inset-y-2.5 before:start-(--waterfall-start) before:w-(--waterfall-size) before:rounded before:bg-primary-base before:opacity-60 before:content-[\'\'] data-selected:before:opacity-100', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function Items({ items }: { items: WaterfallData }) {
  return items.map((item) => <Fragment key={item.value}><Row value={item.value}><RowHeader>{item.children?.length ? <Indicator /> : null}<span className="truncate">{item.label}</span></RowHeader><Bar /></Row>{item.children && <Items items={item.children} />}</Fragment>);
}

export { Root, HeaderRow, ColumnHeader, Axis, Tick, Mark, Row, RowHeader, Indicator, Cell, Bar, Items };
export { createWaterfallController, visibleWaterfallRows } from '@ui-sdk/react/waterfall';
export type { WaterfallProps, WaterfallData, WaterfallDataItem, WaterfallDataRow, WaterfallController, WaterfallBarLabelDetails, WaterfallRowState } from '@ui-sdk/react/waterfall';
