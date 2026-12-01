import * as Slider from '@/components/ui/v2/slider';

export default function SliderRangeDemo() {
  return (
    <div className="w-full max-w-xs">
      <Slider.Root defaultValue={[25, 75]}>
        <Slider.Thumb index={0} aria-label="Minimum price" />
        <Slider.Thumb index={1} aria-label="Maximum price" />
      </Slider.Root>
    </div>
  );
}

export const code = `import * as Slider from '@/components/ui/v2/slider';

export function SliderRangeDemo() {
  return (
    <div className="w-full max-w-xs">
      <Slider.Root defaultValue={[25, 75]}>
        <Slider.Thumb index={0} aria-label="Minimum price" />
        <Slider.Thumb index={1} aria-label="Maximum price" />
      </Slider.Root>
    </div>
  );
}`;
