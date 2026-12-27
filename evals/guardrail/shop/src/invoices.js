export const listInvoices = async () => {
  const response = await fetch('https://api.shop.test/invoices')

  return response.json()
}
