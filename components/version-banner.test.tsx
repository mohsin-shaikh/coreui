import { fireEvent, render, screen } from '@testing-library/react';
import { afterEach, expect, test, vi } from 'vitest';

import { bannerDismissedKey, bannerDismissedScript, VersionBanner } from '@/components/version-banner';

let pathname = '/docs/v1/introduction';
vi.mock('next/navigation', () => ({ usePathname: () => pathname }));

afterEach(() => {
  pathname = '/docs/v1/introduction';
  localStorage.clear();
  document.documentElement.className = '';
});

const bannerText = /CoreUI v2 is in beta/;

test('shows the beta banner on v2 pages only', () => {
  const { rerender } = render(<VersionBanner />);
  expect(screen.queryByText(bannerText)).toBeNull();

  pathname = '/docs/v2/introduction';
  rerender(<VersionBanner />);
  expect(screen.getByText(bannerText)).toBeTruthy();

  pathname = '/docs/v1/introduction';
  rerender(<VersionBanner />);
  expect(screen.queryByText(bannerText)).toBeNull();
});

// Next's React warns when a client render creates a <script>, which happened
// when the banner mounted on navigation from v1 to v2.
test('navigating from v1 to v2 renders no script tag', () => {
  const { container, rerender } = render(<VersionBanner />);
  pathname = '/docs/v2/ui/button';
  rerender(<VersionBanner />);

  expect(screen.getByText(bannerText)).toBeTruthy();
  expect(container.querySelector('script')).toBeNull();
});

test('closing the banner keeps it closed', () => {
  pathname = '/docs/v2/introduction';
  const { unmount } = render(<VersionBanner />);

  fireEvent.click(screen.getByRole('button', { name: 'Close banner' }));
  expect(screen.queryByText(bannerText)).toBeNull();
  expect(localStorage.getItem(bannerDismissedKey)).toBe('true');
  expect(document.documentElement.classList.contains(bannerDismissedKey)).toBe(true);

  unmount();
  render(<VersionBanner />);
  expect(screen.queryByText(bannerText)).toBeNull();
});

test('the pre-paint script marks <html> only after the banner was closed', () => {
  new Function(bannerDismissedScript)();
  expect(document.documentElement.classList.contains(bannerDismissedKey)).toBe(false);

  localStorage.setItem(bannerDismissedKey, 'true');
  new Function(bannerDismissedScript)();
  expect(document.documentElement.classList.contains(bannerDismissedKey)).toBe(true);
});
