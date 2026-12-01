import * as React from 'react';
import { RiArrowRightLine } from '@remixicon/react';

import * as ButtonPrimitive from '@coreui/ui-v1/button';
import { buttonVariants } from '@coreui/ui-v1/button';
import type { VariantProps } from '@coreui/utils/tv';

type ButtonProps = VariantProps<typeof buttonVariants> &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    asChild?: boolean;
    startIcon?: React.ElementType;
    endIcon?: React.ElementType;
  };

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ children, startIcon, endIcon, ...rest }, forwardedRef) => {
    return (
      <ButtonPrimitive.Root ref={forwardedRef} {...rest}>
        {startIcon ? <ButtonPrimitive.Icon as={startIcon} /> : null}
        {children}
        {endIcon ? <ButtonPrimitive.Icon as={endIcon} /> : null}
      </ButtonPrimitive.Root>
    );
  },
);
Button.displayName = 'Button';

export default function ButtonComposition() {
  return <Button endIcon={RiArrowRightLine}>Button</Button>;
}

export const code = `import * as React from 'react';
import { RiArrowRightLine } from '@remixicon/react';

import * as ButtonPrimitive from '@coreui/ui-v1/button';
import type { VariantProps } from '@coreui/utils/tv';
import { buttonVariants } from '@coreui/ui-v1/button';

type ButtonProps = VariantProps<typeof buttonVariants> &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    asChild?: boolean;
    startIcon?: React.ElementType;
    endIcon?: React.ElementType;
  };

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ children, startIcon, endIcon, ...rest }, forwardedRef) => {
    return (
      <ButtonPrimitive.Root ref={forwardedRef} {...rest}>
        {startIcon ? <ButtonPrimitive.Icon as={startIcon} /> : null}
        {children}
        {endIcon ? <ButtonPrimitive.Icon as={endIcon} /> : null}
      </ButtonPrimitive.Root>
    );
  },
);
Button.displayName = 'Button';

export default function ButtonComposition() {
  return <Button endIcon={RiArrowRightLine}>Button</Button>;
}`;
