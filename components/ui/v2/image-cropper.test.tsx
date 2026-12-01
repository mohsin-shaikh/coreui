import { createRef } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { act, fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { cropImage } from '@ui-sdk/react/image';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import ImageCropperDemo from '@/components/demos/v2/image-cropper-demo';
import * as ImageCropper from '@/components/ui/v2/image-cropper';

vi.mock('@ui-sdk/react/image', () => ({ cropImage: vi.fn() }));
const agent = createAgent();
const base = { x: 120, y: 100, width: 720, height: 405, rotation: 0, flipX: false, flipY: false } as const;
const dimensions = () => screen.getByLabelText('Crop dimensions').textContent;
const load = () => fireEvent.load(document.querySelector('[data-slot="image-cropper-image"]')!);

// jsdom has no image decoding or layout; supply natural size and only the cropper viewport's dimensions.
beforeEach(() => {
  vi.spyOn(HTMLImageElement.prototype, 'naturalWidth', 'get').mockReturnValue(960);
  vi.spyOn(HTMLImageElement.prototype, 'naturalHeight', 'get').mockReturnValue(640);
  for (const [property, size] of [['clientWidth', 600], ['clientHeight', 400]] as const) {
    vi.spyOn(HTMLElement.prototype, property, 'get').mockImplementation(function (this: HTMLElement) { return this.getAttribute('data-slot') === 'image-cropper-viewport' ? size : 0; });
  }
  const NativeURL = URL;
  vi.stubGlobal('URL', class extends NativeURL { static createObjectURL = vi.fn(() => 'blob:cropped-image'); static revokeObjectURL = vi.fn(); });
  vi.mocked(cropImage).mockReset().mockResolvedValue(new File(['png'], 'coreui-crop.png', { type: 'image/png' }));
});
afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals(); });

test('demo starts busy with named disabled actions, then exposes a named selection, eight handles, zoom and transform buttons', () => {
  render(<ImageCropperDemo />); const root = screen.getByRole('group', { name: 'Landscape crop' });
  expect(root.getAttribute('aria-busy')).toBe('true'); expect(screen.getByRole<HTMLButtonElement>('button', { name: 'Crop image' }).disabled).toBe(true);
  load(); expect(root.hasAttribute('aria-busy')).toBe(false); expect(screen.getByRole('slider', { name: 'Crop selection' })).toBeTruthy(); expect(document.querySelectorAll('[data-slot="image-cropper-handle"]')).toHaveLength(8);
  expect(screen.getByRole('slider', { name: 'Crop zoom' })).toBeTruthy();
  for (const name of ['Rotate image clockwise', 'Flip image horizontally', 'Flip image vertically', 'Crop image', 'Reset crop']) { const button = screen.getByRole<HTMLButtonElement>('button', { name }); expect(button.disabled).toBe(false); expect(button.hasAttribute('aria-disabled')).toBe(false); }
  expect(dimensions()).toBe('720 × 405 px · 0°');
});

test('demo ratio choices update geometry with pointer and keyboard', async () => {
  const user = userEvent.setup(); render(<ImageCropperDemo />); load();
  await user.click(screen.getByRole('radio', { name: 'Square' })); const numbers = dimensions()!.match(/([\d.]+) × ([\d.]+)/)!; expect(numbers[1]).toBe(numbers[2]);
  screen.getByRole('radio', { name: 'Square' }).focus(); await user.keyboard('{ArrowRight}'); expect(screen.getByRole('radio', { name: 'Wide' }).getAttribute('aria-checked')).toBe('true');
  await user.click(screen.getByRole('radio', { name: 'Free' })); expect(screen.getByRole('radio', { name: 'Free' }).getAttribute('aria-checked')).toBe('true');
});

test('demo rotate, both flips and reset update application crop state', async () => {
  const user = userEvent.setup(); render(<ImageCropperDemo />); load();
  await user.click(screen.getByRole('button', { name: 'Rotate image clockwise' })); expect(dimensions()).toContain('90°');
  await user.click(screen.getByRole('button', { name: 'Flip image horizontally' })); expect(dimensions()).toContain('flipped horizontally');
  await user.click(screen.getByRole('button', { name: 'Flip image vertically' })); expect(dimensions()).toContain('flipped vertically');
  await user.click(screen.getByRole('button', { name: 'Reset crop' })); expect(dimensions()).toBe('720 × 405 px · 0°');
});

test('selection arrows, shifted steps, zoom keys, rotation keys and a resize handle retain SDK keyboard behavior', async () => {
  const user = userEvent.setup(); const controller = ImageCropper.createImageCropperController(); const commit = vi.fn();
  render(<ImageCropper.Root aria-label="Keyboard crop" src="image.png" controller={controller} defaultCrop={{ x: 200, y: 200, width: 300, height: 200 }} onCropCommit={commit}><ImageCropper.Viewport><ImageCropper.Image alt="Keyboard image" /><ImageCropper.Selection aria-label="Move crop" /><ImageCropper.Handle position="se" aria-label="Resize bottom right" /></ImageCropper.Viewport></ImageCropper.Root>); load();
  screen.getByRole('slider', { name: 'Move crop' }).focus();
  await user.keyboard('{ArrowRight}{ArrowDown}'); expect(controller.getCrop()).toMatchObject({ x: 202, y: 202 });
  await user.keyboard('{ArrowLeft}{ArrowUp}'); expect(controller.getCrop()).toMatchObject({ x: 200, y: 200 });
  await user.keyboard('{Shift>}{ArrowRight}{/Shift}'); expect(controller.getCrop()!.x).toBeGreaterThan(202);
  await user.keyboard('+'); expect(controller.getZoom()).toBeGreaterThan(1); await user.keyboard('-');
  await user.keyboard('r'); expect(controller.getCrop()?.rotation).toBe(90); await user.keyboard('{Shift>}r{/Shift}'); expect(controller.getCrop()?.rotation).toBe(0);
  screen.getByRole('slider', { name: 'Resize bottom right' }).focus(); const width = controller.getCrop()!.width; await user.keyboard('{ArrowRight}'); expect(controller.getCrop()!.width).toBeGreaterThan(width); expect(commit).toHaveBeenCalledWith(expect.anything(), expect.objectContaining({ reason: 'step-key' }));
});

test('zoom range input and controller changes preserve crop constraints and cancellation', async () => {
  const controller = ImageCropper.createImageCropperController();
  const view = render(<ImageCropper.Root aria-label="Managed crop" src="image.png" controller={controller} aspectRatio={1} maxZoom={4}><ImageCropper.Viewport><ImageCropper.Image alt="Managed image" /><ImageCropper.Selection /></ImageCropper.Viewport><ImageCropper.Zoom aria-label="Managed zoom" /></ImageCropper.Root>); load();
  fireEvent.input(screen.getByRole('slider', { name: 'Managed zoom' }), { target: { value: '2' } }); expect(controller.getZoom()).toBeCloseTo(2);
  await act(async () => { controller.setCrop({ x: 900, y: -50, width: 200, height: 200 }); }); const crop = controller.getCrop()!; expect(crop.x + crop.width).toBeLessThanOrEqual(960); expect(crop.y).toBeGreaterThanOrEqual(0); expect(crop.width).toBe(crop.height);
  view.rerender(<ImageCropper.Root aria-label="Managed crop" src="image.png" controller={controller} onCropChange={(_, details) => details.cancel()}><ImageCropper.Viewport><ImageCropper.Image alt="Managed image" /><ImageCropper.Selection /></ImageCropper.Viewport></ImageCropper.Root>);
  const before = controller.getCrop(); await act(async () => { expect(controller.flip()).toBe(false); }); expect(controller.getCrop()).toEqual(before);
});

test('demo PNG export passes the latest transform, offers a download, and revokes replaced/unmounted object URLs', async () => {
  const user = userEvent.setup(); const view = render(<ImageCropperDemo />); load();
  await user.click(screen.getByRole('button', { name: 'Flip image horizontally' })); await user.click(screen.getByRole('button', { name: 'Crop image' }));
  expect(cropImage).toHaveBeenCalledWith(expect.stringContaining('data:image/svg+xml,'), expect.objectContaining({ flipX: true }), { width: 480, type: 'image/png', name: 'coreui-crop.png' });
  expect((await screen.findByAltText('Last cropped landscape')).getAttribute('src')).toBe('blob:cropped-image'); expect(screen.getByRole('link', { name: 'Download PNG' }).getAttribute('download')).toBe('coreui-crop.png');
  vi.mocked(URL.createObjectURL).mockReturnValueOnce('blob:cropped-again'); await user.click(screen.getByRole('button', { name: 'Crop image' })); expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:cropped-image'); view.unmount(); expect(URL.revokeObjectURL).toHaveBeenCalledWith('blob:cropped-again');
});

test('export failure is shown and a pending retry completed after unmount creates no object URL', async () => {
  const user = userEvent.setup(); const view = render(<ImageCropperDemo />); load(); vi.mocked(cropImage).mockRejectedValueOnce(new Error('canvas failed'));
  await user.click(screen.getByRole('button', { name: 'Crop image' })); expect(await screen.findByRole('alert')).toHaveProperty('textContent', 'Could not crop this image. Please try again.');
  let resolve!: (file: File) => void; vi.mocked(cropImage).mockReturnValueOnce(new Promise((done) => { resolve = done; })); await user.click(screen.getByRole('button', { name: 'Crop image' })); const pending = screen.getByRole<HTMLButtonElement>('button', { name: 'Cropping image…' }); expect(pending.getAttribute('aria-disabled')).toBe('true'); expect(document.activeElement).toBe(pending); view.unmount();
  await act(async () => { resolve(new File(['png'], 'result.png')); }); expect(URL.createObjectURL).not.toHaveBeenCalled();
});

test('frame/circle and disabled state pass through, hide handles, and stop controls; image errors are visible', () => {
  const view = render(<ImageCropper.Root aria-label="Avatar crop" src="image.png" mode="frame" shape="circle" disabled><ImageCropper.Viewport><ImageCropper.Image alt="Avatar image" /><ImageCropper.Selection /><ImageCropper.Handle position="se" /></ImageCropper.Viewport><ImageCropper.Rotate /><ImageCropper.Flip /><ImageCropper.Zoom /></ImageCropper.Root>); load();
  const root = screen.getByRole('group', { name: 'Avatar crop' }); expect(root.getAttribute('data-mode')).toBe('frame'); expect(root.getAttribute('data-shape')).toBe('circle'); expect(root.hasAttribute('data-disabled')).toBe(true); expect(screen.queryByRole('slider', { name: /bottom right/i })).toBeNull(); expect(screen.getByRole<HTMLButtonElement>('button', { name: 'Rotate image clockwise' }).disabled).toBe(true);
  view.unmount(); render(<ImageCropperDemo />); fireEvent.error(screen.getByAltText('Illustrated mountain landscape at sunset')); expect(screen.getByRole('alert').textContent).toBe('The image could not be loaded.'); expect(screen.getByRole<HTMLButtonElement>('button', { name: 'Crop image' }).disabled).toBe(true);
});

test('parts forward refs, render overrides, functional classes/styles and custom content', () => {
  const root = createRef<HTMLDivElement>(); const viewport = createRef<HTMLDivElement>(); const image = createRef<HTMLImageElement>(); const selection = createRef<HTMLDivElement>(); const grid = createRef<HTMLDivElement>(); const handle = createRef<HTMLDivElement>(); const zoom = createRef<HTMLInputElement>(); const rotate = createRef<HTMLButtonElement>(); const flip = createRef<HTMLButtonElement>();
  render(<ImageCropper.Root ref={root} aria-label="Custom crop" src="image.png" render={<section />} className={() => 'custom-root'}><ImageCropper.Viewport ref={viewport} className={() => 'custom-viewport'}><ImageCropper.Image ref={image} alt="Custom image" className={() => 'custom-image'} /><ImageCropper.Selection ref={selection} className={() => 'custom-selection'} style={() => ({ color: 'red' })}><ImageCropper.Grid ref={grid} className={() => 'custom-grid'}>Custom grid</ImageCropper.Grid></ImageCropper.Selection><ImageCropper.Handle ref={handle} position="se" className={() => 'custom-handle'} /></ImageCropper.Viewport><ImageCropper.Zoom ref={zoom} className={() => 'custom-zoom'} /><ImageCropper.Rotate ref={rotate} className={() => 'custom-rotate'}>Turn</ImageCropper.Rotate><ImageCropper.Flip ref={flip} className={() => 'custom-flip'}>Mirror</ImageCropper.Flip></ImageCropper.Root>); load();
  for (const [ref, name] of [[root, 'root'], [viewport, 'viewport'], [image, 'image'], [selection, 'selection'], [grid, 'grid'], [handle, 'handle'], [zoom, 'zoom'], [rotate, 'rotate'], [flip, 'flip']] as const) expect(ref.current?.classList.contains('custom-' + name)).toBe(true);
  expect(root.current?.tagName).toBe('SECTION'); expect(selection.current?.style.color).toBe('red'); expect(grid.current?.textContent).toBe('Custom grid'); expect(rotate.current?.textContent).toBe('Turn'); expect(flip.current?.textContent).toBe('Mirror');
});

test('SSR includes the source, alternative text, loading state and named controls', () => {
  const host = document.createElement('div'); host.innerHTML = renderToStaticMarkup(<ImageCropperDemo />); expect(host.querySelector('[data-slot="image-cropper"]')?.getAttribute('aria-busy')).toBe('true'); expect(host.querySelector('[data-slot="image-cropper-image"]')?.getAttribute('alt')).toBe('Illustrated mountain landscape at sunset'); expect(host.querySelectorAll('[data-slot="image-cropper-handle"]')).toHaveLength(8); expect(host.textContent).toContain('Crop image');
});

test('agents find named crop controls and update ratio, crop, transformations, export and reset through application wiring', async () => {
  render(<ImageCropperDemo />); load(); const entries = agent.snapshot().filter((entry) => !entry.offPage && entry.component !== 'more' && entry.component !== 'closed'); for (const entry of entries) expect(entry.label, `${entry.component} has no name`).toBeTruthy();
  expect(entries.map((entry) => entry.label)).toEqual(expect.arrayContaining(['Landscape crop', 'Crop aspect ratio', 'Crop image', 'Reset crop']));
  const square = entries.find((entry) => entry.label === 'Crop aspect ratio')?.items?.find((item) => item.label === 'Square'); expect(square).toBeTruthy();
  for (const [ref, action, args] of [['Crop aspect ratio', 'setValue', [square!.value]], ['Landscape crop', 'setCrop', [{ ...base, width: 300, height: 300 }]], ['Landscape crop', 'rotate', []], ['Landscape crop', 'flip', ['vertical']], ['Landscape crop', 'setZoom', [2]], ['Crop image', 'press', []], ['Reset crop', 'press', []]] as const) { const result = await agent.act({ steps: [{ ref, action, args: [...args] }] }); expect(result.ok, result.error?.message).toBe(true); }
  expect(dimensions()).toContain('0°'); await waitFor(() => expect(cropImage).toHaveBeenCalled());
});
