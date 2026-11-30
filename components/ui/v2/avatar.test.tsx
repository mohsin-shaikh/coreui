import { createRef } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { isInaccessible } from '@testing-library/dom';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test, vi } from 'vitest';

import AvatarDemo from '@/components/demos/v2/avatar-demo';
import * as Avatar from '@/components/ui/v2/avatar';
import { assetPath } from '@/lib/shared';

const agent = createAgent();

function fallbackVisible(root: Element) {
  const fallback = root.querySelector('[data-slot="avatar-fallback"]');
  return fallback !== null && !isInaccessible(fallback);
}

test('the demo names its photo, initials, icon, and every size without duplicate accessible images', () => {
  render(<AvatarDemo />);
  expect(screen.getAllByRole('img')).toHaveLength(12);
  const sophia = screen.getByRole('img', { name: 'Sophia Chen' });
  expect(sophia.querySelector('img')?.getAttribute('src')).toBe(assetPath('/images/avatar/photo/sophia.jpg'));
  expect(sophia.querySelector('img')?.getAttribute('alt')).toBe('');
  expect(sophia.querySelector('[data-slot="avatar-fallback"]')?.textContent).toBe('SC');
  expect(screen.getByRole('img', { name: 'Ada Lovelace' }).textContent).toBe('AL');
  expect(screen.getByRole('img', { name: 'Guest user' })).toBeTruthy();
  for (const size of [80, 72, 64, 56, 48, 40, 32, 24, 20]) {
    expect(screen.getByRole('img', { name: `Avatar at ${size} pixels` }).textContent).toBe('JD');
  }
});

test('the image replaces its fallback on load and restores it on error while keeping its name', async () => {
  const status = vi.fn();
  render(
    <Avatar.Root role="img" aria-label="Sophia Chen" onLoadingStatusChange={status}>
      <Avatar.Image src="/sophia.jpg" alt="" />
      <Avatar.Fallback>SC</Avatar.Fallback>
    </Avatar.Root>,
  );
  const root = screen.getByRole('img', { name: 'Sophia Chen' });
  const image = root.querySelector('img')!;
  expect(fallbackVisible(root)).toBe(true);

  fireEvent.load(image);
  await waitFor(() => expect(root.getAttribute('data-loading-status')).toBe('loaded'));
  expect(fallbackVisible(root)).toBe(false);
  expect(status).toHaveBeenCalledWith('loaded', expect.objectContaining({ reason: 'image-load' }));

  fireEvent.error(image);
  await waitFor(() => expect(root.getAttribute('data-loading-status')).toBe('error'));
  expect(fallbackVisible(root)).toBe(true);
  expect(status).toHaveBeenCalledWith('error', expect.objectContaining({ reason: 'image-error' }));
  expect(screen.getByRole('img', { name: 'Sophia Chen' })).toBe(root);
});

test('a replacement keeps the loaded photo until it resolves, and removing the image restores initials', async () => {
  function Photo({ src }: { src?: string }) {
    return (
      <Avatar.Root role="img" aria-label="Profile">
        {src && <Avatar.Image src={src} alt="" />}
        <Avatar.Fallback>JD</Avatar.Fallback>
      </Avatar.Root>
    );
  }
  const { rerender } = render(<Photo src="/first.jpg" />);
  const root = screen.getByRole('img', { name: 'Profile' });
  fireEvent.load(root.querySelector('img')!);
  await waitFor(() => expect(root.getAttribute('data-loading-status')).toBe('loaded'));

  rerender(<Photo src="/second.jpg" />);
  expect(fallbackVisible(root)).toBe(false);
  fireEvent.error(root.querySelector('img')!);
  await waitFor(() => expect(fallbackVisible(root)).toBe(true));

  rerender(<Photo />);
  expect(root.querySelector('img')).toBeNull();
  expect(fallbackVisible(root)).toBe(true);
});

test('fallback delay is honored and custom fallback content receives the error state', async () => {
  const { rerender } = render(
    <Avatar.Root role="img" aria-label="Profile">
      <Avatar.Image src="/pending.jpg" alt="" />
      <Avatar.Fallback delay={50}>JD</Avatar.Fallback>
    </Avatar.Root>,
  );
  const root = screen.getByRole('img', { name: 'Profile' });
  expect(fallbackVisible(root)).toBe(false);
  await waitFor(() => expect(fallbackVisible(root)).toBe(true));

  rerender(
    <Avatar.Root role="img" aria-label="Profile">
      <Avatar.Image src="/pending.jpg" alt="" />
      <Avatar.Fallback className={({ loadingStatus }) => loadingStatus === 'error' ? 'font-bold' : ''}>
        {({ loadingStatus }) => loadingStatus === 'error' ? '?' : 'JD'}
      </Avatar.Fallback>
    </Avatar.Root>,
  );
  fireEvent.error(root.querySelector('img')!);
  expect(root.textContent).toBe('?');
  expect(root.querySelector('[data-slot="avatar-fallback"]')?.classList.contains('font-bold')).toBe(true);
});

test('image attributes and refs reach the real image without exposing size and color props on the root', () => {
  const rootRef = createRef<HTMLSpanElement>();
  const imageRef = createRef<HTMLImageElement>();
  render(
    <Avatar.Root ref={rootRef} role="img" aria-label="Profile" size="24" color="blue">
      <Avatar.Image
        ref={imageRef}
        src="/profile.jpg"
        srcSet="/profile.jpg 1x, /profile@2x.jpg 2x"
        sizes="24px"
        alt=""
        crossOrigin="anonymous"
        referrerPolicy="no-referrer"
        loading="lazy"
      />
      <Avatar.Fallback>JD</Avatar.Fallback>
    </Avatar.Root>,
  );
  const root = screen.getByRole('img', { name: 'Profile' });
  const image = root.querySelector('img')!;
  expect(rootRef.current).toBe(root);
  expect(imageRef.current).toBe(image);
  expect(root.hasAttribute('size')).toBe(false);
  expect(root.hasAttribute('color')).toBe(false);
  expect(image.getAttribute('srcset')).toBe('/profile.jpg 1x, /profile@2x.jpg 2x');
  expect(image.getAttribute('sizes')).toBe('24px');
  expect(image.getAttribute('crossorigin')).toBe('anonymous');
  expect(image.getAttribute('referrerpolicy')).toBe('no-referrer');
  expect(image.getAttribute('loading')).toBe('lazy');
});

test('a custom button root keeps button semantics and keyboard activation', async () => {
  const user = userEvent.setup();
  const pressed = vi.fn();
  render(
    <Avatar.Root render={<button type="button" aria-label="Open profile" />} onClick={pressed}>
      <Avatar.Fallback aria-hidden="true">JD</Avatar.Fallback>
    </Avatar.Root>,
  );
  const button = screen.getByRole('button', { name: 'Open profile' });
  await user.tab();
  expect(document.activeElement).toBe(button);
  await user.keyboard('{Enter}');
  await user.keyboard(' ');
  expect(pressed).toHaveBeenCalledTimes(2);
});

test('server markup includes a real image and an immediate named fallback', () => {
  const host = document.createElement('div');
  host.innerHTML = renderToStaticMarkup(
    <Avatar.Root role="img" aria-label="Profile">
      <Avatar.Image src="/profile.jpg" alt="" referrerPolicy="no-referrer" />
      <Avatar.Fallback aria-hidden="true">JD</Avatar.Fallback>
    </Avatar.Root>,
  );
  const root = host.querySelector('[data-slot="avatar"]')!;
  expect(root.getAttribute('aria-label')).toBe('Profile');
  expect(root.querySelector('img')?.getAttribute('src')).toBe('/profile.jpg');
  expect(root.querySelector('img')?.getAttribute('referrerpolicy')).toBe('no-referrer');
  expect(root.querySelector('[data-slot="avatar-fallback"]')?.textContent).toBe('JD');
});

test('an agent can find every named avatar in the demo', () => {
  render(<AvatarDemo />);
  const components = agent.snapshot().filter((entry) => !entry.offPage && entry.component !== 'more');
  for (const entry of components) {
    expect(entry.label, `${entry.component} ${entry.ref} has no name`).toBeTruthy();
  }
  const labels = components.map((entry) => entry.label);
  for (const label of [
    'Sophia Chen', 'Ada Lovelace', 'Guest user',
    ...[80, 72, 64, 56, 48, 40, 32, 24, 20].map((size) => `Avatar at ${size} pixels`),
  ]) {
    expect(labels).toContain(label);
  }
});
