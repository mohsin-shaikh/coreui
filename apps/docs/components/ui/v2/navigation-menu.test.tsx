import { createRef, useState } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test, vi } from 'vitest';

import NavigationMenuDemo from '@/components/demos/v2/navigation-menu-demo';
import * as NavigationMenu from '@/components/ui/v2/navigation-menu';

const agent = createAgent();

test('demo exposes disclosure navigation, a current link, named triggers, and a disabled item', async () => {
  const user = userEvent.setup(); render(<NavigationMenuDemo />);
  expect(screen.getByRole('navigation', { name: 'CoreUI documentation' })).toBeTruthy();
  const overview = screen.getByRole('link', { name: 'Overview' }); expect(overview.getAttribute('href')).toBe('/docs/v2/ui/navigation-menu'); expect(overview.getAttribute('aria-current')).toBe('page');
  const guides = screen.getByRole('button', { name: 'Guides' }); expect(guides.getAttribute('aria-expanded')).toBe('false'); expect(guides.getAttribute('role')).not.toBe('menuitem');
  expect(screen.getByRole<HTMLButtonElement>('button', { name: 'Resources' }).disabled).toBe(true);
  await user.click(guides); const link = await screen.findByRole('link', { name: 'V2 introduction' }); expect(guides.getAttribute('aria-expanded')).toBe('true'); expect(link.getAttribute('href')).toBe('/docs/v2/introduction');
  expect(document.getElementById(guides.getAttribute('aria-controls')!)?.contains(link)).toBe(true);
  expect(document.querySelector('[data-slot="navigation-menu-viewport"]')?.contains(link)).toBe(true);
});

test('demo switches panels, keeps router links native, and restores the popup session opener on Escape', async () => {
  const user = userEvent.setup(); render(<NavigationMenuDemo />);
  await user.click(screen.getByRole('button', { name: 'Guides' })); await screen.findByRole('link', { name: 'V1 installation' });
  await user.click(screen.getByRole('button', { name: 'Components' })); const link = await screen.findByRole('link', { name: 'Calendar' });
  expect(link.getAttribute('href')).toBe('/docs/v2/ui/calendar'); expect(screen.queryByRole('link', { name: 'V1 installation' })).toBeNull();
  link.focus(); await user.keyboard('{Escape}'); await waitFor(() => expect(screen.queryByRole('link', { name: 'Calendar' })).toBeNull()); expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Guides' }));
  await user.click(screen.getByRole('button', { name: 'Components' })); const reopened = await screen.findByRole('link', { name: 'Calendar' }); reopened.focus(); await user.keyboard('{Escape}');
  await waitFor(() => expect(screen.queryByRole('link', { name: 'Calendar' })).toBeNull()); expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Components' }));
});

test('demo hover opens and switches panels, while disabled resources remain closed', async () => {
  const user = userEvent.setup(); render(<NavigationMenuDemo />);
  await user.hover(screen.getByRole('button', { name: 'Guides' })); await screen.findByRole('link', { name: 'V2 introduction' });
  await user.hover(screen.getByRole('button', { name: 'Components' })); await screen.findByRole('link', { name: 'Button' });
  await user.hover(screen.getByRole('button', { name: 'Resources' })); expect(screen.queryByText('More resources are coming soon.')).toBeNull();
});

test('top-level and panel arrow keys and Tab follow disclosure navigation', async () => {
  const user = userEvent.setup(); render(<NavigationMenuDemo />);
  const guides = screen.getByRole('button', { name: 'Guides' }); guides.focus(); await user.keyboard('{ArrowRight}'); expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Components' }));
  await user.keyboard('{ArrowLeft}'); expect(document.activeElement).toBe(guides);
  await user.keyboard('{ArrowDown}'); await waitFor(() => expect(document.activeElement).toBe(screen.getByRole('link', { name: 'V2 introduction' })));
  await user.keyboard('{ArrowDown}'); expect(document.activeElement).toBe(screen.getByRole('link', { name: 'V1 installation' }));
  await user.keyboard('{Home}'); expect(document.activeElement).toBe(screen.getByRole('link', { name: 'V2 introduction' }));
  await user.keyboard('{Escape}'); guides.focus(); await user.keyboard('{Enter}'); await user.tab(); expect(document.activeElement).toBe(screen.getByRole('link', { name: 'V2 introduction' }));
});

function Panels() { return <NavigationMenu.List>{['guides', 'components'].map((value) => <NavigationMenu.Item key={value} value={value}><NavigationMenu.Trigger>{value}</NavigationMenu.Trigger><NavigationMenu.Content><NavigationMenu.Link href={'#' + value}>{value} link</NavigationMenu.Link></NavigationMenu.Content></NavigationMenu.Item>)}</NavigationMenu.List>; }

test('click-only and closeOnSelect preserve link behavior including modifier clicks', async () => {
  const user = userEvent.setup(); const controller = NavigationMenu.createNavigationMenuController();
  render(<NavigationMenu.Root aria-label="Click navigation" openOnHover={false} controller={controller}><Panels /></NavigationMenu.Root>);
  await user.hover(screen.getByRole('button', { name: 'guides' })); expect(controller.isOpen()).toBe(false);
  await user.click(screen.getByRole('button', { name: 'guides' })); const link = await screen.findByRole('link', { name: 'guides link' });
  document.addEventListener('click', (event) => event.preventDefault(), { once: true }); fireEvent.click(link, { ctrlKey: true }); expect(controller.isOpen()).toBe(true);
  document.addEventListener('click', (event) => event.preventDefault(), { once: true }); await user.click(link); expect(controller.isOpen()).toBe(false);
});

test('controlled controllers support value cancellation, closing, and trigger focus', async () => {
  const controller = NavigationMenu.createNavigationMenuController(); const changed = vi.fn();
  function Controlled() { const [value, setValue] = useState<string | null>(null); return <NavigationMenu.Root aria-label="Managed navigation" value={value} onValueChange={(next, details) => { changed(next); if (next === 'components') details.cancel(); else setValue(next); }} controller={controller} openOnHover={false}><Panels /><NavigationMenu.Viewport /></NavigationMenu.Root>; }
  render(<Controlled />);
  await act(async () => { controller.setValue('guides'); }); expect(screen.getByRole('link', { name: 'guides link' })).toBeTruthy();
  await act(async () => { expect(controller.setValue('components')).toBe(false); }); expect(controller.getValue()).toBe('guides');
  await act(async () => { controller.focus('guides'); }); expect(document.activeElement).toBe(screen.getByRole('button', { name: 'guides' }));
  await act(async () => { controller.close(); }); expect(controller.isOpen()).toBe(false); expect(changed).toHaveBeenCalled();
});

test('vertical and RTL navigation forward orientation and use their documented arrow directions', async () => {
  const user = userEvent.setup(); const view = render(<NavigationMenu.Root aria-label="Vertical navigation" orientation="vertical" openOnHover={false}><Panels /></NavigationMenu.Root>);
  screen.getByRole('button', { name: 'guides' }).focus(); await user.keyboard('{ArrowDown}'); expect(document.activeElement).toBe(screen.getByRole('button', { name: 'components' }));
  expect(document.querySelector('[data-slot="navigation-menu-list"]')?.getAttribute('data-orientation')).toBe('vertical'); view.unmount();
  render(<div dir="rtl"><NavigationMenu.Root aria-label="RTL navigation" openOnHover={false}><Panels /></NavigationMenu.Root></div>);
  screen.getByRole('button', { name: 'guides' }).focus(); await user.keyboard('{ArrowLeft}'); expect(document.activeElement).toBe(screen.getByRole('button', { name: 'components' }));
});

test('all styled parts preserve refs, custom elements, state classes, and render-function children', async () => {
  const root = createRef<HTMLElement>(); const list = createRef<HTMLUListElement>(); const item = createRef<HTMLLIElement>(); const trigger = createRef<HTMLButtonElement>(); const content = createRef<HTMLDivElement>(); const link = createRef<HTMLAnchorElement>(); const icon = createRef<HTMLSpanElement>(); const viewport = createRef<HTMLDivElement>(); const indicator = createRef<HTMLDivElement>();
  render(<NavigationMenu.Root ref={root} aria-label="Custom navigation" className={() => 'custom-root'} defaultValue="first"><NavigationMenu.List ref={list} className={() => 'custom-list'}><NavigationMenu.Item ref={item} value="first" className={() => 'custom-item'}><NavigationMenu.Trigger ref={trigger} className={() => 'custom-trigger'}>{(state) => state.open ? 'Opened' : 'Closed'}</NavigationMenu.Trigger><NavigationMenu.Content ref={content} className={() => 'custom-content'} render={<section />}><NavigationMenu.Link href="#custom" ref={link} className={() => 'custom-link'}><NavigationMenu.LinkIcon ref={icon} className={() => 'custom-icon'} mirror>→</NavigationMenu.LinkIcon>Custom destination</NavigationMenu.Link></NavigationMenu.Content></NavigationMenu.Item></NavigationMenu.List><NavigationMenu.Indicator ref={indicator} className={() => 'custom-indicator'} /><NavigationMenu.Viewport ref={viewport} className={() => 'custom-viewport'} /></NavigationMenu.Root>);
  await screen.findByRole('link', { name: 'Custom destination' });
  for (const [ref, name] of [[root, 'root'], [list, 'list'], [item, 'item'], [trigger, 'trigger'], [content, 'content'], [link, 'link'], [icon, 'icon'], [viewport, 'viewport'], [indicator, 'indicator']] as const) expect(ref.current?.classList.contains('custom-' + name)).toBe(true);
  expect(content.current?.tagName).toBe('SECTION'); expect(trigger.current?.textContent).toContain('Opened'); expect(icon.current?.getAttribute('aria-hidden')).toBe('true');
});

test('server markup has native navigation and current link, while panels start closed', () => {
  const host = document.createElement('div'); host.innerHTML = renderToStaticMarkup(<NavigationMenuDemo />);
  expect(host.querySelector('nav')?.getAttribute('aria-label')).toBe('CoreUI documentation'); expect(host.querySelector('[aria-current="page"]')?.getAttribute('href')).toBe('/docs/v2/ui/navigation-menu');
  expect(host.querySelectorAll('[data-slot="navigation-menu-trigger"]')).toHaveLength(3); expect(host.querySelector('[data-slot="navigation-menu-content"]')).toBeNull(); expect(host.querySelector('[role="menu"]')).toBeNull();
});

test('agents find the named navigation and open and close its panels through the SDK', async () => {
  render(<NavigationMenuDemo />);
  const entries = agent.snapshot().filter((entry) => !entry.offPage && entry.component !== 'more' && entry.component !== 'closed');
  for (const entry of entries) expect(entry.label, `${entry.component} has no name`).toBeTruthy();
  const menu = entries.find((entry) => entry.component === 'navigation-menu'); expect(menu?.label).toBe('CoreUI documentation');
  const guide = menu?.items?.find((item) => item.label === 'Guides'); expect(guide).toBeTruthy();
  const open = await agent.act({ steps: [{ ref: 'CoreUI documentation', action: 'setValue', args: [guide!.value] }] }); expect(open.ok, open.error?.message).toBe(true); expect(screen.getByRole('link', { name: 'V2 introduction' })).toBeTruthy();
  const close = await agent.act({ steps: [{ ref: 'CoreUI documentation', action: 'setValue', args: [null] }] }); expect(close.ok, close.error?.message).toBe(true); expect(screen.queryByRole('link', { name: 'V2 introduction' })).toBeNull();
});
