import * as Tree from '@/components/ui/v2/tree';

export default function TreeFromPathsDemo() {
  return (
    <Tree.Root
      aria-label="Project files"
      paths={['app/layout.tsx', 'app/page.tsx', 'components/button.tsx', 'package.json']}
      defaultExpanded={['app']}
      className="max-w-xs"
    />
  );
}

export const code = `import * as Tree from '@/components/ui/v2/tree';

export function TreeFromPathsDemo() {
  return (
    <Tree.Root
      aria-label="Project files"
      paths={['app/layout.tsx', 'app/page.tsx', 'components/button.tsx', 'package.json']}
      defaultExpanded={['app']}
      className="max-w-xs"
    />
  );
}`;
