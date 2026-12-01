import { createRef } from 'react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test, vi } from 'vitest';

import PaginationDemo from '@/components/demos/v2/pagination-demo';
import * as Pagination from '@/components/ui/v2/pagination';

const agent = createAgent();

function page(number: number) {
  return screen.getByRole('button', { name: String(number) });
}

function expectPage(number: number) {
  expect(page(number).getAttribute('aria-current')).toBe('page');
  expect(screen.getByText(`Page ${number} of 16`)).toBeTruthy();
  expect(screen.getAllByRole('button').filter((button) => button.getAttribute('aria-current') === 'page'))
    .toHaveLength(1);
}

test('the demo has a named navigation list, one current page, and decorative ellipses', () => {
  render(<PaginationDemo />);
  const navigation = screen.getByRole('navigation', { name: 'Results pages' });
  expect(within(navigation).getByRole('list')).toBeTruthy();
  expectPage(4);
  const ellipses = navigation.querySelectorAll('[data-slot="pagination-ellipsis"]');
  expect(ellipses.length).toBeGreaterThan(0);
  for (const ellipsis of ellipses) {
    expect(ellipsis.getAttribute('aria-hidden')).toBe('true');
  }
  for (const name of ['First page', 'Previous page', 'Next page', 'Last page']) {
    expect(screen.getByRole('button', { name }).hasAttribute('aria-disabled')).toBe(false);
  }
});

test('page buttons and all four navigation controls update the controlled demo', async () => {
  const user = userEvent.setup();
  render(<PaginationDemo />);

  await user.click(page(5));
  expectPage(5);
  await user.click(screen.getByRole('button', { name: 'Next page' }));
  expectPage(6);
  await user.click(screen.getByRole('button', { name: 'Previous page' }));
  expectPage(5);
  await user.click(screen.getByRole('button', { name: 'Last page' }));
  expectPage(16);
  await user.click(screen.getByRole('button', { name: 'First page' }));
  expectPage(1);
});

test('endpoint controls stay focusable and refuse changes past either end', async () => {
  const user = userEvent.setup();
  render(<PaginationDemo />);

  await user.click(screen.getByRole('button', { name: 'First page' }));
  for (const name of ['First page', 'Previous page']) {
    const control = screen.getByRole('button', { name });
    expect(control.getAttribute('aria-disabled')).toBe('true');
    expect(control.hasAttribute('disabled')).toBe(false);
    await user.click(control);
    expectPage(1);
    expect(document.activeElement).toBe(control);
  }

  await user.click(screen.getByRole('button', { name: 'Last page' }));
  for (const name of ['Next page', 'Last page']) {
    const control = screen.getByRole('button', { name });
    expect(control.getAttribute('aria-disabled')).toBe('true');
    expect(control.hasAttribute('disabled')).toBe(false);
    await user.click(control);
    expectPage(16);
    expect(document.activeElement).toBe(control);
  }
});

test('Tab reaches the controls and Enter and Space page without losing focus', async () => {
  const user = userEvent.setup();
  render(<PaginationDemo />);

  await user.tab();
  expect(document.activeElement).toBe(screen.getByRole('button', { name: 'First page' }));
  await user.keyboard('{Enter}');
  expectPage(1);

  await user.tab();
  expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Previous page' }));
  await user.tab();
  expect(document.activeElement).toBe(page(1));
  await user.tab();
  expect(document.activeElement).toBe(page(2));
  await user.keyboard(' ');
  expectPage(2);
  expect(document.activeElement).toBe(page(2));

  await user.click(screen.getByRole('button', { name: 'Next page' }));
  for (let number = 4; number <= 16; number++) {
    await user.keyboard('{Enter}');
    expectPage(number);
    expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Next page' }));
  }
});

test('total, page size, disabled state, and state-based classes reach the SDK parts', async () => {
  const user = userEvent.setup();
  function Results({ disabled = false, total = 95 }: { disabled?: boolean; total?: number }) {
    return (
      <Pagination.Root aria-label="Records pages" total={total} pageSize={20} defaultPage={3} disabled={disabled}>
        <Pagination.List>
          {({ items }) => items.map((item) => (
            <Pagination.Item key={item}>
              {typeof item === 'number' ? (
                <Pagination.Link page={item} className={({ current }) => current ? 'font-bold' : ''} />
              ) : <Pagination.Ellipsis />}
            </Pagination.Item>
          ))}
        </Pagination.List>
      </Pagination.Root>
    );
  }
  const { rerender } = render(<Results disabled />);
  expect(screen.getAllByRole('button')).toHaveLength(5);
  expect(page(3).classList.contains('font-bold')).toBe(true);
  await user.click(page(2));
  expect(page(3).getAttribute('aria-current')).toBe('page');

  rerender(<Results />);
  await user.click(page(2));
  expect(page(2).getAttribute('aria-current')).toBe('page');
  expect(page(3).classList.contains('font-bold')).toBe(false);

  rerender(<Results total={10} />);
  expect(screen.getAllByRole('button')).toHaveLength(1);
  expect(page(1).getAttribute('aria-current')).toBe('page');
});

test('URL links receive generated hrefs and canceled changes prevent navigation', () => {
  const changed = vi.fn((_page, details) => details.cancel());
  const linkRef = createRef<HTMLAnchorElement>();
  render(
    <Pagination.Root pageCount={3} getHref={(page) => `/results?page=${page}`} onPageChange={changed}>
      <Pagination.List>
        <Pagination.Item><Pagination.Previous /></Pagination.Item>
        <Pagination.Item><Pagination.Link page={1} /></Pagination.Item>
        <Pagination.Item>
          <Pagination.Link page={2} render={<a ref={linkRef} data-router-link="" />} />
        </Pagination.Item>
        <Pagination.Item><Pagination.Next /></Pagination.Item>
      </Pagination.List>
    </Pagination.Root>,
  );

  const second = screen.getByRole('link', { name: '2' });
  expect(second.getAttribute('href')).toBe('/results?page=2');
  expect(linkRef.current).toBe(second);
  expect(screen.getByRole('link', { name: 'Next' }).getAttribute('href')).toBe('/results?page=2');
  const previous = screen.getByText('Previous');
  expect(previous.getAttribute('aria-disabled')).toBe('true');
  expect(previous.hasAttribute('href')).toBe(false);

  expect(fireEvent.click(second)).toBe(false);
  expect(changed).toHaveBeenCalledWith(2, expect.objectContaining({ reason: 'item-press' }));
  expect(screen.getByRole('link', { name: '1' }).getAttribute('aria-current')).toBe('page');
});

test('an agent can find the pagination and choose, step, and jump between pages', async () => {
  render(<PaginationDemo />);
  const components = agent.snapshot().filter((entry) => !entry.offPage && entry.component !== 'more');
  for (const entry of components) {
    expect(entry.label, `${entry.component} ${entry.ref} has no name`).toBeTruthy();
  }
  expect(components.map((entry) => entry.label)).toContain('Results pages');

  for (const [action, args, expected] of [
    ['setPage', [8], 8],
    ['next', [], 9],
    ['previous', [], 8],
    ['first', [], 1],
    ['last', [], 16],
  ] as const) {
    const result = await agent.act({ steps: [{ ref: 'Results pages', action, args: [...args] }] });
    expect(result).toMatchObject({ ok: true });
    expectPage(expected);
  }
});
