import * as Slider from '@coreui/ui/slider';

export default function SliderDemo() {
  return (
    <div className="w-full max-w-xs">
      <Slider.Root defaultValue={33}>
        <Slider.Thumb aria-label="Volume" />
      </Slider.Root>
    </div>
  );
}

export const code = `import * as Slider from '@coreui/ui/slider';

export function SliderDemo() {
  return (
    <div className="w-full max-w-xs">
      <Slider.Root defaultValue={33}>
        <Slider.Thumb aria-label="Volume" />
      </Slider.Root>
    </div>
  );
}`;
