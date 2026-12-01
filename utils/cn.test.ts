import { expect, test } from 'vitest';

import { cn } from '@/utils/cn';

test('joins conditional classes like clsx', () => {
  const hidden = Math.random() > 2;
  expect(cn('px-2', hidden && 'hidden', null, undefined, ['py-1', { 'font-medium': true, italic: false }])).toBe(
    'px-2 py-1 font-medium',
  );
});

test('lets the later Tailwind class win a conflict', () => {
  expect(cn('px-2 py-1', 'p-3')).toBe('p-3');
  expect(cn('bg-bg-weak-50 hover:bg-bg-weak-50', 'bg-bg-white-0')).toBe('hover:bg-bg-weak-50 bg-bg-white-0');
  expect(cn('ps-3 pe-2.5', 'ps-9')).toBe('pe-2.5 ps-9');
});

test('lets a later inline shorthand replace an earlier start or end class', () => {
  expect(cn('ps-6', 'px-3.5')).toBe('px-3.5');
  expect(cn('start-2/3', 'inset-x-0')).toBe('inset-x-0');
});

test('treats the design system text styles as font sizes', () => {
  expect(cn('text-paragraph-sm', 'text-label-xs')).toBe('text-label-xs');
  expect(cn('text-title-h1', 'text-subheading-2xs')).toBe('text-subheading-2xs');
  expect(cn('text-label-2xs', 'text-doc-paragraph')).toBe('text-doc-paragraph');
  expect(cn('text-ln-paragraph-sm', 'text-ln-title-h6')).toBe('text-ln-title-h6');
});

test('keeps a text style and a text colour together', () => {
  expect(cn('text-paragraph-sm text-text-strong-950', 'text-text-sub-600')).toBe('text-paragraph-sm text-text-sub-600');
  expect(cn('text-text-sub-600 text-label-sm', 'text-label-xs')).toBe('text-text-sub-600 text-label-xs');
  expect(cn('text-label-sm', 'data-placeholder:text-text-sub-600')).toBe('text-label-sm data-placeholder:text-text-sub-600');
});

test('merges design system ring colours', () => {
  expect(cn('ring-1 ring-stroke-soft-200', 'ring-transparent')).toBe('ring-1 ring-transparent');
});

test('does not know the custom radius and shadow names, so both classes stay', () => {
  expect(cn('rounded-10', 'rounded-2xl')).toBe('rounded-10 rounded-2xl');
  expect(cn('shadow-regular-xs', 'shadow-none')).toBe('shadow-regular-xs shadow-none');
});
