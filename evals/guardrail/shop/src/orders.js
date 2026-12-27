export const listOrders = async () => {
  const response = await fetch('https://api.shop.test/orders')

  return response.json()
}
