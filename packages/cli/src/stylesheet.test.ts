import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { describe, expect, it } from 'vitest';

import { buildGlobalsCss } from './stylesheet';

const require = createRequire(import.meta.url);

describe('buildGlobalsCss', () => {
  it('wraps the token theme the way the docs install step does', () => {
    const tokens = require.resolve('@coreui/tokens/coreui.css');
    const css = buildGlobalsCss(readFileSync(tokens, 'utf8'));

    expect(css.startsWith("@layer ui-sdk;\n\n@import 'tailwindcss';\n\n@theme {")).toBe(
      true,
    );
    expect(css).toContain('--color-gray-950: #171717;');
    expect(css).toContain('font-family: Inter, Arial, Helvetica, sans-serif;');
    expect(css).not.toContain('<%');
  });
});
