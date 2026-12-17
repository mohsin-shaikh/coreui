const BODY_STYLES = `/* CoreUI Body Styles */
body {
  background: var(--color-bg-white-0);
  color: var(--color-text-strong-950);
  font-family: Inter, Arial, Helvetica, sans-serif;
  margin: 0;
  padding: 0;
}
`;

export function buildGlobalsCss(tokensCss: string) {
  return `@layer ui-sdk;

@import 'tailwindcss';

${tokensCss.trim()}

${BODY_STYLES}`;
}

export const POSTCSS_CONFIG = `const config = {
  plugins: {
    '@tailwindcss/postcss': {},
  },
};

export default config;
`;
