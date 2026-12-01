'use client';

import { useMemo } from 'react';
import { Tree, TreeGroup, TreeItem, TreeItemCheckbox, TreeItemIndicator, TreeItemLabel, treeFromPaths, type TreeItemData, type TreeMode } from '@ui-sdk/react/tree';
import { RiArrowRightSLine, RiCheckLine, RiSubtractLine } from '@remixicon/react';
import { cn } from '@coreui/utils/cn';

function Root<Mode extends TreeMode = 'single'>({ className, children, items, paths, ...props }: React.ComponentProps<typeof Tree<Mode>>) {
  const data = useMemo(() => items ?? (paths ? treeFromPaths(paths) : undefined), [items, paths]);
  return <Tree<Mode> items={items} paths={paths} className={(state) => cn('w-full min-w-0 text-paragraph-sm text-text-strong-950 outline-none', typeof className === 'function' ? className(state) : className)} {...props}>
    {children ?? ((state) => data ? <Items items={data} checkable={state.checkable} /> : null)}
  </Tree>;
}

function Item({ className, ...props }: React.ComponentProps<typeof TreeItem>) {
  return <TreeItem className={(state) => cn('min-w-0 outline-none [&:focus-visible>[data-slot=tree-label]]:ring-2 [&:focus-visible>[data-slot=tree-label]]:ring-inset [&:focus-visible>[data-slot=tree-label]]:ring-primary-base', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function ItemLabel({ className, ...props }: React.ComponentProps<typeof TreeItemLabel>) {
  return <TreeItemLabel className={(state) => cn('flex min-h-9 min-w-0 cursor-pointer items-center gap-2 rounded-lg py-1.5 pe-2 [padding-inline-start:calc((var(--tree-level,1)-1)*1rem+0.5rem)] hover:bg-bg-weak-50 data-selected:bg-primary-alpha-10 data-selected:text-primary-base data-current:font-semibold data-disabled:cursor-not-allowed data-disabled:text-text-disabled-300 data-disabled:hover:bg-transparent data-pending:cursor-progress data-loading:cursor-progress', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function ItemIndicator({ className, children, ...props }: React.ComponentProps<typeof TreeItemIndicator>) {
  return <TreeItemIndicator className={(state) => cn('inline-flex size-4 shrink-0 items-center justify-center rounded text-text-sub-600 transition-transform duration-150 rtl:rotate-180 data-expanded:rotate-90 rtl:data-expanded:rotate-90 motion-reduce:transition-none data-loading:animate-pulse motion-reduce:animate-none', typeof className === 'function' ? className(state) : className)} {...props}>{children ?? <RiArrowRightSLine aria-hidden="true" className="size-4" />}</TreeItemIndicator>;
}

function ItemCheckbox({ className, children, ...props }: React.ComponentProps<typeof TreeItemCheckbox>) {
  return <TreeItemCheckbox className={(state) => cn('inline-flex size-4 shrink-0 items-center justify-center rounded border border-stroke-soft-200 bg-bg-white-0 text-static-white data-checked:border-primary-base data-checked:bg-primary-base data-indeterminate:border-primary-base data-indeterminate:bg-primary-base', typeof className === 'function' ? className(state) : className)} {...props}>{children ?? ((state) => state.checked === 'indeterminate' ? <RiSubtractLine aria-hidden="true" className="size-3" /> : state.checked ? <RiCheckLine aria-hidden="true" className="size-3" /> : null)}</TreeItemCheckbox>;
}

function Group({ className, ...props }: React.ComponentProps<typeof TreeGroup>) {
  return <TreeGroup className={(state) => cn('h-(--tree-group-height) overflow-hidden transition-[height] duration-150 motion-reduce:transition-none', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function Items({ items, checkable = false }: { items: TreeItemData[]; checkable?: boolean }) {
  return items.map((item) => <Item key={item.value} value={item.value} branch={item.children !== undefined} disabled={item.disabled} label={item.label}>
    <ItemLabel render={item.href ? <a href={item.href} /> : undefined}>
      <span aria-hidden="true" className="inline-flex size-4 shrink-0">{item.children !== undefined && <ItemIndicator />}</span>
      {checkable && <ItemCheckbox />}
      <span className="min-w-0 truncate">{item.label}</span>
    </ItemLabel>
    {item.children !== undefined && <Group><Items items={item.children} checkable={checkable} /></Group>}
  </Item>);
}

export { Root, Item, ItemLabel, ItemIndicator, ItemCheckbox, Group, Items };
export { createTreeController, treeFromPaths, visibleTreeRows, treeCheckedStates, toggleTreeChecked } from '@ui-sdk/react/tree';
export type { TreeItemData, TreeMode, TreeController, TreeCheckStrategy } from '@ui-sdk/react/tree';
