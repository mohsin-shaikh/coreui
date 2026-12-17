import { useEffect, useState } from 'react';
import type { AgentComponent, AgentStep } from '@ui-sdk/react/agent';

import { agent, answer, getDecision, subscribe } from './agent';

const scripts: { title: string; detail: string; steps: AgentStep[] }[] = [
  {
    title: 'Update the project',
    detail: 'Sets the name, visibility, notifications, changelog, and storage, then saves.',
    steps: [
      { ref: 'Project name', action: 'setValue', args: ['Atlas'] },
      { ref: 'Visibility', action: 'setValue', args: ['Public'] },
      { ref: 'Email notifications', action: 'setChecked', args: [true] },
      { ref: 'Publish the changelog', action: 'setChecked', args: [true] },
      { ref: 'Storage reading', action: 'setValue', args: [200] },
      { ref: 'Save project', action: 'press' },
    ],
  },
  {
    title: 'Set the access key',
    detail: 'Writes a secret. The snapshot shows [redacted], not the key.',
    steps: [{ ref: 'Access key', action: 'setValue', args: ['local-demo-key'] }],
  },
  {
    title: 'Try the native field',
    detail: 'Asks to fill Legacy note. That control is not an SDK field, so the step fails.',
    steps: [{ ref: 'Legacy note', action: 'setValue', args: ['from the agent'] }],
  },
  {
    title: 'Advance publish',
    detail: 'Presses the button that moves the progress bar. The bar itself has no setValue.',
    steps: [{ ref: 'Advance publish', action: 'press' }],
  },
  {
    title: 'Delete the project',
    detail: 'Presses a control marked for confirmation. The bridge waits for Allow.',
    steps: [{ ref: 'Delete project', action: 'press' }],
  },
];

function listed(entries: AgentComponent[]) {
  return entries.filter((entry) => !entry.offPage && entry.component !== 'more' && entry.component !== 'closed');
}

function shownValue(entry: AgentComponent) {
  if ('value' in entry) return entry.value;
  if ('checked' in entry) return entry.checked;
  if ('open' in entry) return entry.open;
  return undefined;
}

export function Panel() {
  const [entries, setEntries] = useState<AgentComponent[]>(() => listed(agent.snapshot()));
  const [decision, setDecision] = useState(getDecision);
  const [log, setLog] = useState('The bridge is on window.agent. Snapshot, query, and act are available in the console.');
  const [busy, setBusy] = useState(false);
  const [ref, setRef] = useState('Project name');
  const [action, setAction] = useState('setValue');
  const [args, setArgs] = useState('["Atlas"]');

  function refresh() {
    setEntries(listed(agent.snapshot()));
    setDecision(getDecision());
  }

  useEffect(() => {
    refresh();
    return agent.subscribe(refresh);
  }, []);

  useEffect(() => subscribe(refresh), []);

  async function run(steps: AgentStep[]) {
    setBusy(true);
    try {
      const result = await agent.act({ steps });
      setLog(JSON.stringify(result, null, 2));
    } catch (error) {
      setLog(error instanceof Error ? error.message : String(error));
    } finally {
      setBusy(false);
      refresh();
    }
  }

  function runCustom() {
    let parsed: unknown[] = [];
    if (args.trim()) {
      const value = JSON.parse(args) as unknown;
      if (!Array.isArray(value)) throw new Error('Args must be a JSON array.');
      parsed = value;
    }
    void run([{ ref, action, args: parsed }]);
  }

  return (
    <aside className="flex flex-col gap-5">
      <div>
        <h2 className="text-label-md text-text-strong-950">Agent bridge</h2>
        <p className="mt-1 text-paragraph-xs text-text-sub-600">
          These buttons call the same <code>snapshot</code> and <code>act</code> an agent would. The divider on the left is rendered and does not appear below.
        </p>
      </div>

      {decision && (
        <div className="rounded-10 bg-warning-lighter p-3 text-paragraph-sm text-text-strong-950">
          <p>{decision.step.confirm}</p>
          <div className="mt-3 flex gap-2">
            <button type="button" className="rounded-lg bg-bg-strong-950 px-3 py-1.5 text-label-xs text-text-white-0" onClick={() => answer(true)}>
              Allow
            </button>
            <button type="button" className="rounded-lg bg-bg-white-0 px-3 py-1.5 text-label-xs text-text-strong-950 ring-1 ring-stroke-soft-200" onClick={() => answer(false)}>
              Refuse
            </button>
          </div>
        </div>
      )}

      <div className="flex flex-col gap-2">
        {scripts.map((script) => (
          <button
            key={script.title}
            type="button"
            disabled={busy || decision !== null}
            className="rounded-10 bg-bg-white-0 px-3 py-2 text-left ring-1 ring-stroke-soft-200 disabled:opacity-50"
            onClick={() => void run(script.steps)}
          >
            <span className="block text-label-sm text-text-strong-950">{script.title}</span>
            <span className="mt-0.5 block text-paragraph-xs text-text-sub-600">{script.detail}</span>
          </button>
        ))}
      </div>

      <form
        className="flex flex-col gap-2"
        onSubmit={(event) => {
          event.preventDefault();
          try {
            runCustom();
          } catch (error) {
            setLog(error instanceof Error ? error.message : String(error));
          }
        }}
      >
        <p className="text-label-xs text-text-sub-600">One step</p>
        <input className="h-9 rounded-lg bg-bg-white-0 px-2 text-paragraph-xs ring-1 ring-stroke-soft-200" value={ref} onChange={(event) => setRef(event.target.value)} aria-label="Component label" />
        <input className="h-9 rounded-lg bg-bg-white-0 px-2 text-paragraph-xs ring-1 ring-stroke-soft-200" value={action} onChange={(event) => setAction(event.target.value)} aria-label="Action" />
        <input className="h-9 rounded-lg bg-bg-white-0 px-2 text-paragraph-xs ring-1 ring-stroke-soft-200" value={args} onChange={(event) => setArgs(event.target.value)} aria-label="JSON arguments" />
        <button type="submit" disabled={busy || decision !== null} className="h-9 rounded-lg bg-bg-strong-950 text-label-xs text-text-white-0 disabled:opacity-50">
          Run step
        </button>
      </form>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <p className="text-label-xs text-text-sub-600">On the page</p>
          <button type="button" className="text-label-xs text-primary-base" onClick={refresh}>
            Refresh
          </button>
        </div>
        <ul className="flex flex-col gap-2">
          {entries.map((entry) => (
            <li key={entry.ref} className="rounded-lg bg-bg-white-0 px-3 py-2 ring-1 ring-stroke-soft-200">
              <p className="text-label-xs text-text-strong-950">{entry.label ?? '(no name)'}</p>
              <p className="text-paragraph-xs text-text-sub-600">
                {entry.component}
                {shownValue(entry) !== undefined ? ` · ${JSON.stringify(shownValue(entry))}` : ''}
                {entry.confirm ? ` · confirm: ${entry.confirm}` : ''}
              </p>
              <p className="text-paragraph-xs text-text-soft-400">{entry.actions.join(', ') || 'no actions'}</p>
            </li>
          ))}
        </ul>
      </div>

      <pre className="max-h-64 overflow-auto whitespace-pre-wrap rounded-10 bg-bg-strong-950 p-3 text-paragraph-xs text-text-white-0">{log}</pre>
    </aside>
  );
}
