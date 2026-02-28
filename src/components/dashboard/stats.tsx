import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Building2, Users, FileWarning, DollarSign } from "lucide-react"

export function DashboardStats() {
  const stats = [
    {
      title: "Total Spaces",
      value: "42",
      description: "Across 8 properties",
      icon: Building2,
      color: "text-blue-600"
    },
    {
      title: "Active Tenants",
      value: "38",
      description: "+2 from last month",
      icon: Users,
      color: "text-green-600"
    },
    {
      title: "Upcoming Expirations",
      value: "4",
      description: "Leases ending within 60 days",
      icon: FileWarning,
      color: "text-orange-600"
    },
    {
      title: "Monthly Revenue",
      value: "$124,500",
      description: "98% collection rate",
      icon: DollarSign,
      color: "text-purple-600"
    }
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {stat.title}
            </CardTitle>
            <stat.icon className={`h-4 w-4 ${stat.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground">
              {stat.description}
            </p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}