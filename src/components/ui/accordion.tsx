/*
 * Adapted from shadcn/ui "accordion" (MIT, https://ui.shadcn.com/r/styles/new-york-v4/accordion.json).
 * Kept: the Radix Accordion composition (aria-expanded, aria-controls, arrow / Home / End keys,
 * measured content height). Removed: Tailwind classes and `cn`.
 * Changed: content is force-mounted so every answer is in the prerendered HTML; CSS hides closed
 * panels. Plus / minus replaces the chevron. Styled in src/styles/sections/faq.css.
 */
import type { ComponentProps } from 'react'
import { Minus, Plus } from 'lucide-react'
import { Accordion as AccordionPrimitive } from 'radix-ui'

export const Accordion = AccordionPrimitive.Root

export function AccordionItem(props: ComponentProps<typeof AccordionPrimitive.Item>) {
  return <AccordionPrimitive.Item data-slot="accordion-item" className="faq-item" {...props} />
}

export function AccordionTrigger({ children, ...props }: ComponentProps<typeof AccordionPrimitive.Trigger>) {
  return (
    <AccordionPrimitive.Header className="faq-item__heading">
      <AccordionPrimitive.Trigger data-slot="accordion-trigger" className="faq-item__trigger" {...props}>
        <span>{children}</span>
        <span className="faq-item__icon" aria-hidden="true">
          <Plus className="faq-item__plus" size={18} />
          <Minus className="faq-item__minus" size={18} />
        </span>
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
}

export function AccordionContent({ children, ...props }: ComponentProps<typeof AccordionPrimitive.Content>) {
  return (
    <AccordionPrimitive.Content data-slot="accordion-content" className="faq-answer" forceMount {...props}>
      <div className="faq-answer__inner">{children}</div>
    </AccordionPrimitive.Content>
  )
}
