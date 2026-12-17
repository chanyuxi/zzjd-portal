import type * as React from 'react'

import { CheckIcon, ChevronDownIcon, ChevronUpIcon } from 'lucide-react'
import { Select as SelectPrimitive } from 'radix-ui'

import { cn } from '@/libs/utils'

const Select = SelectPrimitive.Root
const SelectGroup = SelectPrimitive.Group
const SelectValue = SelectPrimitive.Value

function SelectContent({ children, className, ...props }: React.ComponentProps<typeof SelectPrimitive.Content>) {
  return (
    <SelectPrimitive.Portal>
      <SelectPrimitive.Content
        className={cn(
          'relative z-50 flex max-h-[min(24rem,var(--radix-select-content-available-height))]',
          'w-(--radix-select-trigger-width) flex-col overflow-hidden',
          'rounded-panel border border-brand-dark/15 bg-surface text-foreground shadow-dropdown',
          'data-[state=open]:animate-in data-[state=open]:fade-in',
          className,
        )}
        collisionPadding={12}
        data-slot="select-content"
        position="popper"
        sideOffset={6}
        {...props}
      >
        <SelectPrimitive.ScrollUpButton className="flex justify-center py-1 text-muted-foreground">
          <ChevronUpIcon size={16} />
        </SelectPrimitive.ScrollUpButton>
        <SelectPrimitive.Viewport className="overscroll-contain p-1.5">
          {children}
        </SelectPrimitive.Viewport>
        <SelectPrimitive.ScrollDownButton className="flex justify-center py-1 text-muted-foreground">
          <ChevronDownIcon size={16} />
        </SelectPrimitive.ScrollDownButton>
      </SelectPrimitive.Content>
    </SelectPrimitive.Portal>
  )
}

function SelectItem({ children, className, ...props }: React.ComponentProps<typeof SelectPrimitive.Item>) {
  return (
    <SelectPrimitive.Item
      className={cn(
        'relative flex min-h-11 cursor-pointer items-center rounded-control py-2 pr-10 pl-3 text-[15px]',
        'outline-hidden select-none',
        'data-disabled:pointer-events-none data-disabled:opacity-50',
        'data-highlighted:bg-accent data-highlighted:text-primary',
        'data-[state=checked]:font-semibold data-[state=checked]:text-primary',
        className,
      )}
      data-slot="select-item"
      {...props}
    >
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator className="absolute right-3">
        <CheckIcon size={18} />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  )
}

function SelectLabel({ className, ...props }: React.ComponentProps<typeof SelectPrimitive.Label>) {
  return (
    <SelectPrimitive.Label
      className={cn('mt-1 border-t border-border px-3 pt-3 pb-1 text-sm text-secondary-foreground', className)}
      data-slot="select-label"
      {...props}
    />
  )
}

function SelectTrigger({ children, className, ...props }: React.ComponentProps<typeof SelectPrimitive.Trigger>) {
  return (
    <SelectPrimitive.Trigger
      className={cn(
        'flex min-h-12 w-full items-center justify-between gap-2 rounded-control border border-input',
        'bg-surface px-3 py-2 text-base',
        'hover:border-foreground focus-visible:border-ring disabled:cursor-not-allowed',
        'disabled:opacity-50 aria-invalid:border-destructive data-[state=open]:border-ring',
        '[&[data-state=open]>svg]:rotate-180',
        className,
      )}
      data-slot="select-trigger"
      {...props}
    >
      {children}
      <SelectPrimitive.Icon asChild>
        <ChevronDownIcon className="size-4 text-secondary-foreground transition-transform" />
      </SelectPrimitive.Icon>
    </SelectPrimitive.Trigger>
  )
}

export { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue }
