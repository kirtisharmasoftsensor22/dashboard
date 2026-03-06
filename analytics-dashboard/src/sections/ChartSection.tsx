import type { Analysis, Product } from "../types/product"
import DataChart from "../components/DataChart"

type Props = {
  products: Product[] | Analysis[]
}

export default function ChartSection({ products }: Props) {

  const chartData = products.map((p) => ({
    name: p.title,
    price: p.price
  }))

  return (
    <DataChart data={chartData} />
  )
}