import type { Product , Analysis } from "../types/product"

export const fetchProducts = async (): Promise<Product[]> => {
  const res = await fetch("https://dummyjson.com/products")

  const data = await res.json()

  return data.products
}

export const getProducts = async (): Promise<Analysis[]>=>{
  const res = await fetch("https://dummyjson.com/products")
  const data = await res.json()
  return data.products
}