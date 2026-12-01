'use client';

import { useState } from 'react';

import * as Meter from '@/components/ui/v2/meter';
import * as Slider from '@/components/ui/v2/slider';

export default function MeterDemo() {
  const [storage, setStorage] = useState(125);

  return <div className="flex w-full max-w-sm flex-col gap-6">
    <Meter.Root value={storage} max={250} format={(value) => value + ' GB / 250 GB'} getValueLabel={(value, details) => value + ' of 250 gigabytes used, ' + details.percent + '%'}>
      <div className="flex items-center justify-between gap-3"><Meter.Label>Storage used</Meter.Label><Meter.Value /></div>
      <Meter.Track><Meter.Indicator /></Meter.Track>
    </Meter.Root>
    <div className="flex flex-col gap-3">
      <p className="text-label-sm text-text-sub-600">Adjust storage reading</p>
      <Slider.Root value={storage} min={0} max={250} step={25} onValueChange={(next) => { if (typeof next === 'number') setStorage(next); }}>
        <Slider.Thumb aria-label="Adjust storage reading" />
      </Slider.Root>
    </div>
    <Meter.Root value={82} color="green">
      <div className="flex items-center justify-between gap-3"><Meter.Label>Battery level</Meter.Label><Meter.Value /></div>
      <Meter.Track><Meter.Indicator /></Meter.Track>
    </Meter.Root>
    <Meter.Root value={940} max={1000} color="orange" format={(value) => value + ' / 1,000'} getValueLabel={(value) => value + ' of 1,000 requests used'}>
      <div className="flex items-center justify-between gap-3"><Meter.Label>API quota</Meter.Label><Meter.Value /></div>
      <Meter.Track><Meter.Indicator /></Meter.Track>
    </Meter.Root>
    <Meter.Root value={25} max={25} color="red" format={(value) => value + ' of 25 seats'}>
      <div className="flex items-center justify-between gap-3"><Meter.Label>Team seats</Meter.Label><Meter.Value /></div>
      <Meter.Track><Meter.Indicator /></Meter.Track>
    </Meter.Root>
  </div>;
}

export const code = `'use client';

import { useState } from 'react';

import * as Meter from '@/components/ui/v2/meter';
import * as Slider from '@/components/ui/v2/slider';

export function MeterDemo() {
  const [storage, setStorage] = useState(125);

  return <div className="flex w-full max-w-sm flex-col gap-6">
    <Meter.Root value={storage} max={250} format={(value) => value + ' GB / 250 GB'} getValueLabel={(value, details) => value + ' of 250 gigabytes used, ' + details.percent + '%'}>
      <div className="flex items-center justify-between gap-3"><Meter.Label>Storage used</Meter.Label><Meter.Value /></div>
      <Meter.Track><Meter.Indicator /></Meter.Track>
    </Meter.Root>
    <div className="flex flex-col gap-3">
      <p className="text-label-sm text-text-sub-600">Adjust storage reading</p>
      <Slider.Root value={storage} min={0} max={250} step={25} onValueChange={(next) => { if (typeof next === 'number') setStorage(next); }}>
        <Slider.Thumb aria-label="Adjust storage reading" />
      </Slider.Root>
    </div>
    <Meter.Root value={82} color="green">
      <div className="flex items-center justify-between gap-3"><Meter.Label>Battery level</Meter.Label><Meter.Value /></div>
      <Meter.Track><Meter.Indicator /></Meter.Track>
    </Meter.Root>
    <Meter.Root value={940} max={1000} color="orange" format={(value) => value + ' / 1,000'} getValueLabel={(value) => value + ' of 1,000 requests used'}>
      <div className="flex items-center justify-between gap-3"><Meter.Label>API quota</Meter.Label><Meter.Value /></div>
      <Meter.Track><Meter.Indicator /></Meter.Track>
    </Meter.Root>
    <Meter.Root value={25} max={25} color="red" format={(value) => value + ' of 25 seats'}>
      <div className="flex items-center justify-between gap-3"><Meter.Label>Team seats</Meter.Label><Meter.Value /></div>
      <Meter.Track><Meter.Indicator /></Meter.Track>
    </Meter.Root>
  </div>;
}`;
