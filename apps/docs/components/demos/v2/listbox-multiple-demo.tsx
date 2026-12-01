import * as Listbox from '@/components/ui/v2/listbox';

const topics = ['Comments', 'Mentions', 'Releases', 'Billing'];

export default function ListboxMultipleDemo() {
  return (
    <Listbox.Root multiple defaultValue={['Mentions']} aria-label="Notification topics" className="w-full max-w-xs">
      {topics.map((topic) => (
        <Listbox.Item key={topic} value={topic}>
          {topic}
          <Listbox.Indicator />
        </Listbox.Item>
      ))}
    </Listbox.Root>
  );
}

export const code = `import * as Listbox from '@/components/ui/v2/listbox';

const topics = ['Comments', 'Mentions', 'Releases', 'Billing'];

export function ListboxMultipleDemo() {
  return (
    <Listbox.Root multiple defaultValue={['Mentions']} aria-label="Notification topics" className="w-full max-w-xs">
      {topics.map((topic) => (
        <Listbox.Item key={topic} value={topic}>
          {topic}
          <Listbox.Indicator />
        </Listbox.Item>
      ))}
    </Listbox.Root>
  );
}`;
