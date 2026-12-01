import * as ColorPicker from '@/components/ui/v2/color-picker';

const presets = ['#ef4444', '#f97316', '#22c55e', '#0ea5e9', '#6366f1', '#ec4899'];

export default function ColorPickerChannelInputsDemo() {
  return (
    <ColorPicker.Root aria-label="Label color" space="srgb" format="hex" defaultValue="#0ea5e9" className="w-full max-w-xs">
      <ColorPicker.Swatches aria-label="Presets">
        {presets.map((preset) => (
          <ColorPicker.SwatchItem key={preset} value={preset} />
        ))}
      </ColorPicker.Swatches>
      <div className="grid grid-cols-3 gap-2">
        <ColorPicker.ChannelInput channel="red" aria-label="Red" />
        <ColorPicker.ChannelInput channel="green" aria-label="Green" />
        <ColorPicker.ChannelInput channel="blue" aria-label="Blue" />
      </div>
    </ColorPicker.Root>
  );
}

export const code = `import * as ColorPicker from '@/components/ui/v2/color-picker';

const presets = ['#ef4444', '#f97316', '#22c55e', '#0ea5e9', '#6366f1', '#ec4899'];

export function ColorPickerChannelInputsDemo() {
  return (
    <ColorPicker.Root aria-label="Label color" space="srgb" format="hex" defaultValue="#0ea5e9" className="w-full max-w-xs">
      <ColorPicker.Swatches aria-label="Presets">
        {presets.map((preset) => (
          <ColorPicker.SwatchItem key={preset} value={preset} />
        ))}
      </ColorPicker.Swatches>
      <div className="grid grid-cols-3 gap-2">
        <ColorPicker.ChannelInput channel="red" aria-label="Red" />
        <ColorPicker.ChannelInput channel="green" aria-label="Green" />
        <ColorPicker.ChannelInput channel="blue" aria-label="Blue" />
      </div>
    </ColorPicker.Root>
  );
}`;
