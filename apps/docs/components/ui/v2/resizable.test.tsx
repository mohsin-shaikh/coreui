import { createRef, useState } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test, vi } from 'vitest';

import ResizableDemo from '@/components/demos/v2/resizable-demo';
import * as Button from '@/components/ui/v2/button';
import * as Resizable from '@/components/ui/v2/resizable';

const agent = createAgent();
const handle = (name = 'Resize files pane') => screen.getByRole<HTMLElement>('separator', { name });
const size = (name?: string) => Number(handle(name).getAttribute('aria-valuenow'));
const controlledPanel = (divider: HTMLElement) => document.getElementById(divider.getAttribute('aria-controls')!)!;

test('demo handles have names, directions, ranges, panel references, and decorative grips', async () => {
  render(<ResizableDemo />);
  expect(screen.getAllByRole('separator')).toHaveLength(2);
  await waitFor(() => expect(size()).toBe(30)); expect(size('Resize editor pane')).toBe(65);
  expect(handle().getAttribute('aria-orientation')).toBe('vertical');
  expect(handle('Resize editor pane').getAttribute('aria-orientation')).toBe('horizontal');
  expect(handle().getAttribute('data-orientation')).toBe('horizontal');
  expect(handle('Resize editor pane').getAttribute('data-orientation')).toBe('vertical');
  expect(handle().getAttribute('aria-valuemax')).toBe('60');
  for (const divider of screen.getAllByRole('separator')) {
    expect(divider.tabIndex).toBe(0);
    expect(divider.hasAttribute('aria-disabled')).toBe(false);
    expect(controlledPanel(divider).getAttribute('data-slot')).toBe('resizable-panel');
    expect(divider.querySelector('span')?.getAttribute('aria-hidden')).toBe('true');
    expect(divider.querySelector('svg')?.getAttribute('aria-hidden')).toBe('true');
  }
  expect(controlledPanel(handle()).textContent).toContain('Files');
  expect(controlledPanel(handle('Resize editor pane')).textContent).toContain('Editor');
});

test('horizontal arrows, large steps, bounds, and Enter collapse and restore the demo files pane', async () => {
  const user = userEvent.setup();
  render(<ResizableDemo />);
  await user.tab(); expect(document.activeElement).toBe(handle());
  await user.keyboard('{ArrowRight}'); expect(size()).toBe(35);
  await user.keyboard('{ArrowLeft}'); expect(size()).toBe(30);
  await user.keyboard('{Shift>}{ArrowRight}{/Shift}'); expect(size()).toBe(40);
  await user.keyboard('{ArrowUp}{ArrowDown}'); expect(size()).toBe(40);
  await user.keyboard('{Enter}'); expect(size()).toBe(0);
  expect(controlledPanel(handle()).hasAttribute('data-collapsed')).toBe(true);
  await user.keyboard('{Enter}'); expect(size()).toBe(40);
  expect(controlledPanel(handle()).hasAttribute('data-collapsed')).toBe(false);
  await user.keyboard('{End}{ArrowRight}'); expect(size()).toBe(60);
  await user.keyboard('{Home}'); expect(size()).toBe(0);
  expect(document.activeElement).toBe(handle());
});

test('nested vertical handle resizes independently with vertical keys and keeps its bounds', async () => {
  const user = userEvent.setup();
  render(<ResizableDemo />);
  await user.tab(); await user.tab();
  expect(document.activeElement).toBe(handle('Resize editor pane'));
  await user.keyboard('{ArrowDown}'); expect(size('Resize editor pane')).toBe(70);
  await user.keyboard('{ArrowUp}'); expect(size('Resize editor pane')).toBe(65);
  await user.keyboard('{Shift>}{ArrowUp}{/Shift}'); expect(size('Resize editor pane')).toBe(55);
  await user.keyboard('{End}'); expect(size('Resize editor pane')).toBe(80);
  await user.keyboard('{Home}'); expect(size('Resize editor pane')).toBe(30);
  await user.keyboard('{ArrowLeft}{ArrowRight}'); expect(size('Resize editor pane')).toBe(30);
  expect(size()).toBe(30);
});

test('double-click collapses and restores a panel and collapsed content leaves accessible navigation', async () => {
  const user = userEvent.setup();
  render(<Resizable.Root><Resizable.Panel defaultSize={30} minSize={20} collapsible><Button.Root>Panel action</Button.Root></Resizable.Panel><Resizable.Handle aria-label="Resize collapsible pane" /><Resizable.Panel defaultSize={70} minSize={20}>Main area</Resizable.Panel></Resizable.Root>);
  const divider = handle('Resize collapsible pane');
  await user.dblClick(divider);
  expect(Number(divider.getAttribute('aria-valuenow'))).toBe(0);
  expect(controlledPanel(divider).hasAttribute('inert')).toBe(true);
  await user.dblClick(divider);
  expect(Number(divider.getAttribute('aria-valuenow'))).toBe(30);
  expect(screen.getByRole('button', { name: 'Panel action' })).toBeTruthy();
});

test('horizontal keys follow right-to-left layout', async () => {
  const user = userEvent.setup();
  render(<div dir="rtl"><Resizable.Root><Resizable.Panel defaultSize={30} minSize={20}>First</Resizable.Panel><Resizable.Handle aria-label="RTL divider" /><Resizable.Panel defaultSize={70} minSize={20}>Second</Resizable.Panel></Resizable.Root></div>);
  await user.tab(); await user.keyboard('{ArrowLeft}');
  expect(size('RTL divider')).toBe(31);
  await user.keyboard('{ArrowRight}'); expect(size('RTL divider')).toBe(30);
});

test('panel minimum and maximum constrain the handle independently of its neighbour', async () => {
  const user = userEvent.setup();
  render(<Resizable.Root><Resizable.Panel defaultSize={40} minSize={25} maxSize={55}>First</Resizable.Panel><Resizable.Handle aria-label="Bounded divider" /><Resizable.Panel defaultSize={60} minSize={10} maxSize={90}>Second</Resizable.Panel></Resizable.Root>);
  await user.tab(); await user.keyboard('{Home}'); expect(size('Bounded divider')).toBe(25);
  await user.keyboard('{End}'); expect(size('Bounded divider')).toBe(55);
});

test.each(['group', 'handle'] as const)('disabled %s removes the handle tab stop and ignores resize keys', async (disabled) => {
  const user = userEvent.setup();
  render(<Resizable.Root disabled={disabled === 'group'}><Resizable.Panel defaultSize={30}>First</Resizable.Panel><Resizable.Handle disabled={disabled === 'handle'} aria-label="Disabled divider" /><Resizable.Panel defaultSize={70}>Second</Resizable.Panel></Resizable.Root>);
  const divider = handle('Disabled divider');
  expect(divider.tabIndex).toBe(-1);
  expect(divider.getAttribute('aria-disabled')).toBe('true');
  await user.click(divider); await user.keyboard('{ArrowRight}{Enter}');
  expect(size('Disabled divider')).toBe(30);
});

test('controlled layout and controller methods respect cancellation and report application changes', async () => {
  const controller = Resizable.createResizableController(); const changed = vi.fn(); const committed = vi.fn();
  function Controlled() {
    const [layout, setLayout] = useState([30, 70]);
    return <Resizable.Root controller={controller} layout={layout} onLayoutChange={(next, details) => { changed(next, details); if (next[0] > 60) details.cancel(); else setLayout(next); }} onLayoutCommit={committed}>
      <Resizable.Panel id="controlled-files" defaultSize={30} minSize={20} collapsible>Files</Resizable.Panel><Resizable.Handle aria-label="Controlled divider" /><Resizable.Panel defaultSize={70} minSize={20}>Editor</Resizable.Panel>
    </Resizable.Root>;
  }
  render(<Controlled />);
  await act(async () => { expect(controller.setLayout([80, 20])).toBe(false); });
  expect(controller.getLayout()).toEqual([30, 70]);
  await act(async () => { controller.resize('controlled-files', 50); });
  expect(controller.getLayout()).toEqual([50, 50]);
  expect(size('Controlled divider')).toBe(50);
  await act(async () => { controller.collapse('controlled-files'); });
  expect(controller.isCollapsed(0)).toBe(true);
  expect(size('Controlled divider')).toBe(0);
  await act(async () => { controller.expand(0); });
  expect(controller.getLayout()).toEqual([50, 50]);
  expect(changed.mock.calls.at(-1)?.[1].reason).toBe('imperative');
  expect(committed).toHaveBeenCalled();
});

test('custom storage restores a committed layout when stable panel IDs remount', async () => {
  const user = userEvent.setup(); const saved = new Map<string, string>();
  const storage: Resizable.ResizableStorage = { getItem: (key) => saved.get(key) ?? null, setItem: (key, value) => { saved.set(key, value); } };
  function Saved() {
    return <Resizable.Root autoSaveId="test-resizable-layout" storage={storage} step={5}><Resizable.Panel id="saved-files" defaultSize={30} minSize={20}>Files</Resizable.Panel><Resizable.Handle aria-label="Saved divider" /><Resizable.Panel id="saved-editor" defaultSize={70} minSize={20}>Editor</Resizable.Panel></Resizable.Root>;
  }
  const view = render(<Saved />);
  await user.tab(); await user.keyboard('{ArrowRight}');
  expect(size('Saved divider')).toBe(35);
  expect(saved.size).toBeGreaterThan(0);
  view.unmount(); render(<Saved />);
  await waitFor(() => expect(size('Saved divider')).toBe(35));
});

test('refs, render elements, state classes, and custom grip children reach each styled part', async () => {
  const user = userEvent.setup(); const root = createRef<HTMLDivElement>(); const panel = createRef<HTMLElement>(); const divider = createRef<HTMLDivElement>();
  render(<Resizable.Root ref={root} className={() => 'custom-root'}><Resizable.Panel defaultSize={40} minSize={20} render={<aside ref={panel} />} className={(state) => state.size === 40 ? 'custom-panel' : 'resized-panel'}>Custom pane</Resizable.Panel><Resizable.Handle ref={divider} aria-label="Custom divider" className={() => 'custom-handle'}>{(state) => state.dragging ? 'Dragging' : 'Grip'}</Resizable.Handle><Resizable.Panel defaultSize={60}>Other pane</Resizable.Panel></Resizable.Root>);
  expect(root.current?.classList.contains('custom-root')).toBe(true);
  expect(panel.current?.tagName).toBe('ASIDE'); await waitFor(() => expect(panel.current?.classList.contains('custom-panel')).toBe(true));
  expect(divider.current?.classList.contains('custom-handle')).toBe(true); expect(divider.current?.textContent).toBe('Grip');
  await user.tab(); await user.keyboard('{ArrowRight}');
  expect(panel.current?.classList.contains('resized-panel')).toBe(true);
});

test('server markup preserves panel defaults, named handles, and nested orientations', () => {
  const host = document.createElement('div'); host.innerHTML = renderToStaticMarkup(<ResizableDemo />);
  const panels = [...host.querySelectorAll<HTMLElement>('[data-slot="resizable-panel"]')];
  expect(panels).toHaveLength(4);
  expect(panels.map((panel) => Number(panel.style.flex.match(/,\s*([\d.]+)%/)?.[1]))).toEqual([30, 70, 65, 35]);
  const dividers = [...host.querySelectorAll('[role="separator"]')];
  expect(dividers.map((divider) => divider.getAttribute('aria-label'))).toEqual(['Resize files pane', 'Resize editor pane']);
  expect(dividers.map((divider) => divider.getAttribute('data-orientation'))).toEqual(['horizontal', 'vertical']);
});

test('agents find both groups, resize their layouts, and collapse and restore the files panel', async () => {
  render(<ResizableDemo />);
  const entries = agent.snapshot().filter((entry) => !entry.offPage && entry.component !== 'more' && entry.component !== 'closed');
  for (const entry of entries) expect(entry.label, `${entry.component} ${entry.ref} has no name`).toBeTruthy();
  const labels = entries.map((entry) => entry.label);
  for (const label of ['Code workspace', 'Editor panes']) expect(labels).toContain(label);
  const resized = await agent.act({ steps: [
    { ref: 'Code workspace', action: 'setLayout', args: [[40, 60]] },
    { ref: 'Editor panes', action: 'setLayout', args: [[50, 50]] },
  ] });
  expect(resized.ok, resized.error?.message).toBe(true);
  expect(size()).toBe(40); expect(size('Resize editor pane')).toBe(50);
  const collapsed = await agent.act({ steps: [{ ref: 'Code workspace', action: 'collapse', args: [0] }] });
  expect(collapsed.ok, collapsed.error?.message).toBe(true); expect(size()).toBe(0);
  const expanded = await agent.act({ steps: [{ ref: 'Code workspace', action: 'expand', args: [0] }] });
  expect(expanded.ok, expanded.error?.message).toBe(true); expect(size()).toBe(40);
});
