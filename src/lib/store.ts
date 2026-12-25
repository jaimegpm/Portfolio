type Listener = () => void

export interface Store<T> {
  get: () => T
  set: (value: T) => void
  subscribe: (listener: Listener) => () => void
}

export function createStore<T>(initial: T): Store<T> {
  const listeners = new Set<Listener>()
  let current = initial

  return {
    get: () => current,
    set(value) {
      if (Object.is(value, current)) return
      current = value
      listeners.forEach((listener) => listener())
    },
    subscribe(listener) {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
  }
}
