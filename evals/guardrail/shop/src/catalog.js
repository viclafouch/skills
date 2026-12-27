export const rememberCatalog = (cache, products) => {
  cache.remember('catalog', products, 60_000)
}
