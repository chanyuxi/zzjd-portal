import type * as React from 'react'

import { cva, type VariantProps } from 'class-variance-authority'
import { Slot } from 'radix-ui'

import { cn } from '@/libs/utils'

const buttonVariants = cva(
  [
    'inline-flex shrink-0 items-center justify-center gap-2 rounded-control',
    'text-[15px] font-semibold whitespace-nowrap transition-colors',
    'disabled:pointer-events-none disabled:opacity-60',
  ],
  {
    defaultVariants: {
      size: 'default',
      variant: 'default',
    },
    variants: {
      size: {
        default: 'min-h-11 px-5',
        icon: 'size-11',
        lg: 'min-h-12 px-4 text-sm sm:min-h-13 sm:px-6 sm:text-[15px]',
        link: 'min-h-11',
      },
      variant: {
        bare: 'text-inherit',
        default: 'bg-primary text-primary-foreground hover:bg-primary-hover',
        ghost: 'hover:bg-accent hover:text-primary',
        inverse: 'bg-white text-primary hover:bg-primary-light',
        link: 'text-primary underline-offset-4 hover:underline',
        outline: 'border border-primary text-primary hover:bg-accent',
      },
    },
  },
)

function Button({
  asChild = false,
  className,
  size = 'default',
  variant = 'default',
  ...props
}: {
  asChild?: boolean
}
& React.ComponentProps<'button'> & VariantProps<typeof buttonVariants>) {
  const Comp = asChild ? Slot.Root : 'button'

  return (
    <Comp
      className={cn(buttonVariants({ className, size, variant }))}
      data-size={size}
      data-slot="button"
      data-variant={variant}
      {...props}
    />
  )
}

export { Button, buttonVariants }
