import { useSyncExternalStore } from 'react'

export interface Store<T> {
  get(): T
  set(next: T): void
  subscribe(fn: (next: T, prev: T) => void): () => void
}

/** Minimal observable value, shared between the HTML UI and the lazily loaded 3D code. */
export function createStore<T>(initial: T): Store<T> {
  let value = initial
  const listeners = new Set<(next: T, prev: T) => void>()
  return {
    get: () => value,
    set(next) {
      if (Object.is(next, value)) return
      const prev = value
      value = next
      listeners.forEach((fn) => fn(next, prev))
    },
    subscribe(fn) {
      listeners.add(fn)
      return () => listeners.delete(fn)
    },
  }
}

export function useStore<T>(store: Store<T>): T {
  return useSyncExternalStore(store.subscribe, store.get, store.get)
}
