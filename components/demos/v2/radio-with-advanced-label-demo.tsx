import * as Radio from '@/components/ui/v2/radio';
import * as Label from '@/components/ui/v2/label';

const plans = [
  { value: 'starter', label: 'Starter', note: 'Free', description: 'For individuals trying things out.' },
  { value: 'team', label: 'Team', note: '$12 a seat', description: 'Shared projects and roles for growing teams.' },
];

export default function RadioWithAdvancedLabelDemo() {
  return (
    <Radio.Group defaultValue="team" aria-label="Plan" className="flex w-full max-w-sm flex-col gap-5">
      {plans.map((plan) => (
        <div key={plan.value} className="flex items-start gap-2">
          <Radio.Item value={plan.value} id={`plan-${plan.value}`} aria-describedby={`plan-${plan.value}-description`} />
          <div className="flex flex-col gap-1">
            <Label.Root htmlFor={`plan-${plan.value}`} className="text-paragraph-sm">
              {plan.label}
              <Label.Sub>({plan.note})</Label.Sub>
            </Label.Root>
            <p id={`plan-${plan.value}-description`} className="text-paragraph-xs text-text-sub-600">
              {plan.description}
            </p>
          </div>
        </div>
      ))}
    </Radio.Group>
  );
}

export const code = `import * as Radio from '@/components/ui/v2/radio';
import * as Label from '@/components/ui/v2/label';

const plans = [
  { value: 'starter', label: 'Starter', note: 'Free', description: 'For individuals trying things out.' },
  { value: 'team', label: 'Team', note: '$12 a seat', description: 'Shared projects and roles for growing teams.' },
];

export function RadioWithAdvancedLabelDemo() {
  return (
    <Radio.Group defaultValue="team" aria-label="Plan" className="flex w-full max-w-sm flex-col gap-5">
      {plans.map((plan) => (
        <div key={plan.value} className="flex items-start gap-2">
          <Radio.Item value={plan.value} id={\`plan-\${plan.value}\`} aria-describedby={\`plan-\${plan.value}-description\`} />
          <div className="flex flex-col gap-1">
            <Label.Root htmlFor={\`plan-\${plan.value}\`} className="text-paragraph-sm">
              {plan.label}
              <Label.Sub>({plan.note})</Label.Sub>
            </Label.Root>
            <p id={\`plan-\${plan.value}-description\`} className="text-paragraph-xs text-text-sub-600">
              {plan.description}
            </p>
          </div>
        </div>
      ))}
    </Radio.Group>
  );
}`;
