export type Product = {
  id: number
  title: string
  price: number
  rating: number
  stock: number
  brand: string
  category: string
  discountPercentage: number
}

export type Analysis = {
  id:number
  title:string
  description:string
  category:string
  price:number | string
  discountPercentage:number
  rating:number
  brand:string
  availabilityStatus:string
  stock:number
  images:string
}