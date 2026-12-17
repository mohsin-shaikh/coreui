import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { defineConfig, type Options } from 'tsup';

const require = createRequire(import.meta.url);

const inlineTokens: NonNullable<Options['esbuildPlugins']>[number] = {
  name: 'inline-coreui-tokens',
  setup(build) {
    build.onResolve({ filter: /^@coreui\/tokens\/theme$/ }, (args) => ({
      path: args.path,
      namespace: 'coreui-tokens-text',
    }));

    build.onLoad({ filter: /.*/, namespace: 'coreui-tokens-text' }, () => {
      const css = readFileSync(require.resolve('@coreui/tokens/coreui.css'), 'utf8');
      return {
        contents: `export default ${JSON.stringify(css)};`,
        loader: 'js',
      };
    });
  },
};

export default defineConfig({
  entry: ['src/index.ts'],
  format: ['esm'],
  target: 'node20',
  clean: true,
  splitting: false,
  esbuildPlugins: [inlineTokens],
});
