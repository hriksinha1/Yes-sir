import { useState } from 'react'

/** Splits items into pages of `perPage` and steps through them with wrap-around. */
export function usePager<T>(items: readonly T[], perPage: number) {
  if (items.length === 0 || perPage < 1) {
    throw new Error('usePager requires at least one item and a page size of at least one.')
  }

  const pageCount = Math.ceil(items.length / perPage)
  const [page, setPage] = useState(0)
  const current = Math.min(page, pageCount - 1)

  const step = (amount: number) => {
    setPage((value) => (Math.min(value, pageCount - 1) + amount + pageCount) % pageCount)
  }

  return {
    page: current,
    pageCount,
    items: items.slice(current * perPage, current * perPage + perPage),
    previous: () => step(-1),
    next: () => step(1),
  }
}
