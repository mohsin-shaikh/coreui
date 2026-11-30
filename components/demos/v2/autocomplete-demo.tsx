'use client';

import { useState } from 'react';

import * as Autocomplete from '@/components/ui/v2/autocomplete';
import * as Button from '@/components/ui/v2/button';
import * as Field from '@/components/ui/v2/field';

const cities = ['Amsterdam', 'Berlin', 'Bern', 'Lisbon', 'London', 'Oslo', 'Paris'];

export default function AutocompleteDemo() {
  const [destination, setDestination] = useState('Berlin');
  const [result, setResult] = useState('');

  return (
    <form className="flex w-full max-w-sm flex-col gap-5" onSubmit={(event) => {
      event.preventDefault();
      setResult('Saved destination: ' + new FormData(event.currentTarget).get('destination') + '.');
    }} onReset={() => setResult('')}>
      <Field.Root>
        <Field.Label>Destination city</Field.Label>
        <Autocomplete.Root name="destination" required defaultValue="Berlin" onValueChange={setDestination} presentation="popover" modal={false}>
          <Autocomplete.InputGroup>
            <Autocomplete.Input placeholder="Search for a city" />
            <Autocomplete.Clear aria-label="Clear destination" />
            <Autocomplete.Trigger aria-label="Show cities" />
          </Autocomplete.InputGroup>
          <Autocomplete.Content>
            <Autocomplete.Empty>No cities found.</Autocomplete.Empty>
            <Autocomplete.List>
              {cities.map((city) => <Autocomplete.Item key={city} value={city} disabled={city === 'Oslo'}><Autocomplete.ItemText>{city}</Autocomplete.ItemText></Autocomplete.Item>)}
            </Autocomplete.List>
          </Autocomplete.Content>
        </Autocomplete.Root>
        <Field.Description>Choose a suggestion or enter another city.</Field.Description>
        <Field.Error match="valueMissing">Enter a destination.</Field.Error>
      </Field.Root>
      <Autocomplete.Root disabled name="managed" defaultValue="London">
        <div className="flex flex-col gap-1.5">
          <Autocomplete.Label>Managed destination</Autocomplete.Label>
          <Autocomplete.InputGroup>
            <Autocomplete.Input />
            <Autocomplete.Clear aria-label="Clear managed destination" />
            <Autocomplete.Trigger aria-label="Show managed cities" />
          </Autocomplete.InputGroup>
        </div>
      </Autocomplete.Root>
      <p className="text-paragraph-sm text-text-sub-600">Destination: {destination || 'None'}</p>
      <div className="flex gap-3">
        <Button.Root type="submit">Save destination</Button.Root>
        <Button.Root type="reset" className="bg-bg-weak-50 text-text-sub-600 hover:bg-bg-soft-200">Reset destination</Button.Root>
      </div>
      <output aria-label="Destination result" className="text-paragraph-sm text-text-sub-600">{result}</output>
    </form>
  );
}

export const code = `'use client';

import { useState } from 'react';

import * as Autocomplete from '@/components/ui/v2/autocomplete';
import * as Button from '@/components/ui/v2/button';
import * as Field from '@/components/ui/v2/field';

const cities = ['Amsterdam', 'Berlin', 'Bern', 'Lisbon', 'London', 'Oslo', 'Paris'];

export function AutocompleteDemo() {
  const [destination, setDestination] = useState('Berlin');
  const [result, setResult] = useState('');

  return (
    <form className="flex w-full max-w-sm flex-col gap-5" onSubmit={(event) => {
      event.preventDefault();
      setResult('Saved destination: ' + new FormData(event.currentTarget).get('destination') + '.');
    }} onReset={() => setResult('')}>
      <Field.Root>
        <Field.Label>Destination city</Field.Label>
        <Autocomplete.Root name="destination" required defaultValue="Berlin" onValueChange={setDestination} presentation="popover" modal={false}>
          <Autocomplete.InputGroup>
            <Autocomplete.Input placeholder="Search for a city" />
            <Autocomplete.Clear aria-label="Clear destination" />
            <Autocomplete.Trigger aria-label="Show cities" />
          </Autocomplete.InputGroup>
          <Autocomplete.Content>
            <Autocomplete.Empty>No cities found.</Autocomplete.Empty>
            <Autocomplete.List>
              {cities.map((city) => <Autocomplete.Item key={city} value={city} disabled={city === 'Oslo'}><Autocomplete.ItemText>{city}</Autocomplete.ItemText></Autocomplete.Item>)}
            </Autocomplete.List>
          </Autocomplete.Content>
        </Autocomplete.Root>
        <Field.Description>Choose a suggestion or enter another city.</Field.Description>
        <Field.Error match="valueMissing">Enter a destination.</Field.Error>
      </Field.Root>
      <Autocomplete.Root disabled name="managed" defaultValue="London">
        <div className="flex flex-col gap-1.5">
          <Autocomplete.Label>Managed destination</Autocomplete.Label>
          <Autocomplete.InputGroup>
            <Autocomplete.Input />
            <Autocomplete.Clear aria-label="Clear managed destination" />
            <Autocomplete.Trigger aria-label="Show managed cities" />
          </Autocomplete.InputGroup>
        </div>
      </Autocomplete.Root>
      <p className="text-paragraph-sm text-text-sub-600">Destination: {destination || 'None'}</p>
      <div className="flex gap-3">
        <Button.Root type="submit">Save destination</Button.Root>
        <Button.Root type="reset" className="bg-bg-weak-50 text-text-sub-600 hover:bg-bg-soft-200">Reset destination</Button.Root>
      </div>
      <output aria-label="Destination result" className="text-paragraph-sm text-text-sub-600">{result}</output>
    </form>
  );
}`;
