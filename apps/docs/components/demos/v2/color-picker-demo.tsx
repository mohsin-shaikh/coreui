'use client';

import { useId, useState } from 'react';
import * as Button from '@/components/ui/v2/button';
import * as ColorPicker from '@/components/ui/v2/color-picker';
import * as Field from '@/components/ui/v2/field';

const presets = [
  { label: 'Blue', value: '#335cff' }, { label: 'Purple', value: '#7d52f4' },
  { label: 'Green', value: '#1fc16b' }, { label: 'Orange', value: '#fa7319' },
  { label: 'Red', value: '#fb3748' }, { label: 'Black', value: '#171717' },
];

export default function ColorPickerDemo() {
  const id = useId();
  const [color, setColor] = useState('#335cff');
  const [saved, setSaved] = useState<string | null>(null);
  return <form className="flex w-full max-w-sm flex-col gap-4" onSubmit={(event) => { event.preventDefault(); setSaved(String(new FormData(event.currentTarget).get('brand'))); }} onReset={() => { setColor('#335cff'); setSaved(null); }}>
    <Field.Root>
      <Field.Label>Brand color</Field.Label>
      <ColorPicker.Root name="brand" space="hsv" format="hex" value={color} onValueChange={setColor}>
        <ColorPicker.Area aria-label="Color area"><ColorPicker.AreaThumb aria-label="Saturation and brightness" /></ColorPicker.Area>
        <div className="space-y-2"><p className="text-label-xs text-text-sub-600">Hue</p><ColorPicker.Slider channel="hue"><ColorPicker.SliderThumb aria-label="Hue" /></ColorPicker.Slider></div>
        <div className="space-y-2"><p className="text-label-xs text-text-sub-600">Opacity</p><ColorPicker.Slider channel="alpha"><ColorPicker.SliderThumb aria-label="Opacity" /></ColorPicker.Slider></div>
        <div className="flex items-center gap-3"><ColorPicker.Swatch aria-label="Current brand color" /><div className="min-w-0 flex-1"><label htmlFor={id + '-css'} className="sr-only">CSS color</label><ColorPicker.Input aria-label="CSS color" id={id + '-css'} /></div><ColorPicker.EyeDropper aria-label="Pick screen color" /></div>
        <ColorPicker.Swatches aria-label="Brand presets">{presets.map((preset) => <ColorPicker.SwatchItem key={preset.value} value={preset.value} aria-label={preset.label} />)}</ColorPicker.Swatches>
      </ColorPicker.Root>
      <Field.Description>Drag or use arrow keys, enter a CSS color, or choose a preset. The screen picker depends on browser support.</Field.Description>
    </Field.Root>
    <p role="status" aria-label="Selected brand color" className="break-all text-paragraph-sm text-text-sub-600">Selected: {color}</p>
    <div className="flex flex-wrap gap-3"><Button.Root type="submit">Save color</Button.Root><Button.Root type="reset">Reset color</Button.Root></div>
    <p role="status" aria-label="Saved brand color" className="break-all text-paragraph-sm text-text-sub-600">{saved !== null ? 'Saved: ' + saved : 'No color saved.'}</p>
  </form>;
}

export const code = `'use client';

import { useId, useState } from 'react';
import * as Button from '@/components/ui/v2/button';
import * as ColorPicker from '@/components/ui/v2/color-picker';
import * as Field from '@/components/ui/v2/field';

const presets = [
  { label: 'Blue', value: '#335cff' }, { label: 'Purple', value: '#7d52f4' },
  { label: 'Green', value: '#1fc16b' }, { label: 'Orange', value: '#fa7319' },
  { label: 'Red', value: '#fb3748' }, { label: 'Black', value: '#171717' },
];

export function ColorPickerDemo() {
  const id = useId();
  const [color, setColor] = useState('#335cff');
  const [saved, setSaved] = useState<string | null>(null);
  return <form className="flex w-full max-w-sm flex-col gap-4" onSubmit={(event) => { event.preventDefault(); setSaved(String(new FormData(event.currentTarget).get('brand'))); }} onReset={() => { setColor('#335cff'); setSaved(null); }}>
    <Field.Root>
      <Field.Label>Brand color</Field.Label>
      <ColorPicker.Root name="brand" space="hsv" format="hex" value={color} onValueChange={setColor}>
        <ColorPicker.Area aria-label="Color area"><ColorPicker.AreaThumb aria-label="Saturation and brightness" /></ColorPicker.Area>
        <div className="space-y-2"><p className="text-label-xs text-text-sub-600">Hue</p><ColorPicker.Slider channel="hue"><ColorPicker.SliderThumb aria-label="Hue" /></ColorPicker.Slider></div>
        <div className="space-y-2"><p className="text-label-xs text-text-sub-600">Opacity</p><ColorPicker.Slider channel="alpha"><ColorPicker.SliderThumb aria-label="Opacity" /></ColorPicker.Slider></div>
        <div className="flex items-center gap-3"><ColorPicker.Swatch aria-label="Current brand color" /><div className="min-w-0 flex-1"><label htmlFor={id + '-css'} className="sr-only">CSS color</label><ColorPicker.Input aria-label="CSS color" id={id + '-css'} /></div><ColorPicker.EyeDropper aria-label="Pick screen color" /></div>
        <ColorPicker.Swatches aria-label="Brand presets">{presets.map((preset) => <ColorPicker.SwatchItem key={preset.value} value={preset.value} aria-label={preset.label} />)}</ColorPicker.Swatches>
      </ColorPicker.Root>
      <Field.Description>Drag or use arrow keys, enter a CSS color, or choose a preset. The screen picker depends on browser support.</Field.Description>
    </Field.Root>
    <p role="status" aria-label="Selected brand color" className="break-all text-paragraph-sm text-text-sub-600">Selected: {color}</p>
    <div className="flex flex-wrap gap-3"><Button.Root type="submit">Save color</Button.Root><Button.Root type="reset">Reset color</Button.Root></div>
    <p role="status" aria-label="Saved brand color" className="break-all text-paragraph-sm text-text-sub-600">{saved !== null ? 'Saved: ' + saved : 'No color saved.'}</p>
  </form>;
}`;
