import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';

/**
 * v2 wraps UI SDK. These checks catch a wrapper that quietly loses something
 * the SDK offers: a part or helper it never wraps or re-exports, or a
 * `className` / `children` that can no longer read the component's state.
 */

const v2Dir = join(process.cwd(), 'src');
const sdkDist = join(process.cwd(), 'node_modules/@ui-sdk/react/dist');

/** SDK exports a wrapper deliberately doesn't offer, each with the reason. */
const notWrapped: Record<string, Record<string, string>> = {
  'alert-dialog': {
    confirm: 'Renders UI SDK\'s built-in unstyled dialog. Use createConfirm with the styled Alert Dialog instead',
  },
  command: {
    CommandItems: 'Renders bare commands. Styled lists render from the List state.items, as UI SDK recommends',
  },
  'date-picker': Object.fromEntries(
    [
      'CalendarDay',
      'CalendarGrid',
      'CalendarHeading',
      'CalendarMonthSelect',
      'CalendarNext',
      'CalendarPrevious',
      'CalendarWeekday',
      'CalendarWeekdays',
      'CalendarWeeks',
      'CalendarYearSelect',
    ].map((part) => [part, 'Provided by the v2 Calendar wrapper']),
  ),
  menubar: { MenuContextTrigger: 'Right-click menus use Dropdown.ContextTrigger' },
  'progress-circle': {
    ProgressIndicator: 'The ring is drawn with its own SVG',
    ProgressTrack: 'The ring is drawn with its own SVG',
  },
};

/** SDK parts whose `className` only accepts a string, so `cn(…, className)` is right. */
const stringClassNameParts = new Set(['preferences:Preferences']);

/** SDK roots that render no element, so the wrapper's `className` is a string on its own div. */
const stringClassNameFiles = new Set(['select']);

const wrappers = readdirSync(v2Dir)
  .filter((file) => file.endsWith('.tsx') && !file.endsWith('.test.tsx'))
  .map((file) => ({ name: file.slice(0, -4), source: readFileSync(join(v2Dir, file), 'utf8') }));

function names(list: string) {
  return list
    .split(',')
    .map((name) => name.trim().replace(/^type\s+/, ''))
    .filter(Boolean);
}

/** `{ local name -> SDK module }` for everything imported or re-exported from UI SDK. */
function sdkImports(source: string) {
  const used = new Set<string>();
  const modules = new Set<string>();
  for (const match of source.matchAll(/(?:import|export)\s*(?:type\s*)?\{([^}]*)\}\s*from\s*'@ui-sdk\/react\/([\w-]+)'/g)) {
    if (match[2] === 'agent') continue;
    modules.add(match[2]);
    for (const name of names(match[1])) used.add(name.split(/\s+as\s+/)[0]);
  }
  return { used, modules };
}

/** Names a wrapper exports, after `as` renames. */
function wrapperExports(source: string) {
  const exported = new Set<string>();
  for (const match of source.matchAll(/^export\s*(?:type\s*)?\{([^}]*)\}/gm)) {
    for (const name of names(match[1])) exported.add(name.split(/\s+as\s+/).pop()!);
  }
  return exported;
}

const pascal = (module: string) =>
  module
    .split('-')
    .map((word) => word[0].toUpperCase() + word.slice(1))
    .join('');

/** `SelectItems` is covered when the select wrapper exports its own styled `Items`. */
function replacedBy(part: string, modules: Set<string>, exported: Set<string>) {
  return [...modules].some((module) => {
    const prefix = pascal(module);
    return part.startsWith(prefix) && exported.has(part.slice(prefix.length));
  });
}

function sdkExports(module: string) {
  const file = join(sdkDist, `${module}.d.ts`);
  if (!existsSync(file)) return new Set<string>();
  const source = readFileSync(file, 'utf8');
  const exported = new Set<string>();
  for (const match of source.matchAll(/^export \{([^}]*)\}(?: from "[^"]+")?;/gm)) {
    for (const name of names(match[1])) {
      if (match[1].includes(`type ${name}`)) continue;
      exported.add(name.split(/\s+as\s+/).pop()!);
    }
  }
  for (const match of source.matchAll(/^export (?:declare )?(?:function|const) (\w+)/gm)) exported.add(match[1]);
  return exported;
}

test('every wrapper offers what its UI SDK module exports, or says why it does not', () => {
  const missing: Record<string, string[]> = {};

  for (const { name, source } of wrappers) {
    const { used, modules } = sdkImports(source);
    const exported = wrapperExports(source);
    const gaps = [...modules]
      .flatMap((module) => [...sdkExports(module)])
      .filter((part) => !used.has(part) && !replacedBy(part, modules, exported));
    if (gaps.length) missing[name] = [...new Set(gaps)].sort();
  }

  const listed = Object.fromEntries(
    Object.entries(notWrapped).map(([name, parts]) => [name, Object.keys(parts).sort()]),
  );
  expect(missing).toEqual(listed);
});

test("a wrapped part's className can still read the part's state", () => {
  for (const { name, source } of wrappers) {
    const { used } = sdkImports(source);
    for (const match of source.matchAll(/<([A-Z]\w*)\b[^<]*?className=\{cn\(([\s\S]*?)\)\}/g)) {
      const [, part, args] = match;
      if (!used.has(part) || stringClassNameParts.has(`${name}:${part}`)) continue;
      expect(args.trim().endsWith('className,') || args.trim().endsWith('className'), `${name}: <${part}> passes className to cn directly`).toBe(false);
    }
    if (!stringClassNameFiles.has(name)) {
      expect(source, `${name} narrows className to a string`).not.toMatch(/className\?:\s*string\b/);
    }
  }
});

test("a wrapped part's children can still read the part's state", () => {
  for (const { name, source } of wrappers) {
    expect(source, `${name} narrows children to React.ReactNode`).not.toMatch(/Omit<.*'children'/);
  }
});
