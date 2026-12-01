import * as Input from '@coreui/ui-v1/input';

export default function InputDemo() {
  return (
    <div className='w-full max-w-sm'>
      <Input.Root>
        <Input.Wrapper>
          <Input.Input placeholder='Placeholder' />
        </Input.Wrapper>
      </Input.Root>
    </div>
  );
}

export const code = `import * as Input from '@coreui/ui-v1/input';

export function InputDemo() {
  return (
    <div className='w-full max-w-sm'>
      <Input.Root>
        <Input.Wrapper>
          <Input.Input placeholder='Placeholder' />
        </Input.Wrapper>
      </Input.Root>
    </div>
  );
}`;
