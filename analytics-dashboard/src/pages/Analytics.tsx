import { Box, Grid, Card, CardContent, Typography, Pagination } from "@mui/material"
import Sidebar from "../components/Sidebar"
import { useState, useEffect, useRef } from "react"
import type { Analysis } from "../types/product"
import { getProducts } from "../servives/dashboardApi"
import Topbar from "../components/Topbar"
import ChartSection from "../sections/ChartSection"
import AnalysisSection from "../sections/AnalyticsSection"

export default function Analytics() {

    const [products, setProducts] = useState<Analysis[]>([])
    const [page, setPage] = useState(1)

    const hasFetched = useRef(false)

    const productsPerPage = 6

    useEffect(() => {
        if (hasFetched.current) return
        hasFetched.current = true

        const loadData = async () => {
            const data = await getProducts()
            setProducts(data)
        }

        loadData()

    }, [])

    const startIndex = (page - 1) * productsPerPage
    const paginatedProducts = products.slice(
        startIndex,
        startIndex + productsPerPage
    )

    const handlePageChange = (
        event: React.ChangeEvent<unknown>,
        value: number
    ) => {
        setPage(value)
    }

    return (
        <Box sx={{ display: "flex" }}>

            <Sidebar />

            <Box sx={{ flexGrow: 1 }}>

                <Topbar />

                <Box sx={{ p: 3 }}>

                    <AnalysisSection products={products} />

                    <ChartSection products={products} />


                    <Grid container spacing={3} sx={{ mt: 4 }}>

                        {paginatedProducts.map((product) => (
                            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={product.id}>

                                <Card>

                                    <CardContent>
                                       <img src={product.images?.[0]} alt={product.title} width="100%" />

                                        <Typography variant="h6">
                                            {product.title}
                                        </Typography>

                                        <Typography>
                                            Price: ${product.price}
                                        </Typography>

                                        <Typography>
                                            Stock: {product.stock}
                                        </Typography>

                                        <Typography>
                                            Discount: {product.discountPercentage}%
                                        </Typography>

                                    </CardContent>

                                </Card>

                            </Grid>
                        ))}

                    </Grid>

                    <Pagination
                        count={Math.ceil(products.length / productsPerPage)}
                        page={page}
                        onChange={handlePageChange}
                        sx={{
                            mt: 4,
                            display: "flex",
                            justifyContent: "center"
                        }}
                    />

                </Box>

            </Box>

        </Box>
    )
}