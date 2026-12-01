import { render } from '@testing-library/react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';

import { Index } from '@/components/demos';

// Every v2 docs demo renders without throwing, and without React or UI SDK
// warnings. UI SDK runs in strict mode in tests, so misuse such as a control
// with no accessible name throws here.

let errors: string[] = [];

beforeEach(() => {
  errors = [];
  vi.spyOn(console, 'error').mockImplementation((...args) => errors.push(args.map(String).join(' ')));
  vi.spyOn(console, 'warn').mockImplementation((...args) => errors.push(args.map(String).join(' ')));
});

afterEach(() => {
  vi.restoreAllMocks();
});

const demos = Object.entries(Index).filter(([name]) => name.startsWith('v2-'));

test.each(demos)('%s renders cleanly', (_name, { component: Demo }) => {
  render(<Demo />);
  expect(errors).toEqual([]);
});
