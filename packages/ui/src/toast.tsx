'use client';

import {
  Toast, ToastAction, ToastClose, ToastDescription, ToastProgress, ToastRegion, ToastTitle,
  type ToastType,
} from '@ui-sdk/react/toast';
import { RiCheckboxCircleLine, RiCloseLine, RiErrorWarningLine, RiInformationLine, RiLoader4Line } from '@remixicon/react';

import { cn } from '@coreui/utils/cn';

const icons = {
  default: RiInformationLine,
  success: RiCheckboxCircleLine,
  info: RiInformationLine,
  warning: RiErrorWarningLine,
  error: RiErrorWarningLine,
  loading: RiLoader4Line,
} satisfies Record<ToastType, typeof RiInformationLine>;

function Region({ className, children, ...props }: React.ComponentProps<typeof ToastRegion>) {
  return <ToastRegion className={(state) => cn(
    'group/toast-region z-50 w-96 max-w-[calc(100vw-2rem)] [--toast-direction:-1] data-[side=top]:[--toast-direction:1]',
    'h-(--toast-front-height) data-expanded:h-[calc(var(--toast-stack-height)+(var(--toast-count)-1)*12px)]',
    typeof className === 'function' ? className(state) : className,
  )} {...props}>
    {children ?? ((item) => {
      const Icon = icons[item.type ?? 'default'];
      return <Root>
        <Icon aria-hidden="true" className={cn('mt-0.5 size-5 shrink-0 text-text-sub-600 group-data-[type=success]/toast:text-success-base group-data-[type=info]/toast:text-information-base group-data-[type=warning]/toast:text-warning-base group-data-[type=error]/toast:text-error-base', item.type === 'loading' && 'animate-spin motion-reduce:animate-none')} />
        <div className="min-w-0 flex-1"><Title /><Description /></div>
        {item.cancel && <Close action={item.cancel.onCancel}>{item.cancel.label}</Close>}
        <Action />
        {item.dismissible !== false && <Close />}
      </Root>;
    })}
  </ToastRegion>;
}

function Root({ className, ...props }: React.ComponentProps<typeof Toast>) {
  return <Toast className={(state) => cn(
    'group/toast absolute inset-x-0 flex select-none items-start gap-3 overflow-hidden rounded-16 bg-bg-white-0 p-4 text-text-strong-950 shadow-regular-md ring-1 ring-inset ring-stroke-soft-200 outline-none focus-visible:ring-2 focus-visible:ring-primary-base',
    'group-data-[side=bottom]/toast-region:bottom-0 group-data-[side=top]/toast-region:top-0 group-data-[side=bottom]/toast-region:origin-bottom group-data-[side=top]/toast-region:origin-top',
    'h-(--toast-height) [z-index:calc(100-var(--toast-index))] [--toast-y:calc(var(--toast-direction)*var(--toast-index)*12px)] [translate:var(--toast-swipe-x,0px)_calc(var(--toast-y)+var(--toast-swipe-y,0px))] [scale:calc(1-var(--toast-index)*0.05)]',
    '[&:not([data-front],[data-expanded])]:h-(--toast-front-height) data-expanded:[--toast-y:calc(var(--toast-direction)*(var(--toast-offset)+var(--toast-index)*12px))] data-expanded:scale-100',
    'transition-[translate,scale,opacity,height] duration-300 ease-out data-starting-style:transition-none [&[data-starting-style][data-front]]:[--toast-y:calc(var(--toast-direction)*-100%)] [&[data-starting-style]:not([data-front])]:opacity-0 data-ending-style:opacity-0 data-swiping:transition-none motion-reduce:transition-none',
    typeof className === 'function' ? className(state) : className,
  )} {...props} />;
}

function Title({ className, ...props }: React.ComponentProps<typeof ToastTitle>) {
  return <ToastTitle className={(state) => cn('break-words text-label-sm', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function Description({ className, ...props }: React.ComponentProps<typeof ToastDescription>) {
  return <ToastDescription className={(state) => cn('mt-1 break-words text-paragraph-sm text-text-sub-600', typeof className === 'function' ? className(state) : className)} {...props} />;
}

const buttonClasses = 'inline-flex min-h-7 shrink-0 items-center justify-center rounded-md px-2 text-label-xs outline-none transition-colors hover:bg-bg-weak-50 focus-visible:ring-2 focus-visible:ring-primary-base data-pending:cursor-progress motion-reduce:transition-none';

function Action({ className, ...props }: React.ComponentProps<typeof ToastAction>) {
  return <ToastAction className={(state) => cn(buttonClasses, 'text-primary-base ring-1 ring-inset ring-stroke-soft-200', typeof className === 'function' ? className(state) : className)} {...props} />;
}

function Close({ className, children, 'aria-label': label, ...props }: React.ComponentProps<typeof ToastClose>) {
  return <ToastClose aria-label={label ?? (children == null ? 'Dismiss notification' : undefined)} className={(state) => cn(buttonClasses, 'text-text-sub-600', children == null && 'size-7 px-0', typeof className === 'function' ? className(state) : className)} {...props}>
    {children ?? <RiCloseLine aria-hidden="true" className="size-4" />}
  </ToastClose>;
}

function Progress({ className, ...props }: React.ComponentProps<typeof ToastProgress>) {
  return <ToastProgress className={(state) => cn(
    'absolute start-0 bottom-0 h-0.5 w-full bg-text-soft-400 [animation:coreui-toast-progress_var(--toast-duration)_linear_forwards] data-paused:[animation-play-state:paused]',
    typeof className === 'function' ? className(state) : className,
  )} {...props} />;
}

export { Region, Root, Title, Description, Action, Close, Progress };
export { createToaster, toast } from '@ui-sdk/react/toast';
export type { Toaster, ToastData, ToastOptions, ToastType, ToastDismissDetails, ToastActionDetails } from '@ui-sdk/react/toast';
