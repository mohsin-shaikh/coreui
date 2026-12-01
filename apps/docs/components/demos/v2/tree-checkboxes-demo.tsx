import * as Tree from '@/components/ui/v2/tree';

const topics: Tree.TreeItemData[] = [
  { value: 'design', label: 'Design', children: [{ value: 'typography', label: 'Typography' }, { value: 'color', label: 'Color' }] },
  { value: 'development', label: 'Development', children: [{ value: 'react', label: 'React' }, { value: 'accessibility', label: 'Accessibility' }] },
];

export default function TreeCheckboxesDemo() {
  return (
    <Tree.Root
      mode="none"
      checkable
      aria-label="Topics"
      items={topics}
      defaultExpanded={['design', 'development']}
      defaultChecked={['typography']}
      className="max-w-xs"
    />
  );
}

export const code = `import * as Tree from '@/components/ui/v2/tree';

const topics: Tree.TreeItemData[] = [
  { value: 'design', label: 'Design', children: [{ value: 'typography', label: 'Typography' }, { value: 'color', label: 'Color' }] },
  { value: 'development', label: 'Development', children: [{ value: 'react', label: 'React' }, { value: 'accessibility', label: 'Accessibility' }] },
];

export function TreeCheckboxesDemo() {
  return (
    <Tree.Root
      mode="none"
      checkable
      aria-label="Topics"
      items={topics}
      defaultExpanded={['design', 'development']}
      defaultChecked={['typography']}
      className="max-w-xs"
    />
  );
}`;
