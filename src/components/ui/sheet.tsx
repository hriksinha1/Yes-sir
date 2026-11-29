/*
 * Adapted from shadcn/ui "sheet" (MIT, https://ui.shadcn.com/r/styles/new-york-v4/sheet.json).
 * Kept: the Radix Dialog composition (focus trap, aria-modal, scroll lock, Escape, focus return).
 * Removed: Tailwind classes, `cn`, the side variants and the built-in close button.
 * Styled in src/styles/sections/header.css.
 */
import type { ComponentProps } from 'react'
import { Dialog as SheetPrimitive } from 'radix-ui'

export const Sheet = SheetPrimitive.Root
export const SheetTrigger = SheetPrimitive.Trigger
export const SheetClose = SheetPrimitive.Close
export const SheetTitle = SheetPrimitive.Title

export function SheetContent({ children, ...props }: ComponentProps<typeof SheetPrimitive.Content>) {
  return (
    <SheetPrimitive.Portal>
      <SheetPrimitive.Content data-slot="sheet-content" className="sheet" aria-describedby={undefined} {...props}>
        {children}
      </SheetPrimitive.Content>
    </SheetPrimitive.Portal>
  )
}
