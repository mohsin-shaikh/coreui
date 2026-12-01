import * as Slider from '@/components/ui/v2/slider';

export default function SliderDisabledDemo() {
  return (
    <div className="w-full max-w-xs">
      <Slider.Root defaultValue={60} disabled>
        <Slider.Thumb aria-label="Volume" />
      </Slider.Root>
    </div>
  );
}

export const code = `import * as Slider from '@/components/ui/v2/slider';

export function SliderDisabledDemo() {
  return (
    <div className="w-full max-w-xs">
      <Slider.Root defaultValue={60} disabled>
        <Slider.Thumb aria-label="Volume" />
      </Slider.Root>
    </div>
  );
}`;
