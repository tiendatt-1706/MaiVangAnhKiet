import { products } from '../data/products'

export async function getProducts() {
  // Sau này thay bằng GET /api/products.
  return Promise.resolve(products)
}

export async function getProductById(id) {
  // Sau này thay bằng GET /api/products/:id.
  return Promise.resolve(products.find((product) => product.id === id) ?? null)
}
