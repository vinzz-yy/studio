"use client"

import { Pie, PieChart, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const data = [
  { name: "Occupied", value: 38 },
  { name: "Vacant", value: 4 },
  { name: "Maintenance", value: 2 },
]

const COLORS = ["hsl(var(--primary))", "hsl(var(--accent))", "hsl(var(--muted))"]

export function OccupancyChart() {
  return (
    <Card className="col-span-1">
      <CardHeader>
        <CardTitle>Occupancy Distribution</CardTitle>
        <CardDescription>Current status of all commercial units</CardDescription>
      </CardHeader>
      <CardContent className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
            <Legend verticalAlign="bottom" height={36}/>
          </PieChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  )
}