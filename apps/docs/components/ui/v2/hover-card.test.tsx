import { createRef, useState } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test, vi } from 'vitest';

import HoverCardDemo from '@/components/demos/v2/hover-card-demo';
import * as HoverCard from '@/components/ui/v2/hover-card';

const agent = createAgent();
const trigger = () => screen.getByRole<HTMLAnchorElement>('link', { name: 'CoreUI v2' });
const preview = () => document.querySelector<HTMLElement>('[data-slot="hover-card-content"]');
const description = 'Components powered by UI SDK, styled with CoreUI.';

test('demo starts with named native links and closed previews, including an enabled link with its preview disabled', () => {
  render(<HoverCardDemo />);
  expect(trigger().getAttribute('href')).toBe('/docs/v2/introduction');
  expect(trigger().hasAttribute('data-closed')).toBe(true);
  expect(trigger().hasAttribute('aria-disabled')).toBe(false);
  expect(screen.getByRole('link', { name: 'V2 Button' }).getAttribute('href')).toBe('/docs/v2/ui/button');
  expect(screen.getByRole('link', { name: 'V2 Button' }).hasAttribute('aria-disabled')).toBe(false);
  expect(preview()).toBeNull();
  expect(screen.queryByRole('button')).toBeNull();
});

test('hover waits before opening, preserves focus, allows entering the card, and closes after leaving it', async () => {
  const user = userEvent.setup();
  render(<HoverCardDemo />);
  const focused = document.activeElement;
  await user.hover(trigger());
  expect(preview()).toBeNull();
  await screen.findByText(description);
  expect(document.activeElement).toBe(focused);
  expect(trigger().hasAttribute('data-open')).toBe(true);
  const content = preview()!;
  expect(content.hasAttribute('data-open')).toBe(true);
  expect(content.getAttribute('role')).not.toBe('dialog');
  expect(content.querySelector('[data-slot="hover-card-arrow"]')).toBeTruthy();
  expect(screen.getByText('UI').getAttribute('aria-hidden')).toBe('true');
  await user.hover(content);
  await act(async () => { await new Promise((resolve) => setTimeout(resolve, 200)); });
  expect(preview()).toBe(content);
  await user.unhover(content);
  expect(preview()).toBe(content);
  await user.pointer({ target: document.body, coords: { clientX: 500, clientY: 500 } });
  await waitFor(() => expect(preview()).toBeNull());
  expect(trigger().hasAttribute('data-closed')).toBe(true);
});

test('keyboard focus opens the card, Escape closes it on the same link, and a disabled preview stays closed', async () => {
  const user = userEvent.setup();
  render(<HoverCardDemo />);
  await user.tab();
  expect(document.activeElement).toBe(trigger());
  expect(preview()).toBeNull();
  await screen.findByText(description);
  await user.keyboard('{Escape}');
  expect(preview()).toBeNull();
  expect(document.activeElement).toBe(trigger());
  await user.tab();
  const disabled = screen.getByRole('link', { name: 'V2 Button' });
  expect(document.activeElement).toBe(disabled);
  await user.hover(disabled);
  await act(async () => { await new Promise((resolve) => setTimeout(resolve, 350)); });
  expect(preview()).toBeNull();
});

test('pointer and Enter presses preserve link navigation even when previews are disabled', async () => {
  const user = userEvent.setup();
  render(<HoverCardDemo />);
  const presses: { href: string | null; prevented: boolean }[] = [];
  const record = (event: MouseEvent) => {
    const target = (event.target as Element).closest('a');
    if (target) { presses.push({ href: target.getAttribute('href'), prevented: event.defaultPrevented }); event.preventDefault(); }
  };
  document.addEventListener('click', record);
  try {
    await user.click(trigger());
    await user.keyboard('{Enter}');
    await user.click(screen.getByRole('link', { name: 'V2 Button' }));
    expect(presses).toEqual([
      { href: '/docs/v2/introduction', prevented: false },
      { href: '/docs/v2/introduction', prevented: false },
      { href: '/docs/v2/ui/button', prevented: false },
    ]);
  } finally { document.removeEventListener('click', record); }
});

test('links inside a card remain reachable by Tab and leaving the card closes it', async () => {
  const user = userEvent.setup();
  render(<><HoverCard.Root delay={0} closeDelay={0}>
    <HoverCard.Trigger href="/docs/v2/introduction">Documentation</HoverCard.Trigger>
    <HoverCard.Content><a href="#details">Details page</a></HoverCard.Content>
  </HoverCard.Root><a href="#next">Next link</a></>);
  await user.tab();
  const link = screen.getByRole('link', { name: 'Documentation' });
  expect(document.activeElement).toBe(link);
  await screen.findByRole('link', { name: 'Details page' });
  await user.tab();
  expect(document.activeElement).toBe(screen.getByRole('link', { name: 'Details page' }));
  expect(preview()).toBeTruthy();
  await user.tab();
  expect(document.activeElement).toBe(screen.getByRole('link', { name: 'Next link' }));
  await waitFor(() => expect(preview()).toBeNull());
});

test('controlled visibility respects cancellation, controller promises and focus, and keepMounted content keeps its state', async () => {
  const controller = HoverCard.createHoverCardController();
  const changed = vi.fn();
  let refuseClose = true;
  function Controlled() {
    const [open, setOpen] = useState(false);
    return <HoverCard.Root controller={controller} open={open} onOpenChange={(next, details) => {
      changed(next, details); if (!next && refuseClose) details.cancel(); else setOpen(next);
    }}><HoverCard.Trigger href="/docs/v2/introduction">Controlled link</HoverCard.Trigger><HoverCard.Content keepMounted>Kept preview</HoverCard.Content></HoverCard.Root>;
  }
  render(<Controlled />);
  const content = preview()!;
  expect(content.hasAttribute('data-closed')).toBe(true);
  let closed!: ReturnType<typeof controller.open>;
  await act(async () => { closed = controller.open(); });
  expect(controller.isOpen()).toBe(true);
  expect(content.hasAttribute('data-open')).toBe(true);
  await act(async () => { expect(controller.close()).toBe(false); });
  expect(controller.isOpen()).toBe(true);
  refuseClose = false;
  await act(async () => { controller.focus(); controller.close({ returnValue: 'finished' }); });
  expect(await closed).toMatchObject({ reason: 'imperative', returnValue: 'finished' });
  expect(controller.isOpen()).toBe(false);
  expect(document.activeElement).toBe(screen.getByRole('link', { name: 'Controlled link' }));
  expect(content.isConnected).toBe(true);
  expect(content.hasAttribute('data-closed')).toBe(true);
  expect(changed.mock.calls.at(-1)?.[0]).toBe(false);
});

test('one typed controller shares payloads between external triggers and generic content', async () => {
  const user = userEvent.setup();
  type Page = { title: string; href: string };
  const pages: Page[] = [{ title: 'Buttons', href: '/docs/v2/ui/button' }, { title: 'Inputs', href: '/docs/v2/ui/input' }];
  const controller = HoverCard.createHoverCardController<Page>();
  const payloadChanged = vi.fn();
  render(<>{pages.map((page) => <HoverCard.Trigger key={page.href} controller={controller} payload={page} href={page.href}>{page.title}</HoverCard.Trigger>)}
    <HoverCard.Root controller={controller} delay={0} closeDelay={0} onPayloadChange={payloadChanged}>
      <HoverCard.Content<Page>>{(state) => <p>{state.payload?.title} preview</p>}</HoverCard.Content>
    </HoverCard.Root>
  </>);
  await user.hover(screen.getByRole('link', { name: 'Buttons' }));
  await screen.findByText('Buttons preview');
  expect(controller.getPayload()).toEqual(pages[0]);
  expect(screen.getByRole('link', { name: 'Buttons' }).hasAttribute('data-open')).toBe(true);
  await user.hover(screen.getByRole('link', { name: 'Inputs' }));
  await screen.findByText('Inputs preview');
  expect(controller.getPayload()).toEqual(pages[1]);
  expect(payloadChanged.mock.calls.at(-1)?.[0]).toEqual(pages[1]);
  expect(screen.getByRole('link', { name: 'Buttons' }).hasAttribute('data-open')).toBe(false);
  expect(screen.getByRole('link', { name: 'Inputs' }).hasAttribute('data-open')).toBe(true);
  await act(async () => { controller.close(); });
  await waitFor(() => expect(preview()).toBeNull());
});

test('refs, custom elements, state classes, positioning props, and arrow classes forward to SDK parts', async () => {
  const user = userEvent.setup();
  const link = createRef<HTMLAnchorElement>(); const content = createRef<HTMLElement>(); const arrow = createRef<HTMLDivElement>();
  render(<HoverCard.Root delay={0} closeDelay={0}>
    <HoverCard.Trigger ref={link} href="/docs/v2/introduction" className={(state) => state.open ? 'open-link' : 'closed-link'}>Custom link</HoverCard.Trigger>
    <HoverCard.Content render={<aside ref={content} />} side="top" align="end" sideOffset={16} collisionPadding={12} className={(state) => state.open ? 'open-card' : 'closed-card'}>
      Custom preview<HoverCard.Arrow ref={arrow} className={(state) => state.open ? 'open-arrow' : 'closed-arrow'} />
    </HoverCard.Content>
  </HoverCard.Root>);
  expect(link.current?.classList.contains('closed-link')).toBe(true);
  await user.hover(link.current!);
  await screen.findByText('Custom preview');
  expect(link.current?.classList.contains('open-link')).toBe(true);
  expect(content.current?.tagName).toBe('ASIDE');
  expect(content.current?.classList.contains('open-card')).toBe(true);
  expect(arrow.current?.classList.contains('open-arrow')).toBe(true);
  expect(arrow.current?.getAttribute('data-side')).toBe(content.current?.getAttribute('data-side'));
});

test('server markup preserves link destinations and starts with both previews closed', () => {
  const host = document.createElement('div');
  host.innerHTML = renderToStaticMarkup(<HoverCardDemo />);
  const links = host.querySelectorAll('a');
  expect([...links].map((link) => link.getAttribute('href'))).toEqual(['/docs/v2/introduction', '/docs/v2/ui/button']);
  expect([...links].every((link) => link.hasAttribute('data-closed'))).toBe(true);
  expect(host.querySelector('[data-slot="hover-card-content"]')).toBeNull();
});

test('agents find named previews, open and close the documentation card, and retain native link destinations', async () => {
  render(<HoverCardDemo />);
  const entries = agent.snapshot().filter((entry) => !entry.offPage && entry.component !== 'more' && entry.component !== 'closed');
  for (const entry of entries) expect(entry.label, `${entry.component} ${entry.ref} has no name`).toBeTruthy();
  expect(entries.map((entry) => entry.label)).toContain('CoreUI v2');
  expect(entries.map((entry) => entry.label)).toContain('V2 Button');
  const opened = await agent.act({ steps: [{ ref: 'CoreUI v2', action: 'setOpen', args: [true] }] });
  expect(opened.ok, opened.error?.message).toBe(true);
  expect(screen.getByText(description)).toBeTruthy();
  expect(trigger().hasAttribute('data-open')).toBe(true);
  expect(trigger().getAttribute('href')).toBe('/docs/v2/introduction');
  expect(await agent.act({ steps: [{ ref: 'CoreUI v2', action: 'setOpen', args: [false] }] })).toMatchObject({ ok: true });
  expect(preview()).toBeNull();
});
