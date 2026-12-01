import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from 'vitest';

/**
 * v2 wraps UI SDK. These checks catch a wrapper that quietly loses something
 * the SDK offers: a part or helper it never wraps or re-exports, or a
 * `className` / `children` that can no longer read the component's state.
 */

const v2Dir = join(process.cwd(), 'components/ui/v2');
const sdkDist = join(process.cwd(), 'node_modules/@ui-sdk/react/dist');

/**
 * SDK exports a wrapper doesn't offer yet, each with the reason. Remove an
 * entry when the wrapper gains it; the test fails while a stale entry remains.
 */
const notYetWrapped: Record<string, Record<string, string>> = {
  'alert-dialog': {
    AlertDialogShortcut: 'To style: keyboard shortcut that opens the dialog',
    confirm: 'To add: imperative confirm helper',
  },
  autocomplete: {
    AutocompleteArrow: 'To style: popup arrow',
    AutocompleteItems: 'To add: render options from data',
  },
  'color-picker': { ColorPickerChannelInput: 'To style: numeric input for one channel' },
  combobox: {
    ComboboxArrow: 'To style: popup arrow',
    ComboboxChipsOverflow: 'To style: keep chips on one line',
    ComboboxItems: 'To add: render options from data',
    ComboboxValueIcon: 'To style: icon of the selected value',
  },
  command: { CommandItems: 'To add: render commands from data' },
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
    ].map((part) => [part, 'Intentional: provided by the v2 Calendar wrapper']),
  ),
  dialog: { DialogShortcut: 'To style: keyboard shortcut that opens the dialog' },
  drawer: {
    DrawerHandle: 'To style: drag handle that resizes the sheet',
    DrawerOutlet: 'To style: scales the page behind the drawer',
    DrawerShortcut: 'To style: keyboard shortcut that opens the drawer',
    sheetPhysics: 'To add: motion presets for the sheet',
  },
  dropdown: { MenuItems: 'To add: render items from data' },
  listbox: { ListboxItems: 'To add: render options from data' },
  menubar: {
    MenuContextTrigger: 'To style: context menu trigger',
    MenuGroup: 'To style: labelled group of items',
    MenuItemIcon: 'To style: item icon',
    MenuItems: 'To add: render items from data',
  },
  'number-input': {
    NumberInputScrubArea: 'To style: drag to change the value',
    NumberInputScrubAreaCursor: 'To style: cursor shown while scrubbing',
  },
  popover: { PopoverShortcut: 'To style: keyboard shortcut that opens the popover' },
  'progress-circle': {
    ProgressIndicator: 'Intentional: the ring is drawn with its own SVG',
    ProgressTrack: 'Intentional: the ring is drawn with its own SVG',
  },
  select: {
    SelectArrow: 'To style: popup arrow',
    SelectItemIcon: 'To style: item icon',
    SelectItems: 'To add: render options from data',
    SelectStatus: 'To style: loading state and result counts',
    SelectValueIcon: 'To style: icon of the selected value',
  },
  slider: { SliderValue: 'To style: shows the current value' },
  tooltip: { TooltipShortcut: 'To style: keyboard shortcut shown in the tooltip' },
  tree: { TreeItems: 'To add: render items from data' },
};

/** SDK parts whose `className` only accepts a string, so `cn(…, className)` is right. */
const stringClassNameParts = new Set(['preferences:Preferences']);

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

test('every wrapper offers what its UI SDK module exports, or says why not', () => {
  const missing: Record<string, string[]> = {};

  for (const { name, source } of wrappers) {
    const { used, modules } = sdkImports(source);
    const gaps = [...modules].flatMap((module) => [...sdkExports(module)]).filter((part) => !used.has(part));
    if (gaps.length) missing[name] = [...new Set(gaps)].sort();
  }

  const listed = Object.fromEntries(
    Object.entries(notYetWrapped).map(([name, parts]) => [name, Object.keys(parts).sort()]),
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
    expect(source, `${name} narrows className to a string`).not.toMatch(/className\?:\s*string;/);
  }
});

test("a wrapped part's children can still read the part's state", () => {
  for (const { name, source } of wrappers) {
    expect(source, `${name} narrows children to React.ReactNode`).not.toMatch(/Omit<.*'children'/);
  }
});
