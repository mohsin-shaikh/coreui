import { createRef, useState } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createAgent } from '@ui-sdk/react/agent';
import { expect, test, vi } from 'vitest';

import FileInputDemo from '@/components/demos/v2/file-input-demo';
import * as Button from '@/components/ui/v2/button';
import * as Field from '@/components/ui/v2/field';
import * as FileInput from '@/components/ui/v2/file-input';

// jsdom lacks DragEvent; strict SDK checks need the browser event constructor.
globalThis.DragEvent ??= class DragEvent extends MouseEvent {
  readonly dataTransfer: DataTransfer | null;
  constructor(type: string, init: DragEventInit = {}) { super(type, init); this.dataTransfer = init.dataTransfer ?? null; }
};

const agent = createAgent();
const userSetup = () => userEvent.setup({ applyAccept: false, pointerEventsCheck: 0 });
const nativeInput = () => document.querySelector<HTMLInputElement>('input[type="file"]')!;
const choose = () => screen.getByRole<HTMLButtonElement>('button', { name: /Choose files/ });
const dropzone = () => document.querySelector<HTMLElement>('[data-slot="file-input-dropzone"]')!;
const pdf = (name = 'notes.pdf') => new File(['PDF data'], name, { type: 'application/pdf' });
const transfer = (files: File[]) => ({ files, types: ['Files'], items: files.map((file) => ({ kind: 'file', type: file.type, getAsFile: () => file })) });
const drag = (type: string, files: File[]) => new DragEvent(type, { bubbles: true, cancelable: true, dataTransfer: transfer(files) as unknown as DataTransfer });

function Files() {
  return <FileInput.List aria-label="Files"><FileInput.Item>{({ file }) => <><span>{file.name}</span><FileInput.ItemRemove /></>}</FileInput.Item></FileInput.List>;
}

test('demo connects the field label and description to its chooser, exposes native constraints, and starts empty', async () => {
  const user = userSetup();
  render(<FileInputDemo />);
  expect(choose().type).toBe('button');
  expect(choose().getAttribute('aria-describedby')).toBe(screen.getByText('Images or PDFs, up to 3 files and 5 MB per file. Files stay on your device.').id);
  expect(choose().hasAttribute('aria-disabled')).toBe(false);
  expect(nativeInput().name).toBe('attachments'); expect(nativeInput().multiple).toBe(true);
  expect(nativeInput().accept).toBe('image/*,.pdf');
  expect(screen.getByText('No files selected.')).toBeTruthy();
  expect(screen.queryAllByRole('listitem')).toHaveLength(0);
  const picker = vi.spyOn(nativeInput(), 'click').mockImplementation(() => {});
  await user.click(choose()); expect(picker).toHaveBeenCalledTimes(1);
  await user.click(screen.getByText('Attachments', { selector: 'label' })); expect(picker).toHaveBeenCalledTimes(2);
  picker.mockRestore();
});

test('picker selection renders names and sizes, appends multiple files, and remove buttons clear the list', async () => {
  const user = userSetup();
  render(<FileInputDemo />);
  const first = pdf(); const second = new File(['PNG'], 'cover.png', { type: 'image/png' });
  await user.upload(nativeInput(), first);
  expect(screen.getByText('notes.pdf')).toBeTruthy();
  expect(screen.getByText(FileInput.formatFileSize(first.size))).toBeTruthy();
  await user.upload(nativeInput(), second);
  const list = screen.getByRole('list', { name: 'Selected attachments' });
  expect(within(list).getAllByRole('listitem')).toHaveLength(2);
  expect(screen.queryByText('No files selected.')).toBeNull();
  for (const name of ['Remove notes.pdf', 'Remove cover.png']) {
    const remove = screen.getByRole<HTMLButtonElement>('button', { name });
    expect(remove.type).toBe('button'); expect(remove.tabIndex).toBe(-1);
    expect(remove.querySelector('svg')?.getAttribute('aria-hidden')).toBe('true');
    await user.click(remove);
  }
  expect(screen.getByText('No files selected.')).toBeTruthy();
});

test('type, empty-file, and size rejections show explanations and never join the selected list', async () => {
  const user = userSetup();
  render(<FileInputDemo />);
  const rejected = [new File(['exe'], 'run.exe', { type: 'application/octet-stream' }), new File([], 'empty.pdf', { type: 'application/pdf' }), new File([new Uint8Array(5_000_001)], 'large.pdf', { type: 'application/pdf' })];
  await user.upload(nativeInput(), rejected);
  const errors = screen.getByRole('alert', { name: 'File errors' });
  expect(errors.textContent).toContain('run.exe: Choose an image or PDF.');
  expect(errors.textContent).toContain('empty.pdf: Empty files are not accepted.');
  expect(errors.textContent).toContain('large.pdf: Files must be 5 MB or smaller.');
  expect(screen.queryByRole('list', { name: 'Selected attachments' })?.querySelectorAll('[role="listitem"]').length ?? 0).toBe(0);
  await user.upload(nativeInput(), pdf('accepted.PDF'));
  expect(screen.getByText('accepted.PDF')).toBeTruthy();
  expect(screen.queryByRole('alert', { name: 'File errors' })).toBeNull();
});

test('the count limit includes previously selected files and preserves the first valid choices', async () => {
  const user = userSetup();
  render(<FileInputDemo />);
  await user.upload(nativeInput(), pdf('one.pdf'));
  await user.upload(nativeInput(), [pdf('two.pdf'), pdf('three.pdf'), pdf('four.pdf')]);
  expect(within(screen.getByRole('list', { name: 'Selected attachments' })).getAllByRole('listitem')).toHaveLength(3);
  for (const name of ['one.pdf', 'two.pdf', 'three.pdf']) expect(screen.getByText(name)).toBeTruthy();
  expect(screen.getByRole('alert', { name: 'File errors' }).textContent).toContain('four.pdf: Choose up to 3 files.');
  expect(screen.queryByRole('button', { name: 'Remove four.pdf' })).toBeNull();
});

test('file-list arrow keys, Home, End, Delete, and Backspace preserve roving focus and removal', async () => {
  const user = userSetup();
  render(<FileInputDemo />);
  await user.upload(nativeInput(), [pdf('one.pdf'), pdf('two.pdf'), pdf('three.pdf')]);
  await user.click(choose()); await user.tab();
  const items = () => within(screen.getByRole('list', { name: 'Selected attachments' })).getAllByRole('listitem');
  expect(document.activeElement).toBe(items()[0]);
  await user.keyboard('{ArrowDown}'); expect(document.activeElement).toBe(items()[1]);
  await user.keyboard('{ArrowUp}{End}'); expect(document.activeElement).toBe(items()[2]);
  await user.keyboard('{Delete}'); expect(screen.queryByRole('button', { name: 'Remove three.pdf' })).toBeNull();
  await user.keyboard('{Home}{Backspace}'); expect(screen.queryByRole('button', { name: 'Remove one.pdf' })).toBeNull();
  expect(items()).toHaveLength(1);
});

test('drop and paste events take files through validation and expose drag acceptance states', async () => {
  render(<FileInputDemo />);
  fireEvent(dropzone(), drag('dragenter', [pdf()]));
  expect(dropzone().hasAttribute('data-dragging')).toBe(true);
  expect(dropzone().hasAttribute('data-drag-accept')).toBe(true);
  fireEvent(dropzone(), drag('drop', [pdf('dropped.pdf')]));
  await screen.findByText('dropped.pdf');
  expect(dropzone().hasAttribute('data-dragging')).toBe(false);
  fireEvent(choose(), new ClipboardEvent('paste', { bubbles: true, cancelable: true, clipboardData: transfer([pdf('pasted.pdf')]) as unknown as DataTransfer }));
  await screen.findByText('pasted.pdf');
  fireEvent(dropzone(), drag('dragenter', [new File(['x'], 'bad.txt', { type: 'text/plain' })]));
  expect(dropzone().hasAttribute('data-drag-reject')).toBe(true);
  fireEvent(dropzone(), drag('drop', [new File(['x'], 'bad.txt', { type: 'text/plain' })]));
  expect(screen.getByRole('alert', { name: 'File errors' }).textContent).toContain('bad.txt');
});

test('single selection replaces a file, disabled input blocks selection and removal, and reset restores defaults', async () => {
  const user = userSetup(); const file = pdf('default.pdf');
  const view = render(<form><FileInput.Root name="proof" defaultValue={[file]} accept=".pdf"><FileInput.Trigger>Pick PDF</FileInput.Trigger><Files /></FileInput.Root><Button.Root type="reset">Reset files</Button.Root></form>);
  await user.upload(nativeInput(), pdf('replacement.pdf'));
  expect(screen.queryByText('default.pdf')).toBeNull(); expect(screen.getByText('replacement.pdf')).toBeTruthy();
  await user.click(screen.getByRole('button', { name: 'Reset files' }));
  expect(await screen.findByText('default.pdf')).toBeTruthy();
  view.unmount();
  render(<FileInput.Root disabled name="disabled-files" defaultValue={[file]}><FileInput.Trigger>Disabled picker</FileInput.Trigger><FileInput.Dropzone><Files /></FileInput.Dropzone></FileInput.Root>);
  expect(nativeInput().disabled).toBe(true);
  expect(screen.getByRole<HTMLButtonElement>('button', { name: 'Disabled picker' }).disabled).toBe(true);
  fireEvent.drop(dropzone(), { dataTransfer: transfer([pdf('ignored.pdf')]) });
  expect(screen.queryByText('ignored.pdf')).toBeNull();
  const remove = screen.queryByRole('button', { name: 'Remove default.pdf' });
  if (remove) await user.click(remove);
  expect(screen.getByText('default.pdf')).toBeTruthy();
});

test('required form validation connects the field error and keeps focus on the chooser', async () => {
  const user = userSetup(); const submitted = vi.fn();
  render(<form onSubmit={(event) => { event.preventDefault(); submitted(); }}><Field.Root><Field.Label>Proof document</Field.Label><FileInput.Root name="proof" required><FileInput.Trigger>Pick proof</FileInput.Trigger></FileInput.Root><Field.Error match="valueMissing">Choose a proof document.</Field.Error></Field.Root><Button.Root type="submit">Save proof</Button.Root></form>);
  expect(nativeInput().required).toBe(true);
  await user.click(screen.getByRole('button', { name: 'Save proof' }));
  const error = await screen.findByText('Choose a proof document.', { selector: '[data-slot="field-error"]' });
  expect(submitted).not.toHaveBeenCalled();
  const trigger = screen.getByRole('button', { name: /Pick proof/ });
  expect(trigger.getAttribute('aria-invalid')).toBe('true');
  expect(trigger.getAttribute('aria-describedby')?.split(' ')).toContain(error.id);
  expect(document.activeElement).toBe(trigger);
});

test('controlled values, validation, cancellation, and controller methods preserve callbacks', async () => {
  const controller = FileInput.createFileInputController(); const changed = vi.fn(); const rejected = vi.fn();
  function Controlled() {
    const [files, setFiles] = useState<File[]>([]);
    return <FileInput.Root controller={controller} multiple value={files} onValueChange={(next, details) => { changed(next, details); if (next.some((file) => file.name === 'blocked.pdf')) details.cancel(); else setFiles(next); }} validate={(file) => file.name === 'invalid.pdf' ? 'custom-reason' : null} onReject={rejected}><FileInput.Trigger>Controlled chooser</FileInput.Trigger><Files /></FileInput.Root>;
  }
  render(<Controlled />);
  await act(async () => { controller.addFiles([pdf('blocked.pdf')]); }); expect(controller.getValue()).toHaveLength(0);
  await act(async () => { controller.addFiles([pdf('invalid.pdf')]); }); expect(rejected.mock.calls.at(-1)?.[0][0].reasons).toContain('custom-reason');
  const file = pdf('valid.pdf');
  await act(async () => { controller.addFiles([file]); controller.focus(); });
  expect(controller.getValue()).toEqual([file]); expect(screen.getByText('valid.pdf')).toBeTruthy();
  expect(document.activeElement).toBe(screen.getByRole('button', { name: 'Controlled chooser' }));
  await act(async () => { controller.removeFile(file); }); expect(controller.getValue()).toHaveLength(0);
  await act(async () => { controller.setValue([file]); });
  await act(async () => { controller.clear(); }); expect(controller.getValue()).toHaveLength(0);
  expect(changed).toHaveBeenCalled();
});

test('refs, custom elements, state classes, and custom remove children forward to all styled parts', async () => {
  const user = userSetup(); const root = createRef<HTMLDivElement>(); const trigger = createRef<HTMLButtonElement>(); const zone = createRef<HTMLDivElement>(); const list = createRef<HTMLDivElement>(); const item = createRef<HTMLElement>(); const remove = createRef<HTMLButtonElement>();
  render(<FileInput.Root ref={root} className={() => 'custom-root'}><FileInput.Dropzone ref={zone} className={() => 'custom-zone'}><FileInput.Trigger ref={trigger} className={() => 'custom-trigger'}>Custom chooser</FileInput.Trigger></FileInput.Dropzone><FileInput.List ref={list} className={() => 'custom-list'}><FileInput.Item render={<section ref={item} />} className={() => 'custom-item'}>{({ file }) => <>{file.name}<FileInput.ItemRemove ref={remove} className={() => 'custom-remove'}>Delete</FileInput.ItemRemove></>}</FileInput.Item></FileInput.List></FileInput.Root>);
  await user.upload(nativeInput(), pdf());
  for (const [ref, name] of [[root, 'root'], [trigger, 'trigger'], [zone, 'zone'], [list, 'list'], [item, 'item'], [remove, 'remove']] as const) expect(ref.current?.classList.contains('custom-' + name)).toBe(true);
  expect(item.current?.tagName).toBe('SECTION'); expect(remove.current?.textContent).toBe('Delete');
  await user.click(remove.current!); expect(screen.queryByText('notes.pdf')).toBeNull();
});

test('server markup includes native file constraints, a named chooser, and an empty selection', () => {
  const host = document.createElement('div'); host.innerHTML = renderToStaticMarkup(<FileInputDemo />);
  const input = host.querySelector<HTMLInputElement>('input[type="file"]')!;
  expect(input.name).toBe('attachments'); expect(input.multiple).toBe(true); expect(input.accept).toBe('image/*,.pdf');
  expect(host.textContent).toContain('Choose files'); expect(host.textContent).toContain('No files selected.');
  expect(host.querySelector('[data-slot="file-input-item"]')).toBeNull();
});

test('agents can find the attachment chooser and clear selected files through the SDK', async () => {
  const user = userSetup(); render(<FileInputDemo />);
  await user.upload(nativeInput(), pdf());
  const entries = agent.snapshot().filter((entry) => !entry.offPage && entry.component !== 'more' && entry.component !== 'closed');
  for (const entry of entries) expect(entry.label, `${entry.component} ${entry.ref} has no name`).toBeTruthy();
  const files = entries.find((entry) => entry.component === 'file-input'); expect(files).toBeTruthy();
  expect(files?.label).toBe('Attachments Choose files');
  const cleared = await agent.act({ steps: [{ ref: 'Attachments Choose files', action: 'clear' }] });
  expect(cleared.ok, cleared.error?.message).toBe(true);
  expect(screen.getByText('No files selected.')).toBeTruthy();
});
