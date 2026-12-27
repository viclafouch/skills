const BASE_URL = 'https://api.shop.test'
const TIMEOUT_MS = 5000

export const request = async (path) => {
  const response = await fetch(`${BASE_URL}${path}`, {
    signal: AbortSignal.timeout(TIMEOUT_MS)
  })

  return response.json()
}
