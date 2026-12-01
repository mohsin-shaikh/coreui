import { createRef } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { act, render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test, vi } from 'vitest';

import ToolbarDemo from '@/components/demos/v2/toolbar-demo';
import * as Toggle from '@/components/ui/v2/toggle';
import * as Toolbar from '@/components/ui/v2/toolbar';

const agent = createAgent();
const button = (name: string) => screen.getByRole<HTMLButtonElement>('button', { name });
const tools = () => screen.getByRole('toolbar', { name: 'Document tools' });
const titleInput = () => screen.getByRole<HTMLInputElement>('textbox', { name: 'Document title' });

function tabbableItems(root: HTMLElement) {
  return [...root.querySelectorAll<HTMLElement>('button, input, a[href]')].filter((item) => item.tabIndex === 0 && !item.hasAttribute('disabled'));
}

test('demo controls are named, reflect their state, and update the title and formatting preview', async () => {
  const user = userEvent.setup();
  render(<ToolbarDemo />);
  expect(tools().getAttribute('aria-orientation')).toBe('horizontal');
  expect(screen.getByRole('group', { name: 'Text style' })).toBeTruthy();
  expect(screen.getByRole('group', { name: 'Publishing' }).hasAttribute('data-disabled')).toBe(true);
  expect(button('Clear formatting').type).toBe('button');
  expect(button('Clear formatting').hasAttribute('aria-disabled')).toBe(false);
  expect(button('Publish').getAttribute('aria-disabled')).toBe('true');
  expect(button('Publish').disabled).toBe(false);
  expect(titleInput().value).toBe('Untitled document');
  for (const name of ['Bold', 'Italic']) {
    expect(button(name).getAttribute('aria-pressed')).toBe('false');
    await user.click(button(name));
    expect(button(name).getAttribute('aria-pressed')).toBe('true');
  }
  expect(screen.getByRole('status', { name: 'Applied text styles' }).textContent).toBe('Bold, Italic');
  await user.clear(titleInput());
  await user.type(titleInput(), 'Design notes');
  const heading = screen.getByRole('heading', { name: 'Design notes' });
  expect(heading.nextElementSibling?.classList.contains('font-semibold')).toBe(true);
  expect(heading.nextElementSibling?.classList.contains('italic')).toBe(true);
  const link = screen.getByRole<HTMLAnchorElement>('link', { name: 'Preview' });
  expect(link.getAttribute('href')).toBe('#' + heading.parentElement?.id);
  await user.click(button('Clear formatting'));
  expect(screen.getByRole('status', { name: 'Applied text styles' }).textContent).toBe('None');
  expect(heading.nextElementSibling?.classList.contains('font-semibold')).toBe(false);
  expect(heading.nextElementSibling?.classList.contains('italic')).toBe(false);
});

test('demo toolbar has one Tab stop, preserves text editing, and remembers the last focused item', async () => {
  const user = userEvent.setup();
  render(<><ToolbarDemo /><button type="button">Continue</button></>);
  await waitFor(() => expect(tabbableItems(tools())).toHaveLength(1));
  await user.tab();
  expect(document.activeElement).toBe(button('Focus toolbar'));
  await user.tab();
  expect(document.activeElement).toBe(button('Bold'));
  await user.keyboard('{ArrowRight}');
  expect(document.activeElement).toBe(button('Italic'));
  expect(button('Italic').getAttribute('aria-pressed')).toBe('false');
  await user.keyboard(' ');
  expect(button('Italic').getAttribute('aria-pressed')).toBe('true');
  await user.keyboard('{ArrowLeft}{Enter}');
  expect(document.activeElement).toBe(button('Bold'));
  expect(button('Bold').getAttribute('aria-pressed')).toBe('true');
  await user.keyboard('{ArrowRight}{ArrowRight}');
  expect(document.activeElement).toBe(titleInput());
  expect(titleInput().selectionStart).toBe(titleInput().value.length);
  await user.keyboard('{ArrowLeft}{Home}');
  expect(document.activeElement).toBe(titleInput());
  titleInput().setSelectionRange(0, 0);
  await user.keyboard('{ArrowLeft}');
  expect(document.activeElement).toBe(button('Italic'));
  await user.keyboard('{ArrowRight}');
  titleInput().setSelectionRange(titleInput().value.length, titleInput().value.length);
  await user.keyboard('{ArrowRight}');
  expect(document.activeElement).toBe(button('Clear formatting'));
  await user.keyboard('{ArrowRight}');
  expect(document.activeElement).toBe(button('Publish'));
  await user.keyboard(' {Enter}');
  expect(screen.getByRole('status', { name: 'Applied text styles' }).textContent).toBe('Bold, Italic');
  await user.keyboard('{End}');
  expect(document.activeElement).toBe(screen.getByRole('link', { name: 'Preview' }));
  await user.keyboard('{ArrowRight}');
  expect(document.activeElement).toBe(button('Bold'));
  await user.keyboard('{ArrowLeft}');
  expect(document.activeElement).toBe(screen.getByRole('link', { name: 'Preview' }));
  await user.keyboard('{Home}{ArrowRight}');
  expect(document.activeElement).toBe(button('Italic'));
  expect(tabbableItems(tools())).toHaveLength(1);
  await user.tab();
  expect(document.activeElement).toBe(button('Continue'));
  await user.tab({ shift: true });
  expect(document.activeElement).toBe(button('Italic'));
  await user.click(button('Focus toolbar'));
  expect(document.activeElement).toBe(button('Italic'));
});

test('toggle groups join the toolbar without adding another tab stop', async () => {
  const user = userEvent.setup();
  render(
    <Toolbar.Root aria-label="Paragraph tools">
      <Toolbar.Button>Before</Toolbar.Button>
      <Toggle.Group aria-label="Alignment" defaultValue={['start']} deselectable={false}>
        <Toggle.Root value="start">Start</Toggle.Root>
        <Toggle.Root value="center">Center</Toggle.Root>
      </Toggle.Group>
      <Toolbar.Button>After</Toolbar.Button>
    </Toolbar.Root>,
  );
  const root = screen.getByRole('toolbar', { name: 'Paragraph tools' });
  await waitFor(() => expect(tabbableItems(root)).toHaveLength(1));
  await user.tab();
  await user.keyboard('{ArrowRight}{ArrowRight}');
  expect(document.activeElement).toBe(button('Center'));
  expect(button('Start').getAttribute('aria-pressed')).toBe('true');
  expect(button('Center').getAttribute('aria-pressed')).toBe('false');
  await user.keyboard(' ');
  expect(button('Center').getAttribute('aria-pressed')).toBe('true');
  await user.keyboard('{ArrowRight}');
  expect(document.activeElement).toBe(button('After'));
  expect(tabbableItems(root)).toHaveLength(1);
});

test('vertical, right-to-left, and non-looping toolbars follow their configured key directions', async () => {
  const user = userEvent.setup();
  const fixture = (orientation: 'horizontal' | 'vertical', dir: 'ltr' | 'rtl') => (
    <div dir={dir}>
      <Toolbar.Root aria-label="Tools" orientation={orientation} loop={false}>
        <Toolbar.Button>First</Toolbar.Button>
        <Toolbar.Separator />
        <Toolbar.Button>Second</Toolbar.Button>
        <Toolbar.Button>Last</Toolbar.Button>
      </Toolbar.Root>
    </div>
  );
  const { rerender } = render(fixture('vertical', 'ltr'));
  const root = screen.getByRole('toolbar', { name: 'Tools' });
  expect(root.getAttribute('aria-orientation')).toBe('vertical');
  expect(screen.getByRole('separator').getAttribute('data-orientation')).toBe('horizontal');
  await user.tab();
  await user.keyboard('{ArrowUp}');
  expect(document.activeElement).toBe(button('First'));
  await user.keyboard('{ArrowDown}');
  expect(document.activeElement).toBe(button('Second'));
  await user.keyboard('{ArrowUp}');
  expect(document.activeElement).toBe(button('First'));
  await user.keyboard('{End}{ArrowDown}');
  expect(document.activeElement).toBe(button('Last'));
  rerender(fixture('horizontal', 'rtl'));
  expect(screen.getByRole('separator').getAttribute('data-orientation')).toBe('vertical');
  await user.keyboard('{Home}{ArrowLeft}');
  expect(document.activeElement).toBe(button('Second'));
  await user.keyboard('{ArrowRight}');
  expect(document.activeElement).toBe(button('First'));
});

test('disabled groups and skipped items prevent actions, and disabled toolbars prevent input edits', async () => {
  const user = userEvent.setup();
  const action = vi.fn();
  const { rerender } = render(
    <Toolbar.Root aria-label="Restricted tools">
      <Toolbar.Button>First</Toolbar.Button>
      <Toolbar.Group disabled aria-label="Restricted actions">
        <Toolbar.Button onClick={action}>Unavailable</Toolbar.Button>
      </Toolbar.Group>
      <Toolbar.Button disabled focusableWhenDisabled={false} onClick={action}>Skipped</Toolbar.Button>
      <Toolbar.Button>Last</Toolbar.Button>
    </Toolbar.Root>,
  );
  await user.tab();
  await user.keyboard('{ArrowRight}');
  expect(document.activeElement).toBe(button('Unavailable'));
  expect(button('Unavailable').getAttribute('aria-disabled')).toBe('true');
  await user.keyboard(' {Enter}');
  await user.click(button('Unavailable'));
  expect(action).not.toHaveBeenCalled();
  await user.keyboard('{ArrowRight}');
  expect(document.activeElement).toBe(button('Last'));
  expect(button('Skipped').disabled).toBe(true);
  rerender(
    <Toolbar.Root aria-label="Restricted tools" disabled>
      <Toolbar.Button onClick={action}>Action</Toolbar.Button>
      <Toolbar.Input aria-label="Disabled title" defaultValue="Fixed title" />
      <Toolbar.Link href="#preview">Unavailable link</Toolbar.Link>
    </Toolbar.Root>,
  );
  const input = screen.getByRole<HTMLInputElement>('textbox', { name: 'Disabled title' });
  expect(screen.getByRole('toolbar', { name: 'Restricted tools' }).hasAttribute('data-disabled')).toBe(true);
  expect(input.getAttribute('aria-disabled')).toBe('true');
  expect(screen.getByRole('link', { name: 'Unavailable link' }).getAttribute('aria-disabled')).toBe('true');
  await user.click(button('Action'));
  await user.click(input);
  await user.keyboard('changed');
  expect(input.value).toBe('Fixed title');
  expect(action).not.toHaveBeenCalled();
});

test('refs, custom renders, state classes, and the controller preserve toolbar behavior inside forms', async () => {
  const user = userEvent.setup();
  const controller = Toolbar.createToolbarController();
  const root = createRef<HTMLElement>();
  const group = createRef<HTMLDivElement>();
  const action = createRef<HTMLButtonElement>();
  const input = createRef<HTMLInputElement>();
  const link = createRef<HTMLAnchorElement>();
  const separator = createRef<HTMLDivElement>();
  const submit = vi.fn((event: React.SubmitEvent<HTMLFormElement>) => event.preventDefault());
  render(
    <form onSubmit={submit}>
      <Toolbar.Root controller={controller} orientation="vertical" render={<section ref={root} />} aria-label="Custom tools" className={(state) => state.orientation === 'vertical' ? 'vertical-tools' : ''}>
        <Toolbar.Group ref={group} className={() => 'custom-group'}>
          <Toolbar.Button ref={action} className={(state) => state.disabled ? '' : 'enabled-action'} render={(props, state) => <button {...props} title={state.orientation} />}>Action</Toolbar.Button>
        </Toolbar.Group>
        <Toolbar.Separator ref={separator} className={(state) => state.orientation === 'horizontal' ? 'horizontal-line' : ''} />
        <Toolbar.Input ref={input} aria-label="Title" name="title" defaultValue="Draft" className={() => 'custom-input'} />
        <Toolbar.Link ref={link} href="#preview" className={() => 'custom-link'}>Preview</Toolbar.Link>
      </Toolbar.Root>
    </form>,
  );
  expect(root.current?.tagName).toBe('SECTION');
  expect(root.current?.classList.contains('vertical-tools')).toBe(true);
  expect(group.current?.classList.contains('custom-group')).toBe(true);
  expect(action.current?.classList.contains('enabled-action')).toBe(true);
  expect(action.current?.title).toBe('vertical');
  expect(input.current?.classList.contains('custom-input')).toBe(true);
  expect(link.current?.classList.contains('custom-link')).toBe(true);
  expect(separator.current?.classList.contains('horizontal-line')).toBe(true);
  await user.click(button('Action'));
  expect(submit).not.toHaveBeenCalled();
  act(() => { controller.focus(); });
  expect(document.activeElement).toBe(action.current);
  await user.keyboard('{End}');
  expect(document.activeElement).toBe(link.current);
  act(() => { controller.focus(); });
  expect(document.activeElement).toBe(link.current);
  expect(new FormData(input.current!.form!).get('title')).toBe('Draft');
});

test('server markup preserves toolbar names, orientation, native controls, and separators', () => {
  const host = document.createElement('div');
  host.innerHTML = renderToStaticMarkup(
    <Toolbar.Root aria-label="Server tools">
      <Toolbar.Button>Action</Toolbar.Button>
      <Toolbar.Separator />
      <Toolbar.Input aria-label="Title" defaultValue="Draft" />
      <Toolbar.Link href="#preview">Preview</Toolbar.Link>
    </Toolbar.Root>,
  );
  const root = within(host).getByRole('toolbar', { name: 'Server tools' });
  expect(root.getAttribute('aria-orientation')).toBe('horizontal');
  expect(within(root).getByRole<HTMLButtonElement>('button', { name: 'Action' }).type).toBe('button');
  expect(within(root).getByRole<HTMLInputElement>('textbox', { name: 'Title' }).value).toBe('Draft');
  expect(within(root).getByRole('separator').getAttribute('data-orientation')).toBe('vertical');
  expect(within(root).getByRole('link', { name: 'Preview' }).getAttribute('href')).toBe('#preview');
});

test('agents can find the demo controls, edit the title, apply formatting, clear it, and restore toolbar focus', async () => {
  render(<ToolbarDemo />);
  await waitFor(() => expect(tabbableItems(tools())).toHaveLength(1));
  const components = agent.snapshot().filter((entry) => !entry.offPage && entry.component !== 'more');
  for (const entry of components) expect(entry.label, `${entry.component} ${entry.ref} has no name`).toBeTruthy();
  const labels = components.map((entry) => entry.label);
  for (const label of ['Document tools', 'Focus toolbar', 'Document title', 'Bold', 'Italic']) expect(labels).toContain(label);
  expect(components.find((entry) => entry.label === 'Document tools')?.buttons).toEqual(expect.arrayContaining(['Clear formatting', 'Publish']));
  const result = await agent.act({ steps: [
    { ref: 'Document title', action: 'setValue', args: ['Agent notes'] },
    { ref: 'Bold', action: 'setPressed', args: [true] },
    { ref: 'Italic', action: 'setPressed', args: [true] },
  ] });
  expect(result).toMatchObject({ ok: true });
  expect(titleInput().value).toBe('Agent notes');
  expect(screen.getByRole('heading', { name: 'Agent notes' })).toBeTruthy();
  expect(screen.getByRole('status', { name: 'Applied text styles' }).textContent).toBe('Bold, Italic');
  expect(await agent.act({ steps: [{ ref: 'Document tools', action: 'press', args: ['Clear formatting'] }] })).toMatchObject({ ok: true });
  expect(screen.getByRole('status', { name: 'Applied text styles' }).textContent).toBe('None');
  expect(await agent.act({ steps: [{ ref: 'Focus toolbar', action: 'press' }] })).toMatchObject({ ok: true });
  expect(tools().contains(document.activeElement)).toBe(true);
});
