import { renderToStaticMarkup } from 'react-dom/server';
import { render, screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test, vi } from 'vitest';

import RatingDemo from '@/components/demos/v2/rating-demo';
import * as Rating from '@/components/ui/v2/rating';

const agent = createAgent();

function experience() {
  return screen.getByRole('radiogroup', { name: 'Experience rating' });
}

function score(value: number) {
  return within(experience()).getByRole('radio', { name: `${value} ${value === 1 ? 'star' : 'stars'}` });
}

function fills(root = experience()) {
  return Array.from(root.querySelectorAll<HTMLElement>('[data-slot="rating-item"]'),
    (item) => Number(item.style.getPropertyValue('--rating-fill')));
}

test('the demo exposes half-star choices and draws the saved score accurately', () => {
  render(<RatingDemo />);
  expect(within(experience()).getAllByRole('radio')).toHaveLength(10);
  expect(score(3.5).getAttribute('aria-checked')).toBe('true');
  expect(fills()).toEqual([1, 1, 1, 0.5, 0]);
  expect(screen.getByRole('status', { name: 'Selected rating' }).textContent).toBe('3.5 / 5');
});

test('selecting and clearing update the parent and selected radio', async () => {
  const user = userEvent.setup();
  render(<RatingDemo />);

  await user.click(score(4.5));
  expect(score(4.5).getAttribute('aria-checked')).toBe('true');
  expect(screen.getByRole('status', { name: 'Selected rating' }).textContent).toBe('4.5 / 5');
  await user.click(score(4.5));
  expect(within(experience()).getAllByRole('radio').every((radio) => radio.getAttribute('aria-checked') === 'false')).toBe(true);
  expect(screen.getByText('Not rated')).toBeTruthy();

  await user.click(score(2));
  await user.click(screen.getByRole('button', { name: 'Clear rating' }));
  expect(screen.getByText('Not rated')).toBeTruthy();
  expect(screen.getByRole('button', { name: 'Clear rating' }).getAttribute('aria-disabled')).toBe('true');
});

test('Tab enters on the selected half-star, arrows select, and Space clears without extra tab stops', async () => {
  const user = userEvent.setup();
  render(<RatingDemo />);

  await user.tab();
  expect(document.activeElement).toBe(score(3.5));
  await user.keyboard('{ArrowRight}');
  expect(score(4).getAttribute('aria-checked')).toBe('true');
  expect(document.activeElement).toBe(score(4));
  await user.keyboard('{ArrowLeft}');
  expect(score(3.5).getAttribute('aria-checked')).toBe('true');
  await user.keyboard(' ');
  expect(screen.getByText('Not rated')).toBeTruthy();
  await user.tab();
  expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Clear rating' }));
});

test('hover previews the fill while leaving the saved score unchanged', async () => {
  const user = userEvent.setup();
  render(<RatingDemo />);

  await user.hover(score(5));
  expect(fills()).toEqual([1, 1, 1, 1, 1]);
  expect(score(3.5).getAttribute('aria-checked')).toBe('true');
  expect(screen.getByRole('status', { name: 'Selected rating' }).textContent).toBe('3.5 / 5');
  await user.unhover(score(5));
  expect(fills()).toEqual([1, 1, 1, 0.5, 0]);
});

test('read-only averages have a named image and precise fractional fill, while disabled scores cannot change', async () => {
  const user = userEvent.setup();
  render(<RatingDemo />);
  const average = screen.getByRole('img', { name: 'Average rating 4.2 out of 5' });
  expect(within(average).queryAllByRole('radio')).toHaveLength(0);
  const averageFill = fills(average);
  expect(averageFill.slice(0, 4)).toEqual([1, 1, 1, 1]);
  expect(averageFill[4]).toBeCloseTo(0.2);

  const disabled = screen.getByRole('radiogroup', { name: 'Disabled rating' });
  await user.click(within(disabled).getByRole('radio', { name: '4 stars' }));
  expect(within(disabled).getByRole('radio', { name: '2 stars' }).getAttribute('aria-checked')).toBe('true');
  expect(within(disabled).getAllByRole('radio').every((radio) => radio.tabIndex === -1)).toBe(true);
});

test('whole stars submit one score, required blocks an empty selection, and reset restores the default', async () => {
  const user = userEvent.setup();
  const { rerender } = render(
    <form aria-label="Review">
      <Rating.Root aria-label="Service" name="service" required defaultValue={2} max={3} />
      <button type="reset">Reset</button>
    </form>,
  );
  const form = screen.getByRole('form', { name: 'Review' }) as HTMLFormElement;
  expect(screen.getAllByRole('radio')).toHaveLength(3);
  expect([...new FormData(form)]).toEqual([['service', '2']]);
  await user.click(screen.getByRole('radio', { name: '3 stars' }));
  expect(new FormData(form).get('service')).toBe('3');
  await user.click(screen.getByRole('button', { name: 'Reset' }));
  await waitFor(() => expect(new FormData(form).get('service')).toBe('2'));

  rerender(
    <form aria-label="Review">
      <Rating.Root key="empty" aria-label="Service" name="service" required />
    </form>,
  );
  expect(form.checkValidity()).toBe(false);
  expect(new FormData(form).has('service')).toBe(false);

  rerender(
    <form aria-label="Review">
      <Rating.Root key="disabled" aria-label="Service" name="service" disabled defaultValue={2} />
    </form>,
  );
  expect(new FormData(form).has('service')).toBe(false);
});

test('custom item content and score labels work and canceled changes leave the score intact', async () => {
  const user = userEvent.setup();
  const changed = vi.fn<NonNullable<React.ComponentProps<typeof Rating.Root>['onValueChange']>>((_value, details) => details.cancel());
  render(
    <Rating.Root aria-label="Difficulty" max={3} defaultValue={2} getValueLabel={(value, max) => `${value} of ${max}`} onValueChange={changed}>
      <Rating.Item className={({ checked }) => checked ? 'font-bold' : ''}>
        {({ index }) => <span aria-hidden="true">{index}</span>}
      </Rating.Item>
    </Rating.Root>,
  );
  await user.click(screen.getByRole('radio', { name: '3 of 3' }));
  expect(changed).toHaveBeenCalledWith(3, expect.objectContaining({ reason: 'item-press' }));
  expect(screen.getByRole('radio', { name: '2 of 3' }).getAttribute('aria-checked')).toBe('true');
  expect(screen.getByRole('radio', { name: '2 of 3' }).closest('[data-slot="rating-item"]')?.classList.contains('font-bold')).toBe(true);
});

test('server markup includes the selected half-star and decorative icons', () => {
  const host = document.createElement('div');
  host.innerHTML = renderToStaticMarkup(<Rating.Root aria-label="Service" defaultValue={2.5} step={0.5} />);
  const radios = host.querySelectorAll('[role="radio"]');
  expect(radios).toHaveLength(10);
  expect(Array.from(radios).find((radio) => radio.getAttribute('aria-checked') === 'true')?.getAttribute('aria-label')).toBe('2.5 stars');
  expect(host.querySelectorAll('[data-slot="rating-item"] svg')).toHaveLength(10);
});

test('an agent can find each rating, choose a score, and clear it through the demo button', async () => {
  render(<RatingDemo />);
  const components = agent.snapshot().filter((entry) => !entry.offPage && entry.component !== 'more');
  for (const entry of components) {
    expect(entry.label, `${entry.component} ${entry.ref} has no name`).toBeTruthy();
  }
  const labels = components.map((entry) => entry.label);
  for (const label of ['Experience rating', 'Average rating 4.2 out of 5', 'Disabled rating', 'Clear rating']) {
    expect(labels).toContain(label);
  }
  const choose = await agent.act({ steps: [{ ref: 'Experience rating', action: 'setValue', args: [4.5] }] });
  expect(choose).toMatchObject({ ok: true });
  expect(score(4.5).getAttribute('aria-checked')).toBe('true');
  const clear = await agent.act({ steps: [{ ref: 'Clear rating', action: 'press' }] });
  expect(clear).toMatchObject({ ok: true });
  expect(screen.getByText('Not rated')).toBeTruthy();
});
