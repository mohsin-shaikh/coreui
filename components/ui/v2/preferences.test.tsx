import { createRef } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { act, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { beforeEach, expect, test, vi } from 'vitest';

import PreferencesDemo from '@/components/demos/v2/preferences-demo';
import * as Preferences from '@/components/ui/v2/preferences';

const agent = createAgent();
const viewKey = 'coreui-v2-demo-preferences-view';
const densityKey = 'coreui-v2-demo-preferences-density';
beforeEach(() => { localStorage.removeItem(viewKey); localStorage.removeItem(densityKey); });
const scope = () => document.querySelector<HTMLElement>('[data-demo-view]')!;

test('demo exposes labeled layout/density controls, local attributes, and four example files', () => {
  render(<PreferencesDemo />);
  expect(scope().getAttribute('data-demo-view')).toBe('list'); expect(scope().getAttribute('data-demo-density')).toBe('comfortable'); expect(scope().style.display).toBe('contents');
  for (const name of ['View layout', 'Row density']) {
    const group = screen.getByRole('radiogroup', { name });
    expect(group.getAttribute('aria-describedby')?.split(' ').every((id) => document.getElementById(id)?.textContent)).toBe(true);
  }
  expect(screen.getByRole('radio', { name: 'List' }).getAttribute('aria-checked')).toBe('true'); expect(screen.getByRole('radio', { name: 'Comfortable' }).getAttribute('aria-checked')).toBe('true');
  expect(within(screen.getByRole('list', { name: 'Example files' })).getAllByRole('listitem')).toHaveLength(4);
  expect(document.documentElement.hasAttribute('data-demo-view')).toBe(false);
});

test('demo controls update preference attributes and save choices to their own storage keys', async () => {
  const user = userEvent.setup(); render(<PreferencesDemo />);
  await user.click(screen.getByRole('radio', { name: 'Grid' })); expect(scope().getAttribute('data-demo-view')).toBe('grid'); expect(localStorage.getItem(viewKey)).toBe('grid');
  await user.click(screen.getByRole('radio', { name: 'Compact' })); expect(scope().getAttribute('data-demo-density')).toBe('compact'); expect(localStorage.getItem(densityKey)).toBe('compact');
  expect(screen.getByRole('radio', { name: 'Grid' }).getAttribute('aria-checked')).toBe('true'); expect(screen.getByRole('radio', { name: 'Compact' }).getAttribute('aria-checked')).toBe('true');
});

test('demo reset restores both preferences and saves defaults; keyboard controls update the same state', async () => {
  const user = userEvent.setup(); render(<PreferencesDemo />);
  screen.getByRole('radio', { name: 'List' }).focus(); await user.keyboard('{ArrowRight}'); expect(scope().getAttribute('data-demo-view')).toBe('grid');
  screen.getByRole('radio', { name: 'Comfortable' }).focus(); await user.keyboard('{ArrowRight}'); expect(scope().getAttribute('data-demo-density')).toBe('compact');
  await user.click(screen.getByRole('button', { name: 'Reset preferences' })); expect(scope().getAttribute('data-demo-view')).toBe('list'); expect(scope().getAttribute('data-demo-density')).toBe('comfortable');
  expect(localStorage.getItem(viewKey)).toBe('list'); expect(localStorage.getItem(densityKey)).toBe('comfortable');
});

test('new demo instances restore saved choices while unrecognized stored values fall back to defaults', async () => {
  const user = userEvent.setup(); const first = render(<PreferencesDemo />);
  await user.click(screen.getByRole('radio', { name: 'Grid' })); await user.click(screen.getByRole('radio', { name: 'Compact' })); first.unmount();
  const second = render(<PreferencesDemo />); await waitFor(() => expect(scope().getAttribute('data-demo-view')).toBe('grid')); expect(scope().getAttribute('data-demo-density')).toBe('compact'); second.unmount();
  localStorage.setItem(viewKey, 'invalid-layout'); localStorage.setItem(densityKey, 'invalid-density');
  render(<PreferencesDemo />); await waitFor(() => expect(scope().getAttribute('data-demo-view')).toBe('list')); expect(scope().getAttribute('data-demo-density')).toBe('comfortable');
});

test('shared preference instances update every mounted consumer and cancellation preserves state', async () => {
  const changed = vi.fn(); const preference = Preferences.createPreference({ values: ['list', 'grid'] as const, defaultValue: 'list', attribute: 'data-shared-view', onValueChange: (next, details) => { changed(next); if (next === 'grid') details.cancel(); } });
  function Value({ name }: { name: string }) { const { value } = Preferences.usePreference(preference); return <p aria-label={name}>{value}</p>; }
  render(<><Preferences.Root preferences={[preference]} data-testid="first"><Value name="First value" /></Preferences.Root><Preferences.Root preferences={[preference]} data-testid="second"><Value name="Second value" /></Preferences.Root></>);
  await act(async () => { expect(preference.set('grid')).toBe(false); }); expect(screen.getByLabelText('First value').textContent).toBe('list'); expect(screen.getByTestId('second').getAttribute('data-shared-view')).toBe('list'); expect(changed).toHaveBeenCalled();
  const shared = Preferences.createPreference({ values: ['comfortable', 'compact'] as const, defaultValue: 'comfortable', attribute: 'data-shared-density' });
  const extra = render(<><Preferences.Root preferences={[shared]} data-testid="shared-one" /><Preferences.Root preferences={[shared]} data-testid="shared-two" /></>);
  await act(async () => { shared.set('compact'); }); expect(screen.getByTestId('shared-one').getAttribute('data-shared-density')).toBe('compact'); expect(screen.getByTestId('shared-two').getAttribute('data-shared-density')).toBe('compact'); extra.unmount();
});

test('session storage and local color schemes compose without changing the site theme', async () => {
  const storage = Preferences.createSessionStorage('coreui-test-preferences-session'); storage.remove();
  const density = Preferences.createPreference({ values: ['cozy', 'compact'] as const, defaultValue: 'cozy', attribute: 'data-test-density', storage });
  const scheme = Preferences.createColorScheme({ defaultValue: 'light' });
  render(<Preferences.Root preferences={[density, scheme]} data-testid="mixed-preferences" />);
  await act(async () => { density.set('compact'); scheme.set('dark'); });
  expect(sessionStorage.getItem(storage.id)).toBe('compact'); expect(screen.getByTestId('mixed-preferences').getAttribute('data-test-density')).toBe('compact'); expect(screen.getByTestId('mixed-preferences').getAttribute('data-color-scheme')).toBe('dark');
  expect(document.documentElement.hasAttribute('data-test-density')).toBe(false); storage.remove();
});

test('Root and Panel forward refs, classes, styles, and native attributes while SDK keeps display contents', () => {
  const preference = Preferences.createPreference({ values: ['list', 'grid'] as const, defaultValue: 'list', attribute: 'data-custom-view' });
  const root = createRef<HTMLDivElement>(); const panel = createRef<HTMLElement>();
  render(<Preferences.Root ref={root} preferences={[preference]} className="custom-root" style={{ color: 'red' }} data-custom="root"><Preferences.Panel ref={panel} className="custom-panel" aria-label="Custom panel">Content</Preferences.Panel></Preferences.Root>);
  expect(root.current?.classList.contains('custom-root')).toBe(true); expect(root.current?.classList.contains('group/preferences')).toBe(true); expect(root.current?.style.display).toBe('contents'); expect(root.current?.style.color).toBe('red');
  expect(root.current?.getAttribute('data-custom')).toBe('root'); expect(panel.current?.tagName).toBe('SECTION'); expect(panel.current?.classList.contains('custom-panel')).toBe(true);
});

test('server markup includes defaults, preference bootstrapping with nonce, and named demo controls', () => {
  const preference = Preferences.createPreference({ values: ['list', 'grid'] as const, defaultValue: 'list', attribute: 'data-server-view', storage: Preferences.createLocalStorage('coreui-test-preferences-server') });
  const host = document.createElement('div'); host.innerHTML = renderToStaticMarkup(<Preferences.Root preferences={[preference]} nonce="test-nonce"><Preferences.Panel>Server content</Preferences.Panel></Preferences.Root>);
  expect(host.querySelector('[data-server-view]')?.getAttribute('data-server-view')).toBe('list'); expect(host.querySelector('script')?.getAttribute('nonce')).toBe('test-nonce'); expect(host.querySelector('script')?.textContent).toContain('coreui-test-preferences-server');
  host.innerHTML = renderToStaticMarkup(<PreferencesDemo />); expect(host.querySelectorAll('[role="radio"]')).toHaveLength(4); expect(host.textContent).toContain('Reset preferences');
});

test('agents find named preference controls and update the underlying saved choices', async () => {
  render(<PreferencesDemo />);
  const entries = agent.snapshot().filter((entry) => !entry.offPage && entry.component !== 'more' && entry.component !== 'closed'); for (const entry of entries) expect(entry.label, `${entry.component} has no name`).toBeTruthy();
  expect(entries.map((entry) => entry.label)).toEqual(expect.arrayContaining(['View layout', 'Row density', 'Reset preferences']));
  const grid = entries.find((entry) => entry.label === 'View layout')?.items?.find((item) => item.label === 'Grid'); const compact = entries.find((entry) => entry.label === 'Row density')?.items?.find((item) => item.label === 'Compact'); expect(grid && compact).toBeTruthy();
  const layout = await agent.act({ steps: [{ ref: 'View layout', action: 'setValue', args: [grid!.value] }] }); expect(layout.ok, layout.error?.message).toBe(true); expect(scope().getAttribute('data-demo-view')).toBe('grid'); expect(localStorage.getItem(viewKey)).toBe('grid');
  const density = await agent.act({ steps: [{ ref: 'Row density', action: 'setValue', args: [compact!.value] }] }); expect(density.ok, density.error?.message).toBe(true); expect(scope().getAttribute('data-demo-density')).toBe('compact');
  const reset = await agent.act({ steps: [{ ref: 'Reset preferences', action: 'press' }] }); expect(reset.ok, reset.error?.message).toBe(true); expect(scope().getAttribute('data-demo-view')).toBe('list');
});
