'use client';

import { useEffect, useRef, useState } from 'react';
import * as Button from '@/components/ui/v2/button';
import * as Field from '@/components/ui/v2/field';
import * as ImageCropper from '@/components/ui/v2/image-cropper';
import * as SegmentedControl from '@/components/ui/v2/segmented-control';

const photo = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="960" height="640" viewBox="0 0 960 640"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#c7d2fe"/><stop offset="1" stop-color="#ffe4c4"/></linearGradient></defs><path fill="url(#sky)" d="M0 0h960v640H0z"/><circle cx="710" cy="170" r="70" fill="#fff4d6"/><path d="m0 430 220-260 205 230 160-185 375 235v190H0z" fill="#818bb4"/><path d="m0 510 270-180 200 165 230-175 260 200v120H0z" fill="#4d5d86"/><path d="M0 580q240-120 480-20t480-10v90H0z" fill="#293754"/></svg>');
const initialCrop: ImageCropper.ImageCrop = { x: 120, y: 100, width: 720, height: 405, rotation: 0, flipX: false, flipY: false };
const handles = ['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w'] as const;
const ratios = { free: undefined, square: 1, wide: 16 / 9 };

export default function ImageCropperDemo() {
  const [controller] = useState(ImageCropper.createImageCropperController);
  const [ratio, setRatio] = useState<keyof typeof ratios>('wide');
  const [result, setResult] = useState<string>();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const mounted = useRef(false);
  useEffect(() => { mounted.current = true; return () => { mounted.current = false; }; }, []);
  useEffect(() => () => { if (result) URL.revokeObjectURL(result); }, [result]);

  async function exportCrop() {
    const crop = controller.getCrop();
    if (!crop || pending) return;
    setPending(true); setError(null);
    try {
      const file = await ImageCropper.cropImage(photo, crop, { width: 480, type: 'image/png', name: 'coreui-crop.png' });
      if (mounted.current) setResult(URL.createObjectURL(file));
    } catch {
      if (mounted.current) setError('Could not crop this image. Please try again.');
    } finally {
      if (mounted.current) setPending(false);
    }
  }

  return <div className="flex w-full max-w-xl flex-col gap-4">
    <Field.Root><Field.Label>Crop aspect ratio</Field.Label><SegmentedControl.Root<keyof typeof ratios> value={ratio} onValueChange={(next) => { if (next) setRatio(next); }}><SegmentedControl.Indicator /><SegmentedControl.Item value="free">Free</SegmentedControl.Item><SegmentedControl.Item value="square">Square</SegmentedControl.Item><SegmentedControl.Item value="wide">Wide</SegmentedControl.Item></SegmentedControl.Root><Field.Description>Keep a square, a 16:9 rectangle, or resize freely.</Field.Description></Field.Root>
    <ImageCropper.Root aria-label="Landscape crop" controller={controller} src={photo} defaultCrop={initialCrop} aspectRatio={ratios[ratio]} minWidth={64} minHeight={64} maxZoom={4}>
      {(state) => {
        const crop = state.loading || state.error ? null : state.crop;
        return <>
        <ImageCropper.Viewport><ImageCropper.Image alt="Illustrated mountain landscape at sunset" /><ImageCropper.Selection aria-label="Crop selection"><ImageCropper.Grid /></ImageCropper.Selection>{handles.map((position) => <ImageCropper.Handle key={position} position={position} />)}</ImageCropper.Viewport>
        {state.loading && <p role="status" className="text-paragraph-xs text-text-sub-600">Loading image…</p>}
        {state.error && <p role="alert" className="text-paragraph-sm text-error-base">The image could not be loaded.</p>}
        <Field.Root><Field.Label>Crop zoom</Field.Label><ImageCropper.Zoom aria-label="Crop zoom" /><Field.Description>Zoom from 100% to 400% around the center of the crop.</Field.Description></Field.Root>
        <div className="flex flex-wrap gap-2"><ImageCropper.Rotate /><ImageCropper.Flip /><ImageCropper.Flip direction="vertical" /></div>
        <p aria-label="Crop dimensions" className="text-paragraph-xs tabular-nums text-text-sub-600">{crop ? Math.round(crop.width) + ' × ' + Math.round(crop.height) + ' px · ' + crop.rotation + '°' + (crop.flipX ? ' · flipped horizontally' : '') + (crop.flipY ? ' · flipped vertically' : '') : 'Choose the part of the image to keep.'}</p>
        <p className="text-paragraph-xs text-text-sub-600">Drag the crop or its handles. Use arrow keys to move or resize, Shift for larger steps, +/− to zoom, and R to rotate.</p>
        <div className="flex flex-wrap gap-3"><Button.Root disabled={!crop || pending} focusableWhenDisabled={pending} onClick={exportCrop}>{pending ? 'Cropping image…' : 'Crop image'}</Button.Root><Button.Root disabled={!crop || pending} onClick={() => { controller.setCrop(initialCrop); }}>Reset crop</Button.Root></div>
        {error && <p role="alert" className="text-paragraph-sm text-error-base">{error}</p>}
        {/* oxlint-disable-next-line nextjs/no-img-element -- The result is a local blob URL, so it cannot use server image optimization. */}
        {result && <figure className="flex flex-col gap-2 rounded-16 bg-bg-weak-50 p-3"><img src={result} alt="Last cropped landscape" className="max-h-52 max-w-full self-start rounded-10 object-contain" /><figcaption className="text-paragraph-xs text-text-sub-600">Last exported crop. <a href={result} download="coreui-crop.png" className="text-primary-base underline underline-offset-2">Download PNG</a></figcaption></figure>}
        </>;
      }}
    </ImageCropper.Root>
  </div>;
}

export const code = `'use client';

import { useEffect, useRef, useState } from 'react';
import * as Button from '@/components/ui/v2/button';
import * as Field from '@/components/ui/v2/field';
import * as ImageCropper from '@/components/ui/v2/image-cropper';
import * as SegmentedControl from '@/components/ui/v2/segmented-control';

const photo = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="960" height="640" viewBox="0 0 960 640"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#c7d2fe"/><stop offset="1" stop-color="#ffe4c4"/></linearGradient></defs><path fill="url(#sky)" d="M0 0h960v640H0z"/><circle cx="710" cy="170" r="70" fill="#fff4d6"/><path d="m0 430 220-260 205 230 160-185 375 235v190H0z" fill="#818bb4"/><path d="m0 510 270-180 200 165 230-175 260 200v120H0z" fill="#4d5d86"/><path d="M0 580q240-120 480-20t480-10v90H0z" fill="#293754"/></svg>');
const initialCrop: ImageCropper.ImageCrop = { x: 120, y: 100, width: 720, height: 405, rotation: 0, flipX: false, flipY: false };
const handles = ['nw', 'n', 'ne', 'e', 'se', 's', 'sw', 'w'] as const;
const ratios = { free: undefined, square: 1, wide: 16 / 9 };

export function ImageCropperDemo() {
  const [controller] = useState(ImageCropper.createImageCropperController);
  const [ratio, setRatio] = useState<keyof typeof ratios>('wide');
  const [result, setResult] = useState<string>();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const mounted = useRef(false);
  useEffect(() => { mounted.current = true; return () => { mounted.current = false; }; }, []);
  useEffect(() => () => { if (result) URL.revokeObjectURL(result); }, [result]);

  async function exportCrop() {
    const crop = controller.getCrop();
    if (!crop || pending) return;
    setPending(true); setError(null);
    try {
      const file = await ImageCropper.cropImage(photo, crop, { width: 480, type: 'image/png', name: 'coreui-crop.png' });
      if (mounted.current) setResult(URL.createObjectURL(file));
    } catch {
      if (mounted.current) setError('Could not crop this image. Please try again.');
    } finally {
      if (mounted.current) setPending(false);
    }
  }

  return <div className="flex w-full max-w-xl flex-col gap-4">
    <Field.Root><Field.Label>Crop aspect ratio</Field.Label><SegmentedControl.Root<keyof typeof ratios> value={ratio} onValueChange={(next) => { if (next) setRatio(next); }}><SegmentedControl.Indicator /><SegmentedControl.Item value="free">Free</SegmentedControl.Item><SegmentedControl.Item value="square">Square</SegmentedControl.Item><SegmentedControl.Item value="wide">Wide</SegmentedControl.Item></SegmentedControl.Root><Field.Description>Keep a square, a 16:9 rectangle, or resize freely.</Field.Description></Field.Root>
    <ImageCropper.Root aria-label="Landscape crop" controller={controller} src={photo} defaultCrop={initialCrop} aspectRatio={ratios[ratio]} minWidth={64} minHeight={64} maxZoom={4}>
      {(state) => {
        const crop = state.loading || state.error ? null : state.crop;
        return <>
        <ImageCropper.Viewport><ImageCropper.Image alt="Illustrated mountain landscape at sunset" /><ImageCropper.Selection aria-label="Crop selection"><ImageCropper.Grid /></ImageCropper.Selection>{handles.map((position) => <ImageCropper.Handle key={position} position={position} />)}</ImageCropper.Viewport>
        {state.loading && <p role="status" className="text-paragraph-xs text-text-sub-600">Loading image…</p>}
        {state.error && <p role="alert" className="text-paragraph-sm text-error-base">The image could not be loaded.</p>}
        <Field.Root><Field.Label>Crop zoom</Field.Label><ImageCropper.Zoom aria-label="Crop zoom" /><Field.Description>Zoom from 100% to 400% around the center of the crop.</Field.Description></Field.Root>
        <div className="flex flex-wrap gap-2"><ImageCropper.Rotate /><ImageCropper.Flip /><ImageCropper.Flip direction="vertical" /></div>
        <p aria-label="Crop dimensions" className="text-paragraph-xs tabular-nums text-text-sub-600">{crop ? Math.round(crop.width) + ' × ' + Math.round(crop.height) + ' px · ' + crop.rotation + '°' + (crop.flipX ? ' · flipped horizontally' : '') + (crop.flipY ? ' · flipped vertically' : '') : 'Choose the part of the image to keep.'}</p>
        <p className="text-paragraph-xs text-text-sub-600">Drag the crop or its handles. Use arrow keys to move or resize, Shift for larger steps, +/− to zoom, and R to rotate.</p>
        <div className="flex flex-wrap gap-3"><Button.Root disabled={!crop || pending} focusableWhenDisabled={pending} onClick={exportCrop}>{pending ? 'Cropping image…' : 'Crop image'}</Button.Root><Button.Root disabled={!crop || pending} onClick={() => { controller.setCrop(initialCrop); }}>Reset crop</Button.Root></div>
        {error && <p role="alert" className="text-paragraph-sm text-error-base">{error}</p>}
        {/* oxlint-disable-next-line nextjs/no-img-element -- The result is a local blob URL, so it cannot use server image optimization. */}
        {result && <figure className="flex flex-col gap-2 rounded-16 bg-bg-weak-50 p-3"><img src={result} alt="Last cropped landscape" className="max-h-52 max-w-full self-start rounded-10 object-contain" /><figcaption className="text-paragraph-xs text-text-sub-600">Last exported crop. <a href={result} download="coreui-crop.png" className="text-primary-base underline underline-offset-2">Download PNG</a></figcaption></figure>}
        </>;
      }}
    </ImageCropper.Root>
  </div>;
}`;
