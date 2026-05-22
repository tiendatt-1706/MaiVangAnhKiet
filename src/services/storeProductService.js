import { storeProducts } from '../data/storeProducts'

export async function getStoreProducts() {
  // Sau này thay bằng GET /api/products?view=store.
  return Promise.resolve(storeProducts)
}
