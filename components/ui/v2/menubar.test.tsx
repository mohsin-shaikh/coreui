import { createRef, useState } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { act, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test, vi } from 'vitest';

import MenubarDemo from '@/components/demos/v2/menubar-demo';
import * as Button from '@/components/ui/v2/button';
import * as Menubar from '@/components/ui/v2/menubar';

const agent = createAgent();
const bar = () => screen.getByRole('menubar', { name: 'Document editor' });
const trigger = (name: string) => within(bar()).getByRole<HTMLButtonElement>('menuitem', { name });
const item = (name: string) => screen.getByRole('menuitem', { name });
const result = () => screen.getByRole('status', { name: 'Editor action' }).textContent;
const summary = (ruler: string, count: string, appearance: string) => screen.getByText(`Ruler: ${ruler} · Word count: ${count} · Appearance: ${appearance}`);

test('demo has a named menubar, one tab stop, closed menu triggers, and discoverable disabled sharing', async () => {
  const user = userEvent.setup();
  render(<MenubarDemo />);
  expect(within(bar()).getAllByRole('menuitem').map((item) => item.textContent)).toEqual(['File', 'Edit', 'View', 'Share']);
  expect(within(bar()).getAllByRole('menuitem').filter((item) => item.tabIndex === 0)).toEqual([trigger('File')]);
  for (const name of ['File', 'Edit', 'View', 'Share']) {
    expect(trigger(name).type).toBe('button');
    expect(trigger(name).getAttribute('aria-haspopup')).toBe('menu');
    expect(trigger(name).getAttribute('aria-expanded')).toBe('false');
  }
  expect(trigger('File').hasAttribute('aria-disabled')).toBe(false);
  expect(trigger('Share').getAttribute('aria-disabled')).toBe('true');
  expect(trigger('Share').disabled).toBe(false);
  expect(screen.queryByRole('menu')).toBeNull();
  expect(summary('Off', 'On', 'System')).toBeTruthy();
  await user.tab();
  expect(document.activeElement).toBe(trigger('File'));
});

test('arrows move both ways between triggers, Home and End work, and Enter and Space open menus with focus restored on Escape', async () => {
  const user = userEvent.setup();
  render(<MenubarDemo />);
  await user.tab();
  await user.keyboard('{ArrowRight}');
  expect(document.activeElement).toBe(trigger('Edit'));
  await user.keyboard('{ArrowLeft}{End}');
  expect(document.activeElement).toBe(trigger('Share'));
  await user.keyboard('{Enter}');
  expect(screen.queryByRole('menu')).toBeNull();
  await user.keyboard('{Home}{Enter}');
  await waitFor(() => expect(document.activeElement).toBe(item('New document')));
  expect(bar().hasAttribute('data-open')).toBe(true);
  await user.keyboard('{Escape}');
  expect(document.activeElement).toBe(trigger('File'));
  expect(screen.queryByRole('menu')).toBeNull();
  await user.keyboard(' ');
  await waitFor(() => expect(document.activeElement).toBe(item('New document')));
  await user.keyboard('{Escape}');
  expect(document.activeElement).toBe(trigger('File'));
});

test('open menus switch with arrows and Tab leaves the menubar after closing the active menu', async () => {
  const user = userEvent.setup();
  render(<><MenubarDemo /><Button.Root>After editor</Button.Root></>);
  await user.tab();
  await user.keyboard('{ArrowDown}');
  await waitFor(() => expect(document.activeElement).toBe(item('New document')));
  await user.keyboard('{ArrowRight}');
  await waitFor(() => expect(document.activeElement).toBe(item('Undo edit')));
  expect(trigger('Edit').getAttribute('aria-expanded')).toBe('true');
  expect(trigger('File').getAttribute('aria-expanded')).toBe('false');
  await user.keyboard('{ArrowLeft}');
  await waitFor(() => expect(document.activeElement).toBe(item('New document')));
  await user.keyboard('{Tab}');
  expect(screen.queryByRole('menu')).toBeNull();
  expect(document.activeElement).toBe(screen.getByRole('button', { name: 'After editor' }));
  await user.tab({ shift: true });
  expect(document.activeElement).toBe(trigger('File'));
});

test('pointer actions run, disabled items cannot run, menus close after actions, and shortcuts retain their hints', async () => {
  const user = userEvent.setup();
  render(<MenubarDemo />);
  await user.click(trigger('File'));
  expect(item('Print document').getAttribute('aria-disabled')).toBe('true');
  await user.click(item('Print document'));
  expect(result()).toBe('No action run yet.');
  expect(screen.getByRole('menu')).toBeTruthy();
  for (const label of ['New document', 'Open document']) {
    await user.click(item(label));
    expect(result()).toBe('Ran ' + label + '.');
    expect(screen.queryByRole('menu')).toBeNull();
    expect(document.activeElement).toBe(trigger('File'));
    await user.click(trigger('File'));
  }
  await user.keyboard('{Escape}');
  await user.click(trigger('Edit'));
  expect(item('Undo edit').getAttribute('aria-disabled')).toBe('true');
  await user.click(item('Undo edit'));
  expect(result()).toBe('Ran Open document.');
  expect(item('Copy selection').getAttribute('aria-keyshortcuts')?.toLowerCase()).toContain('shift');
  expect(item('Copy selection').querySelector('[data-slot="menu-shortcut"]')?.textContent).toMatch(/C/i);
  await user.keyboard('{Control>}{Shift>}c{/Shift}{/Control}');
  expect(result()).toBe('Ran Copy selection.');
  await user.click(item('Copy selection'));
  expect(screen.queryByRole('menu')).toBeNull();
  await user.click(trigger('Edit'));
  await user.click(item('Find text'));
  expect(result()).toBe('Ran Find text.');
  await user.keyboard('{Control>}{Shift>}c{/Shift}{/Control}');
  expect(result()).toBe('Ran Copy selection.');
  expect(screen.queryByRole('menu')).toBeNull();
});

test('submenus open and close with arrows and both export actions reach the parent menu callback', async () => {
  const user = userEvent.setup();
  render(<MenubarDemo />);
  await user.tab();
  await user.keyboard('{ArrowDown}{ArrowDown}{ArrowDown}{ArrowRight}');
  await waitFor(() => expect(document.activeElement).toBe(item('PDF')));
  expect(item('Export document').querySelector('svg')?.getAttribute('aria-hidden')).toBe('true');
  await user.keyboard('{ArrowLeft}');
  expect(document.activeElement).toBe(item('Export document'));
  expect(screen.getAllByRole('menu')).toHaveLength(1);
  await user.keyboard('{ArrowRight}{Enter}');
  expect(result()).toBe('Ran Export PDF.');
  expect(screen.queryByRole('menu')).toBeNull();
  expect(document.activeElement).toBe(trigger('File'));
  await user.click(trigger('File'));
  await user.click(item('Export document'));
  await user.click(await screen.findByRole('menuitem', { name: 'Markdown' }));
  expect(result()).toBe('Ran Export Markdown.');
  expect(document.activeElement).toBe(trigger('File'));
});

test('pointing at another trigger switches an open menu while disabled triggers close it without opening', async () => {
  const user = userEvent.setup();
  render(<MenubarDemo />);
  await user.hover(trigger('Edit'));
  expect(screen.queryByRole('menu')).toBeNull();
  await user.click(trigger('File'));
  await user.hover(trigger('Edit'));
  await screen.findByRole('menuitem', { name: 'Copy selection' });
  expect(trigger('File').getAttribute('aria-expanded')).toBe('false');
  await user.hover(trigger('Share'));
  await waitFor(() => expect(screen.queryByRole('menu')).toBeNull());
  await user.click(trigger('Share'));
  expect(screen.queryByRole('menu')).toBeNull();
});

test('checkbox and radio settings stay open, update application state, and show checked indicators', async () => {
  const user = userEvent.setup();
  render(<MenubarDemo />);
  await user.click(trigger('View'));
  const ruler = screen.getByRole('menuitemcheckbox', { name: 'Show ruler' });
  const count = screen.getByRole('menuitemcheckbox', { name: 'Show word count' });
  expect(ruler.getAttribute('aria-checked')).toBe('false');
  expect(count.getAttribute('aria-checked')).toBe('true');
  await user.click(ruler);
  expect(ruler.getAttribute('aria-checked')).toBe('true');
  expect(ruler.querySelector('[data-slot="menu-item-indicator"][data-checked] svg')?.getAttribute('aria-hidden')).toBe('true');
  await user.keyboard(' ');
  expect(ruler.getAttribute('aria-checked')).toBe('false');
  await user.click(count);
  expect(count.getAttribute('aria-checked')).toBe('false');
  await user.keyboard('{Enter}');
  expect(count.getAttribute('aria-checked')).toBe('true');
  expect(summary('Off', 'On', 'System')).toBeTruthy();
  expect(screen.getByRole('group', { name: 'Appearance' })).toBeTruthy();
  for (const value of ['Light', 'Dark', 'System']) {
    const radio = screen.getByRole('menuitemradio', { name: value });
    await user.click(radio);
    expect(radio.getAttribute('aria-checked')).toBe('true');
    expect(screen.getAllByRole('menuitemradio').filter((item) => item.getAttribute('aria-checked') === 'true')).toEqual([radio]);
    expect(summary('Off', 'On', value)).toBeTruthy();
  }
  expect(screen.getByRole('menu')).toBeTruthy();
  await user.keyboard('{Escape}');
  expect(document.activeElement).toBe(trigger('View'));
});

test.each([
  { dir: 'ltr', orientation: 'horizontal', next: '{ArrowRight}', previous: '{ArrowLeft}' },
  { dir: 'rtl', orientation: 'horizontal', next: '{ArrowLeft}', previous: '{ArrowRight}' },
  { dir: 'ltr', orientation: 'vertical', next: '{ArrowDown}', previous: '{ArrowUp}' },
] as const)('$dir $orientation navigation follows the page direction and orientation without wrapping when loop is false', async ({ dir, orientation, next, previous }) => {
  const user = userEvent.setup();
  render(<div dir={dir}><Menubar.Root aria-label="Directional menus" orientation={orientation} loop={false}>
    {['First', 'Second'].map((label) => <Menubar.Menu key={label}><Menubar.Trigger>{label}</Menubar.Trigger><Menubar.Content><Menubar.Item>{label} action</Menubar.Item></Menubar.Content></Menubar.Menu>)}
  </Menubar.Root></div>);
  const first = screen.getByRole('menuitem', { name: 'First' }); const second = screen.getByRole('menuitem', { name: 'Second' });
  expect(screen.getByRole('menubar').getAttribute('data-orientation')).toBe(orientation);
  await user.tab(); await user.keyboard(next);
  expect(document.activeElement).toBe(second);
  await user.keyboard(next);
  expect(document.activeElement).toBe(second);
  await user.keyboard(previous);
  expect(document.activeElement).toBe(first);
});

test('a disabled bar preserves a discoverable tab stop and prevents every menu from opening', async () => {
  const user = userEvent.setup();
  render(<Menubar.Root aria-label="Unavailable menus" disabled>{['First', 'Second'].map((label) => <Menubar.Menu key={label}><Menubar.Trigger>{label}</Menubar.Trigger><Menubar.Content><Menubar.Item>Unavailable action</Menubar.Item></Menubar.Content></Menubar.Menu>)}</Menubar.Root>);
  const triggers = within(screen.getByRole('menubar')).getAllByRole<HTMLButtonElement>('menuitem');
  expect(triggers.filter((item) => item.tabIndex === 0)).toHaveLength(1);
  for (const item of triggers) { expect(item.disabled).toBe(false); expect(item.getAttribute('aria-disabled')).toBe('true'); await user.click(item); }
  expect(screen.queryByRole('menu')).toBeNull();
  await user.keyboard('{ArrowDown}{Enter}');
  expect(screen.queryByRole('menu')).toBeNull();
});

test('bar and menu controllers preserve controlled callbacks, cancellation, focus, and active-menu state', async () => {
  const controller = Menubar.createMenubarController(); const menu = Menubar.createMenuController(); const changed = vi.fn();
  let refuseClose = true;
  function Controlled() {
    const [open, setOpen] = useState(false);
    return <Menubar.Root aria-label="Controlled menus" controller={controller}><Menubar.Menu controller={menu} open={open} onOpenChange={(next, details) => { changed(next, details); if (!next && refuseClose) details.cancel(); else setOpen(next); }}><Menubar.Trigger>Controlled file</Menubar.Trigger><Menubar.Content><Menubar.Item>Controlled action</Menubar.Item></Menubar.Content></Menubar.Menu></Menubar.Root>;
  }
  render(<Controlled />);
  await act(async () => { controller.focus(); });
  expect(document.activeElement).toBe(screen.getByRole('menuitem', { name: 'Controlled file' }));
  await act(async () => { menu.setOpen(true); });
  expect(controller.isOpen()).toBe(true);
  await act(async () => { expect(controller.close()).toBe(false); });
  expect(controller.isOpen()).toBe(true);
  refuseClose = false;
  await act(async () => { expect(controller.close()).toBe(true); });
  expect(controller.isOpen()).toBe(false);
  expect(screen.queryByRole('menu')).toBeNull();
  expect(changed.mock.calls.at(-1)?.[0]).toBe(false);
});

test('refs, custom elements, render children, state classes, and custom indicators reach the styled parts', async () => {
  const user = userEvent.setup();
  const root = createRef<HTMLDivElement>(); const heading = createRef<HTMLDivElement>(); const separator = createRef<HTMLDivElement>(); const radio = createRef<HTMLDivElement>(); const content = createRef<HTMLElement>(); const option = createRef<HTMLElement>();
  render(<Menubar.Root ref={root} className={(state) => state.open ? 'open-bar' : 'closed-bar'}><Menubar.Menu><Menubar.Trigger className={(state) => state.open ? 'open-trigger' : 'closed-trigger'}>Custom file</Menubar.Trigger>
    <Menubar.Content render={<aside ref={content} />} className={() => 'custom-content'}>
      <Menubar.Item render={<section ref={option} />} className={() => 'custom-item'}>Custom action<Menubar.Shortcut className={() => 'custom-shortcut'}>Custom keys</Menubar.Shortcut></Menubar.Item>
      <Menubar.CheckboxItem value="custom-setting" defaultChecked className={() => 'custom-checkbox'}><Menubar.ItemIndicator className={() => 'custom-indicator'}>Selected</Menubar.ItemIndicator>Custom setting</Menubar.CheckboxItem>
      <Menubar.RadioGroup<'one' | 'two'> defaultValue="one" ref={radio} className={() => 'custom-radio-group'}><Menubar.GroupLabel ref={heading} className={() => 'custom-heading'}>Custom choice</Menubar.GroupLabel><Menubar.RadioItem value="one" className={() => 'custom-radio-item'}>One</Menubar.RadioItem></Menubar.RadioGroup>
      <Menubar.Separator ref={separator} className={() => 'custom-separator'} />
      <Menubar.Sub><Menubar.SubTrigger className={(state) => state.open ? 'open-sub' : 'closed-sub'}>{(state) => state.open ? 'Submenu opened' : 'Submenu closed'}</Menubar.SubTrigger><Menubar.SubContent className={() => 'custom-sub-content'}><Menubar.Item>Nested action</Menubar.Item></Menubar.SubContent></Menubar.Sub>
    </Menubar.Content>
  </Menubar.Menu></Menubar.Root>);
  expect(root.current?.classList.contains('closed-bar')).toBe(true);
  await user.click(screen.getByRole('menuitem', { name: 'Custom file' }));
  expect(root.current?.classList.contains('open-bar')).toBe(true);
  expect(screen.getByRole('menuitem', { name: 'Custom file' }).classList.contains('open-trigger')).toBe(true);
  expect(content.current?.tagName).toBe('ASIDE'); expect(content.current?.classList.contains('custom-content')).toBe(true);
  expect(option.current?.tagName).toBe('SECTION'); expect(option.current?.classList.contains('custom-item')).toBe(true);
  for (const name of ['custom-checkbox', 'custom-indicator', 'custom-shortcut', 'custom-radio-item']) expect(document.querySelector('.' + name)).toBeTruthy();
  expect(radio.current?.classList.contains('custom-radio-group')).toBe(true);
  expect(heading.current?.classList.contains('custom-heading')).toBe(true);
  expect(separator.current?.classList.contains('custom-separator')).toBe(true);
  await user.click(item('Submenu closed'));
  await screen.findByRole('menuitem', { name: 'Nested action' });
  expect(item('Submenu opened').classList.contains('open-sub')).toBe(true);
  expect(document.querySelector('.custom-sub-content')).toBeTruthy();
});

test('server markup starts with four closed native triggers and one tab stop', () => {
  const host = document.createElement('div'); host.innerHTML = renderToStaticMarkup(<MenubarDemo />);
  const triggers = [...host.querySelectorAll<HTMLButtonElement>('[role="menubar"] [role="menuitem"]')];
  expect(triggers).toHaveLength(4);
  expect(triggers.every((item) => item.tagName === 'BUTTON' && item.getAttribute('aria-expanded') === 'false')).toBe(true);
  expect(triggers.filter((item) => item.tabIndex === 0)).toHaveLength(1);
  expect(triggers[3].getAttribute('aria-disabled')).toBe('true');
  expect(host.querySelector('[role="menu"]')).toBeNull();
});

test('agents find the bar and menus, run a command, and update both checkbox settings and the appearance', async () => {
  render(<MenubarDemo />);
  const entries = agent.snapshot().filter((entry) => !entry.offPage && entry.component !== 'more' && entry.component !== 'closed');
  for (const entry of entries) expect(entry.label, `${entry.component} ${entry.ref} has no name`).toBeTruthy();
  const labels = entries.map((entry) => entry.label);
  for (const label of ['Document editor', 'File', 'Edit', 'View', 'Share']) expect(labels).toContain(label);
  const ran = await agent.act({ steps: [{ ref: 'File', action: 'press', args: ['New document'] }] });
  expect(ran.ok, ran.error?.message).toBe(true);
  expect(result()).toBe('Ran New document.');
  const settings = await agent.act({ steps: [
    { ref: 'View', action: 'press', args: ['Show ruler'] },
    { ref: 'View', action: 'press', args: ['Show word count'] },
    { ref: 'View', action: 'press', args: ['Dark'] },
  ] });
  expect(settings.ok, settings.error?.message).toBe(true);
  expect(summary('On', 'Off', 'Dark')).toBeTruthy();
  const settingsEntries = agent.snapshot().filter((entry) => !entry.offPage && entry.component !== 'more' && entry.component !== 'closed');
  for (const entry of settingsEntries) expect(entry.label, `${entry.component} ${entry.ref} has no name`).toBeTruthy();
  expect(await agent.act({ steps: [{ ref: 'View', action: 'setOpen', args: [false] }] })).toMatchObject({ ok: true });
  expect(screen.queryByRole('menu')).toBeNull();
});
