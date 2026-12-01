import * as Timeline from '@/components/ui/v2/timeline';

const steps = [
  { value: 'planning', title: 'Planning', status: 'complete' },
  { value: 'development', title: 'Development', status: 'complete' },
  { value: 'beta', title: 'Beta testing', status: 'current' },
  { value: 'launch', title: 'Launch', status: 'upcoming' },
] satisfies { value: string; title: string; status: Timeline.TimelineStatus }[];

export default function TimelineTitlesOnlyDemo() {
  return (
    <Timeline.Root aria-label="Release plan">
      {steps.map((step) => (
        <Timeline.Item key={step.value} value={step.value} status={step.status}>
          <Timeline.Marker />
          <Timeline.Connector />
          <Timeline.Title>{step.title}</Timeline.Title>
        </Timeline.Item>
      ))}
    </Timeline.Root>
  );
}

export const code = `import * as Timeline from '@/components/ui/v2/timeline';

const steps = [
  { value: 'planning', title: 'Planning', status: 'complete' },
  { value: 'development', title: 'Development', status: 'complete' },
  { value: 'beta', title: 'Beta testing', status: 'current' },
  { value: 'launch', title: 'Launch', status: 'upcoming' },
] satisfies { value: string; title: string; status: Timeline.TimelineStatus }[];

export function TimelineTitlesOnlyDemo() {
  return (
    <Timeline.Root aria-label="Release plan">
      {steps.map((step) => (
        <Timeline.Item key={step.value} value={step.value} status={step.status}>
          <Timeline.Marker />
          <Timeline.Connector />
          <Timeline.Title>{step.title}</Timeline.Title>
        </Timeline.Item>
      ))}
    </Timeline.Root>
  );
}`;
