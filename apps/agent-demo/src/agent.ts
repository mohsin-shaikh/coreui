import { createAgent, type AgentAction } from '@ui-sdk/react/agent';

type Decision = {
  step: AgentAction;
  resolve: (allowed: boolean) => void;
};

let decision: Decision | null = null;
const listeners = new Set<() => void>();

function emit() {
  for (const listener of listeners) listener();
}

export const agent = createAgent({
  allow: (step) => {
    if (!step.confirm) return true;
    return new Promise((resolve) => {
      decision = { step, resolve };
      emit();
    });
  },
});

export type Agent = typeof agent;

export function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

export function getDecision() {
  return decision;
}

export function answer(allowed: boolean) {
  const current = decision;
  decision = null;
  emit();
  current?.resolve(allowed);
}
