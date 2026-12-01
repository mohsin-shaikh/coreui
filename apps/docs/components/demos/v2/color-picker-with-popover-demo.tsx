import * as ColorPicker from '@/components/ui/v2/color-picker';
import * as Popover from '@/components/ui/v2/popover';

export default function ColorPickerWithPopoverDemo() {
  return (
    <ColorPicker.Root defaultValue="#335cff" format="hex">
      <Popover.Root>
        <Popover.Trigger className="gap-2">
          <ColorPicker.Swatch aria-hidden="true" className="size-5 rounded" />
          Brand color
        </Popover.Trigger>
        <Popover.Content className="flex w-64 flex-col gap-3">
          <ColorPicker.Area aria-label="Color area">
            <ColorPicker.AreaThumb aria-label="Saturation and brightness" />
          </ColorPicker.Area>
          <ColorPicker.Slider channel="hue">
            <ColorPicker.SliderThumb aria-label="Hue" />
          </ColorPicker.Slider>
          <ColorPicker.Input aria-label="Hex color" />
        </Popover.Content>
      </Popover.Root>
    </ColorPicker.Root>
  );
}

export const code = `import * as ColorPicker from '@/components/ui/v2/color-picker';
import * as Popover from '@/components/ui/v2/popover';

export function ColorPickerWithPopoverDemo() {
  return (
    <ColorPicker.Root defaultValue="#335cff" format="hex">
      <Popover.Root>
        <Popover.Trigger className="gap-2">
          <ColorPicker.Swatch aria-hidden="true" className="size-5 rounded" />
          Brand color
        </Popover.Trigger>
        <Popover.Content className="flex w-64 flex-col gap-3">
          <ColorPicker.Area aria-label="Color area">
            <ColorPicker.AreaThumb aria-label="Saturation and brightness" />
          </ColorPicker.Area>
          <ColorPicker.Slider channel="hue">
            <ColorPicker.SliderThumb aria-label="Hue" />
          </ColorPicker.Slider>
          <ColorPicker.Input aria-label="Hex color" />
        </Popover.Content>
      </Popover.Root>
    </ColorPicker.Root>
  );
}`;
