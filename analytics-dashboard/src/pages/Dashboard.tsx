import { Box } from "@mui/material"
import { useEffect, useState, useRef } from "react"

import Sidebar from "../components/Sidebar"
import Topbar from "../components/Topbar"

import StatsSection from "../sections/StatsSection"
import ChartSection from "../sections/ChartSection"

import { fetchProducts } from "../servives/dashboardApi"
import type { Product } from "../types/product"

export default function Dashboard() {

  const [products, setProducts] = useState<Product[]>([])
  const hasFetched = useRef(false);

  useEffect(() => {
    if(hasFetched.current)return
    hasFetched.current = true
      
    const loadData = async () => {
      const data = await fetchProducts()
      setProducts(data)
    }

    loadData()
  }, [])

  return (
    <Box sx={{ display: "flex" }}>

      <Sidebar />

      <Box sx={{ flexGrow: 1 }}>

        <Topbar />

        <Box sx={{ p: 3 }}>

          <StatsSection products={products} />

          <ChartSection products={products} />

        </Box>

      </Box>

    </Box>
  )
}