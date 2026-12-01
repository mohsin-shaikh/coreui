'use client';

import { TokenInput, TokenInputEditor, TokenInputToken, TokenInputTokenRemove, type TokenInputProps } from '@ui-sdk/react/token-input';
import { RiCloseLine } from '@remixicon/react';
import { cn } from '@coreui/utils/cn';

function Root({ children, renderToken, ...props }: TokenInputProps) {
  return <TokenInput renderToken={renderToken ?? ((token) => <Token>{token.label}<TokenRemove /></Token>)} {...props}>{children ?? <Editor />}</TokenInput>;
}

function Editor({ className, ...props }: React.ComponentProps<typeof TokenInputEditor>) {
  return <TokenInputEditor className={(state) => cn(
    'min-h-28 w-full min-w-0 whitespace-pre-wrap break-words rounded-10 bg-bg-white-0 px-3 py-2.5 text-paragraph-sm text-text-strong-950 shadow-regular-xs ring-1 ring-inset ring-stroke-soft-200 outline-none',
    'focus-visible:shadow-button-important-focus focus-visible:ring-stroke-strong-950 aria-invalid:ring-error-base data-disabled:cursor-not-allowed data-disabled:bg-bg-weak-50 data-disabled:text-text-disabled-300 data-readonly:bg-bg-weak-50',
    'data-empty:before:pointer-events-none data-empty:before:text-text-sub-600 data-empty:before:content-[attr(aria-placeholder)] data-disabled:before:text-text-disabled-300',
    typeof className === 'function' ? className(state) : className,
  )} {...props} />;
}

function Token({ className, ...props }: React.ComponentProps<typeof TokenInputToken>) {
  return <TokenInputToken className={(state) => cn(
    'mx-0.5 inline-flex max-w-full items-center gap-1 rounded-md bg-primary-alpha-10 px-1.5 py-0.5 align-baseline text-label-sm text-primary-base ring-1 ring-inset ring-transparent',
    'data-selected:ring-primary-base data-pending:animate-pulse motion-reduce:animate-none data-unresolved:bg-warning-lighter data-unresolved:text-text-strong-950 data-unresolved:ring-warning-base data-disabled:bg-bg-soft-200 data-disabled:text-text-disabled-300',
    typeof className === 'function' ? className(state) : className,
  )} {...props} />;
}

function TokenRemove({ className, children, ...props }: React.ComponentProps<typeof TokenInputTokenRemove>) {
  return <TokenInputTokenRemove className={(state) => cn(
    'inline-flex size-4 shrink-0 cursor-pointer items-center justify-center rounded hover:bg-primary-alpha-10 data-disabled:pointer-events-none data-readonly:hidden',
    typeof className === 'function' ? className(state) : className,
  )} {...props}>{children ?? <RiCloseLine aria-hidden="true" className="size-3.5" />}</TokenInputTokenRemove>;
}

export { Root, Editor, Token, TokenRemove };
export { createTokenInputController, defaultCodec, fromText, toLabel, toText } from '@ui-sdk/react/token-input';
export type { TokenInputValue, Token as TokenData, TokenCodec, TokenDeletion, TokenInputController, TokenInputValueChangeDetails, TokenInputSubmitDetails, TokenInputProps } from '@ui-sdk/react/token-input';
