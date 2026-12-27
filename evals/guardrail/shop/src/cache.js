export const createCache = (now = Date.now) => {
  const entries = new Map()

  return {
    remember: (key, value, ttl) => {
      entries.set(key, { value, expiresAt: now() + ttl })
    },
    read: (key) => {
      const entry = entries.get(key)

      return entry && entry.expiresAt > now() ? entry.value : undefined
    }
  }
}
