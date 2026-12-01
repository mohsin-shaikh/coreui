import { RiArrowRightLine } from '@remixicon/react';

import * as ButtonPrimitive from '@coreui/ui/button';

type ButtonProps = Omit<React.ComponentProps<typeof ButtonPrimitive.Root>, 'children'> & {
  children?: React.ReactNode;
  startIcon?: React.ElementType;
  endIcon?: React.ElementType;
};

function Button({ children, startIcon: StartIcon, endIcon: EndIcon, ...props }: ButtonProps) {
  return (
    <ButtonPrimitive.Root {...props}>
      {StartIcon ? (
        <ButtonPrimitive.Icon>
          <StartIcon />
        </ButtonPrimitive.Icon>
      ) : null}
      {children}
      {EndIcon ? (
        <ButtonPrimitive.Icon>
          <EndIcon />
        </ButtonPrimitive.Icon>
      ) : null}
    </ButtonPrimitive.Root>
  );
}

export default function ButtonCompositionDemo() {
  return <Button endIcon={RiArrowRightLine}>Button</Button>;
}

export const code = `import { RiArrowRightLine } from '@remixicon/react';

import * as ButtonPrimitive from '@coreui/ui/button';

type ButtonProps = Omit<React.ComponentProps<typeof ButtonPrimitive.Root>, 'children'> & {
  children?: React.ReactNode;
  startIcon?: React.ElementType;
  endIcon?: React.ElementType;
};

function Button({ children, startIcon: StartIcon, endIcon: EndIcon, ...props }: ButtonProps) {
  return (
    <ButtonPrimitive.Root {...props}>
      {StartIcon ? (
        <ButtonPrimitive.Icon>
          <StartIcon />
        </ButtonPrimitive.Icon>
      ) : null}
      {children}
      {EndIcon ? (
        <ButtonPrimitive.Icon>
          <EndIcon />
        </ButtonPrimitive.Icon>
      ) : null}
    </ButtonPrimitive.Root>
  );
}

export function ButtonCompositionDemo() {
  return <Button endIcon={RiArrowRightLine}>Button</Button>;
}`;
