import { describe, expect, it } from 'vitest';

import { installDevArgs } from './install';

describe('installDevArgs', () => {
  it('uses each package manager’s dev-dependency flag', () => {
    const packages = ['tailwindcss@latest'];

    expect(installDevArgs('npm', packages)).toEqual([
      'i',
      '--save-dev',
      'tailwindcss@latest',
    ]);
    expect(installDevArgs('pnpm', packages)).toEqual([
      'add',
      '-D',
      'tailwindcss@latest',
    ]);
    expect(installDevArgs('yarn', packages)).toEqual([
      'add',
      '-D',
      'tailwindcss@latest',
    ]);
    expect(installDevArgs('bun', packages)).toEqual([
      'add',
      '-d',
      'tailwindcss@latest',
    ]);
  });
});
