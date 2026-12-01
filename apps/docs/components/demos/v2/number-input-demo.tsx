'use client';

import { useState } from 'react';

import * as Button from '@/components/ui/v2/button';
import * as Field from '@/components/ui/v2/field';
import * as NumberInput from '@/components/ui/v2/number-input';

export default function NumberInputDemo() {
  const [quantity, setQuantity] = useState<number | null>(2);
  const [result, setResult] = useState('');

  return (
    <form
      className="flex w-full max-w-sm flex-col gap-5"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        setResult('Saved ' + data.get('quantity') + ' items at $' + data.get('price') + ' each.');
      }}
      onReset={() => setResult('')}
    >
      <Field.Root name="quantity">
        <Field.Label>Quantity</Field.Label>
        <NumberInput.Root defaultValue={2} min={1} max={8} required onValueChange={setQuantity}>
          <NumberInput.Group>
            <NumberInput.Decrement aria-label="Decrease quantity" />
            <NumberInput.Control />
            <NumberInput.Increment aria-label="Increase quantity" />
          </NumberInput.Group>
        </NumberInput.Root>
        <Field.Description>Choose between 1 and 8 items. Use the arrow keys to step.</Field.Description>
        <Field.Error match="valueMissing">Enter a quantity.</Field.Error>
      </Field.Root>
      <Field.Root name="price">
        <Field.Label>Unit price</Field.Label>
        <NumberInput.Root defaultValue={19.99} min={0} max={999} step={0.01} locale="en-US" format={{ style: 'currency', currency: 'USD' }}>
          <NumberInput.Group>
            <NumberInput.Decrement aria-label="Decrease unit price" />
            <NumberInput.Control />
            <NumberInput.Increment aria-label="Increase unit price" />
          </NumberInput.Group>
        </NumberInput.Root>
        <Field.Description>Formatted as USD; changes in one-cent steps.</Field.Description>
      </Field.Root>
      <Field.Root name="seats">
        <Field.Label>Seats included</Field.Label>
        <NumberInput.Root defaultValue={5} readOnly>
          <NumberInput.Group><NumberInput.Control /></NumberInput.Group>
        </NumberInput.Root>
        <Field.Description>Set by your plan. This value is read-only.</Field.Description>
      </Field.Root>
      <Field.Root name="stock" disabled>
        <Field.Label>Available stock</Field.Label>
        <NumberInput.Root defaultValue={0} min={0}>
          <NumberInput.Group>
            <NumberInput.Decrement aria-label="Decrease stock" />
            <NumberInput.Control />
            <NumberInput.Increment aria-label="Increase stock" />
          </NumberInput.Group>
        </NumberInput.Root>
        <Field.Description>Stock editing is currently disabled.</Field.Description>
      </Field.Root>
      <p className="text-paragraph-sm text-text-sub-600">Current quantity: {quantity ?? 'empty'}</p>
      <div className="flex gap-3">
        <Button.Root type="submit">Save order</Button.Root>
        <Button.Root type="reset" className="bg-bg-weak-50 text-text-sub-600 hover:bg-bg-soft-200">Reset order</Button.Root>
      </div>
      <output aria-label="Order result" className="text-paragraph-sm text-text-sub-600">{result}</output>
    </form>
  );
}

export const code = `'use client';

import { useState } from 'react';

import * as Button from '@/components/ui/v2/button';
import * as Field from '@/components/ui/v2/field';
import * as NumberInput from '@/components/ui/v2/number-input';

export function NumberInputDemo() {
  const [quantity, setQuantity] = useState<number | null>(2);
  const [result, setResult] = useState('');

  return (
    <form
      className="flex w-full max-w-sm flex-col gap-5"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        setResult('Saved ' + data.get('quantity') + ' items at $' + data.get('price') + ' each.');
      }}
      onReset={() => setResult('')}
    >
      <Field.Root name="quantity">
        <Field.Label>Quantity</Field.Label>
        <NumberInput.Root defaultValue={2} min={1} max={8} required onValueChange={setQuantity}>
          <NumberInput.Group>
            <NumberInput.Decrement aria-label="Decrease quantity" />
            <NumberInput.Control />
            <NumberInput.Increment aria-label="Increase quantity" />
          </NumberInput.Group>
        </NumberInput.Root>
        <Field.Description>Choose between 1 and 8 items. Use the arrow keys to step.</Field.Description>
        <Field.Error match="valueMissing">Enter a quantity.</Field.Error>
      </Field.Root>
      <Field.Root name="price">
        <Field.Label>Unit price</Field.Label>
        <NumberInput.Root defaultValue={19.99} min={0} max={999} step={0.01} locale="en-US" format={{ style: 'currency', currency: 'USD' }}>
          <NumberInput.Group>
            <NumberInput.Decrement aria-label="Decrease unit price" />
            <NumberInput.Control />
            <NumberInput.Increment aria-label="Increase unit price" />
          </NumberInput.Group>
        </NumberInput.Root>
        <Field.Description>Formatted as USD; changes in one-cent steps.</Field.Description>
      </Field.Root>
      <Field.Root name="seats">
        <Field.Label>Seats included</Field.Label>
        <NumberInput.Root defaultValue={5} readOnly>
          <NumberInput.Group><NumberInput.Control /></NumberInput.Group>
        </NumberInput.Root>
        <Field.Description>Set by your plan. This value is read-only.</Field.Description>
      </Field.Root>
      <Field.Root name="stock" disabled>
        <Field.Label>Available stock</Field.Label>
        <NumberInput.Root defaultValue={0} min={0}>
          <NumberInput.Group>
            <NumberInput.Decrement aria-label="Decrease stock" />
            <NumberInput.Control />
            <NumberInput.Increment aria-label="Increase stock" />
          </NumberInput.Group>
        </NumberInput.Root>
        <Field.Description>Stock editing is currently disabled.</Field.Description>
      </Field.Root>
      <p className="text-paragraph-sm text-text-sub-600">Current quantity: {quantity ?? 'empty'}</p>
      <div className="flex gap-3">
        <Button.Root type="submit">Save order</Button.Root>
        <Button.Root type="reset" className="bg-bg-weak-50 text-text-sub-600 hover:bg-bg-soft-200">Reset order</Button.Root>
      </div>
      <output aria-label="Order result" className="text-paragraph-sm text-text-sub-600">{result}</output>
    </form>
  );
}`;
