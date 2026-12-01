import { render, screen } from '@testing-library/react';
import { expect, test } from 'vitest';

import * as AlertDialog from '@/components/ui/v2/alert-dialog';
import * as ButtonGroup from '@/components/ui/v2/button-group';
import * as Dialog from '@/components/ui/v2/dialog';
import * as Divider from '@/components/ui/v2/divider';
import * as Input from '@/components/ui/v2/input';
import * as Pagination from '@/components/ui/v2/pagination';
import * as Tooltip from '@/components/ui/v2/tooltip';

// Variants v2 brought back from v1. Root-level props reach child parts
// through context, so each test checks a child.

test('ButtonGroup size reaches its items', () => {
  render(
    <ButtonGroup.Root size="xxsmall" aria-label="View">
      <ButtonGroup.Item value="list">List</ButtonGroup.Item>
    </ButtonGroup.Root>,
  );
  const item = screen.getByRole('button', { name: 'List' });
  expect(item.className).toContain('h-6');
  expect(item.className).toContain('text-label-xs');
  expect(item.className).not.toContain('h-9');
});

test('ButtonGroup defaults to small, as before', () => {
  render(
    <ButtonGroup.Root aria-label="View">
      <ButtonGroup.Item value="list">List</ButtonGroup.Item>
    </ButtonGroup.Root>,
  );
  expect(screen.getByRole('button', { name: 'List' }).className).toContain('h-9');
});

test('Input size reaches the control', () => {
  render(
    <Input.Root size="xsmall">
      <Input.Control aria-label="Email" />
    </Input.Root>,
  );
  const control = screen.getByRole('textbox', { name: 'Email' });
  expect(control.className).toContain('h-8');
  expect(control.className).toContain('px-2');
  expect(control.closest('[data-slot="input-group"]')?.className).toContain('rounded-lg');
});

test('Pagination variant reaches its links', () => {
  render(
    <Pagination.Root variant="rounded" pageCount={3} defaultPage={1}>
      <Pagination.List>
        <Pagination.Item>
          <Pagination.Link page={1} />
        </Pagination.Item>
      </Pagination.List>
    </Pagination.Root>,
  );
  const link = document.querySelector('[data-slot="pagination-link"]');
  expect(link?.className).toContain('rounded-full');
  expect(document.querySelector('[data-slot="pagination-list"]')?.className).toContain('gap-2');
});

test('Tooltip light variant styles the content and its arrow', () => {
  render(
    <Tooltip.Root defaultOpen>
      <Tooltip.Trigger>Help</Tooltip.Trigger>
      <Tooltip.Content variant="light" size="medium">
        Saved automatically
      </Tooltip.Content>
    </Tooltip.Root>,
  );
  const content = document.querySelector('[data-slot="tooltip-content"]');
  expect(content?.className).toContain('bg-bg-white-0');
  expect(content?.className).toContain('rounded-xl');
  expect(document.querySelector('[data-slot="tooltip-arrow"]')?.className).toContain('[--arrow:--spacing(2.5)]');
});

test('Divider.Label keeps its text readable, unlike a separator', () => {
  render(<Divider.Label>OR</Divider.Label>);
  const label = screen.getByText('OR');
  expect(label.getAttribute('role')).toBeNull();
  expect(label.className).toContain('before:bg-stroke-soft-200');
});

test('overlay triggers and closes take Button variants', () => {
  render(
    <>
      <Dialog.Root>
        <Dialog.Trigger variant="primary" mode="filled">
          New contact
        </Dialog.Trigger>
      </Dialog.Root>
      <AlertDialog.Root defaultOpen>
        <AlertDialog.Content>
          <AlertDialog.Title>Discard?</AlertDialog.Title>
          <AlertDialog.Close>Keep</AlertDialog.Close>
          <AlertDialog.Close value="confirm" variant="error" mode="filled">
            Discard
          </AlertDialog.Close>
        </AlertDialog.Content>
      </AlertDialog.Root>
    </>,
  );
  expect(screen.getByRole('button', { name: 'New contact' }).className).toContain('bg-primary-base');
  const keep = screen.getByRole('button', { name: 'Keep' });
  expect(keep.className).toContain('ring-stroke-soft-200');
  expect(keep.className).toContain('h-9');
  expect(screen.getByRole('button', { name: 'Discard' }).className).toContain('bg-error-base');
});
