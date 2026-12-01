import * as Slider from '@/components/ui/v2/slider';

export default function SliderWithValueDemo() {
  return (
    <div className="w-full max-w-xs pt-6">
      <Slider.Root defaultValue={40}>
        <Slider.Value />
        <Slider.Thumb aria-label="Volume" />
      </Slider.Root>
    </div>
  );
}

export const code = `import * as Slider from '@/components/ui/v2/slider';

export function SliderWithValueDemo() {
  return (
    <div className="w-full max-w-xs pt-6">
      <Slider.Root defaultValue={40}>
        <Slider.Value />
        <Slider.Thumb aria-label="Volume" />
      </Slider.Root>
    </div>
  );
}`;
