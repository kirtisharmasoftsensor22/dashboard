import { Card, CardContent, Typography } from "@mui/material";

type Props = {
  title: string
  value: string | number
}

export default function StatCard({ title, value }: Props) {
  return (
    <Card>
      <CardContent>

        <Typography variant="h6">
          {title}
        </Typography>

        <Typography variant="h4">
          {value}
        </Typography>

      </CardContent>
    </Card>
  );
}