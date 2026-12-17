import { describe, expect, it } from 'vitest';

import { getPackageInfo } from './package-info';

describe('getPackageInfo', () => {
  it('reads this package, not the project the command runs in', () => {
    expect(getPackageInfo()).toMatchObject({
      name: '@coreui/cli',
      version: '0.0.20',
    });
  });
});
