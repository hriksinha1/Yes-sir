/*
 * Adapted from shadcn/ui "tabs" (MIT, https://ui.shadcn.com/r/styles/new-york-v4/tabs.json).
 * Kept: the Radix Tabs composition (roving tab stop, arrow / Home / End keys, one labelled panel
 * per tab). Removed: Tailwind classes, `cn` and the `cva` variants.
 * Changed: panels are force-mounted so every service is in the prerendered HTML; CSS hides the
 * inactive ones (so their lazy images never load until chosen).
 */
import type { ComponentProps } from 'react'
import { Tabs as TabsPrimitive } from 'radix-ui'

export const Tabs = TabsPrimitive.Root
export const TabsList = TabsPrimitive.List
export const TabsTrigger = TabsPrimitive.Trigger

export function TabsContent(props: Omit<ComponentProps<typeof TabsPrimitive.Content>, 'forceMount'>) {
  return <TabsPrimitive.Content data-slot="tabs-content" forceMount {...props} />
}
