import Grid from "@mui/material/Grid"
import StatCard from "../components/StatCard"
import type { Analysis } from "../types/product"

type Props = {
    products: Analysis[]
}
export default function AnalysisSection({ products }: Props) {
    const totalProducts = products.length
    const totalStock = products.reduce(
        (sum, item) => sum + item.stock,
        0
    )
    const highestDiscount = products.reduce(
        (max, item) => Math.max(max, item.discountPercentage),
        0
    )
    const avgRating =
        products.reduce((sum, item) => sum + item.rating, 0) /
        (products.length || 1)

    return (
        <Grid container spacing={3}>

            <Grid size={{ xs: 12, md: 3 }}>
                <StatCard title="Products" value={totalProducts} />
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
                <StatCard title="Stock" value={totalStock} />
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
                <StatCard title="discount upto" value={highestDiscount + "%"} />
            </Grid>

            <Grid size={{ xs: 12, md: 3 }}>
                <StatCard title="Avg Rating" value={avgRating.toFixed(1)} />
            </Grid>

        </Grid>
    )
}