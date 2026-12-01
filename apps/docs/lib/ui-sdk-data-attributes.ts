export type DataAttribute = {
  name: string;
  values: string[];
  description: string;
};

export type PartDataAttributes = {
  part: string;
  slot: string;
  attributes: DataAttribute[];
};

export function parseDataAttributes(markdown: string): PartDataAttributes[] {
  const section = /^## Data Attributes\n([\s\S]*?)(?=^## |(?![\s\S]))/m.exec(markdown)?.[1];
  if (!section) return [];

  const parts: PartDataAttributes[] = [];
  let current: PartDataAttributes | undefined;

  for (const line of section.split('\n')) {
    const heading = /^### (\w+)\s*$/.exec(line);
    if (heading) {
      current = { part: heading[1], slot: '', attributes: [] };
      parts.push(current);
      continue;
    }
    if (!current) continue;

    const slot = /^`\[data-slot="([a-z0-9-]+)"\]`$/.exec(line);
    if (slot) {
      current.slot = slot[1];
      continue;
    }

    const attribute = /^- `(data-[a-z0-9-]+)`(?: \(((?:`[^`]*`(?:, )?)+)\))?(?:: (.*))?$/.exec(line);
    if (attribute) {
      current.attributes.push({
        name: attribute[1],
        values: attribute[2] ? [...attribute[2].matchAll(/`([^`]*)`/g)].map((match) => match[1]) : [],
        description: attribute[3] ?? '',
      });
    }
  }

  return parts.filter((part) => part.slot);
}

export type PartName = {
  name: string;
  renderedInside?: string;
};

export type WrapperParts = {
  entries: string[];
  names: Map<string, PartName>;
};

export function readWrapperParts(source: string, namespace: string): WrapperParts {
  const entries: string[] = [];
  const localToPart = new Map<string, string>();

  for (const match of source.matchAll(/import\s*(?:type\s*)?\{([^}]*)\}\s*from\s*'@ui-sdk\/react\/([\w-]+)'/g)) {
    if (match[2] === 'agent') continue;
    if (!entries.includes(match[2])) entries.push(match[2]);
    for (const specifier of match[1].split(',')) {
      const [imported, local = imported] = specifier.trim().replace(/^type\s+/, '').split(/\s+as\s+/);
      if (/^[A-Z]/.test(imported)) localToPart.set(local, imported);
    }
  }

  const exported = new Set<string>();
  for (const match of source.matchAll(/^export\s*\{([^}]*)\}\s*;/gm)) {
    for (const name of match[1].split(',')) if (name.trim()) exported.add(name.trim());
  }

  const names = new Map<string, PartName>();
  const functions = [...source.matchAll(/^function (\w+)/gm)];
  functions.forEach((fn, index) => {
    if (!exported.has(fn[1])) return;
    const body = source.slice(fn.index, functions[index + 1]?.index ?? source.length);
    const rendered = [...body.matchAll(/<(\w+)/g)]
      .map((tag) => localToPart.get(tag[1]))
      .filter((part): part is string => Boolean(part));
    const [primary, ...inner] = rendered;
    if (primary && !names.has(primary)) names.set(primary, { name: `${namespace}.${fn[1]}` });
    for (const part of inner) {
      if (!names.has(part)) names.set(part, { name: part, renderedInside: `${namespace}.${fn[1]}` });
    }
  });

  for (const match of source.matchAll(/^export\s*\{([^}]*)\}\s*from\s*'@ui-sdk\/react\/[\w-]+'/gm)) {
    for (const specifier of match[1].split(',')) {
      const [imported, alias = imported] = specifier.trim().split(/\s+as\s+/);
      if (/^[A-Z]/.test(imported) && !names.has(imported)) names.set(imported, { name: `${namespace}.${alias}` });
    }
  }

  for (const part of localToPart.values()) {
    if (!names.has(part)) names.set(part, { name: part });
  }

  return { entries, names };
}

export function namespaceFor(file: string) {
  return file
    .replace(/^.*\//, '')
    .replace(/\.tsx$/, '')
    .split('-')
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join('');
}
