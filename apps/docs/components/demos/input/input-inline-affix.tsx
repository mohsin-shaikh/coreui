import * as Input from '@coreui/ui-v1/input';

export default function InputInlineAffix() {
  return (
    <div className='w-full max-w-sm'>
      <Input.Root>
        <Input.Wrapper>
          <Input.InlineAffix>€</Input.InlineAffix>
          <Input.Input placeholder='0.00' />
        </Input.Wrapper>
      </Input.Root>
    </div>
  );
}

export const code = `import * as Input from '@coreui/ui-v1/input';

export function InputInlineAffix() {
  return (
    <div className='w-full max-w-sm'>
      <Input.Root>
        <Input.Wrapper>
          <Input.InlineAffix>€</Input.InlineAffix>
          <Input.Input placeholder='0.00' />
        </Input.Wrapper>
      </Input.Root>
    </div>
  );
}`;
