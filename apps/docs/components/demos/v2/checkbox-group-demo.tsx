import * as Checkbox from '@/components/ui/v2/checkbox';

const notifications = [
  { value: 'comments', label: 'Comments' },
  { value: 'mentions', label: 'Mentions' },
  { value: 'invites', label: 'Invites' },
];

export default function CheckboxGroupDemo() {
  return (
    <div className="flex flex-col gap-3">
      <p id="notify-label" className="text-label-sm text-text-strong-950">Email me about</p>
      <Checkbox.Group
        aria-labelledby="notify-label"
        defaultValue={['mentions']}
        allValues={notifications.map((item) => item.value)}
      >
        <label className="flex items-center gap-2 text-paragraph-sm text-text-strong-950">
          <Checkbox.Root parent />
          All notifications
        </label>
        <div className="flex flex-col gap-3 ps-6">
          {notifications.map((item) => (
            <label key={item.value} className="flex items-center gap-2 text-paragraph-sm text-text-strong-950">
              <Checkbox.Root value={item.value} />
              {item.label}
            </label>
          ))}
        </div>
      </Checkbox.Group>
    </div>
  );
}

export const code = `import * as Checkbox from '@/components/ui/v2/checkbox';

const notifications = [
  { value: 'comments', label: 'Comments' },
  { value: 'mentions', label: 'Mentions' },
  { value: 'invites', label: 'Invites' },
];

export function CheckboxGroupDemo() {
  return (
    <div className="flex flex-col gap-3">
      <p id="notify-label" className="text-label-sm text-text-strong-950">Email me about</p>
      <Checkbox.Group
        aria-labelledby="notify-label"
        defaultValue={['mentions']}
        allValues={notifications.map((item) => item.value)}
      >
        <label className="flex items-center gap-2 text-paragraph-sm text-text-strong-950">
          <Checkbox.Root parent />
          All notifications
        </label>
        <div className="flex flex-col gap-3 ps-6">
          {notifications.map((item) => (
            <label key={item.value} className="flex items-center gap-2 text-paragraph-sm text-text-strong-950">
              <Checkbox.Root value={item.value} />
              {item.label}
            </label>
          ))}
        </div>
      </Checkbox.Group>
    </div>
  );
}`;
