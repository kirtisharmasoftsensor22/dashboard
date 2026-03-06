import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer
} from "recharts"

type Props = {
  data: any[]
}

export default function DataChart({ data }: Props) {

  return (
    <ResponsiveContainer width="100%" height={400}>

      <BarChart data={data}>

        <XAxis dataKey="name" />

        <YAxis />

        <Tooltip />

        <Bar dataKey="price" />

      </BarChart>

    </ResponsiveContainer>
  )
}