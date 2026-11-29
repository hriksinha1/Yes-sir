import { useState } from 'react'

export function useCarousel<T>(items: readonly T[]) {
  if (items.length === 0) {
    throw new Error('useCarousel requires at least one item.')
  }

  const [index, setIndex] = useState(0)
  const current = items[index]

  if (current === undefined) {
    throw new Error('Carousel index is outside the item collection.')
  }

  const step = (amount: number) => {
    setIndex((currentIndex) => (currentIndex + amount + items.length) % items.length)
  }

  return {
    current,
    index,
    count: items.length,
    previous: () => step(-1),
    next: () => step(1),
    select: (nextIndex: number) => setIndex(nextIndex),
  }
}
