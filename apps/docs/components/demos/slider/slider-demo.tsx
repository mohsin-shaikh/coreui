import * as Slider from '@coreui/ui-v1/slider';

export default function SliderDemo() {
  return (
    <div className='w-full max-w-xs'>
      <Slider.Root defaultValue={[33]} max={100} step={1}>
        <Slider.Thumb />
      </Slider.Root>
    </div>
  );
}

export const code = `import * as Slider from '@coreui/ui-v1/slider';

export function SliderDemo() {
  return (
    <div className='w-full max-w-xs'>
      <Slider.Root defaultValue={[33]} max={100} step={1}>
        <Slider.Thumb />
      </Slider.Root>
    </div>
  );
}`;
