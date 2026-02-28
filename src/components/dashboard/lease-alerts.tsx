import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"

const alerts = [
  {
    tenant: "Quantum Solutions Inc.",
    space: "Suite 402",
    expires: "2024-05-31",
    status: "Urgent",
  },
  {
    tenant: "Global Logistics Group",
    space: "Bay 5",
    expires: "2024-06-15",
    status: "Pending",
  },
  {
    tenant: "Artisan Coffee Co.",
    space: "Unit 12",
    expires: "2024-08-01",
    status: "In Progress",
  },
]

export function LeaseAlerts() {
  return (
    <Card className="col-span-1">
      <CardHeader>
        <CardTitle>Lease Expiration Alerts</CardTitle>
        <CardDescription>Actions required for upcoming renewals</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {alerts.map((alert) => (
            <div key={alert.tenant} className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Avatar className="h-9 w-9">
                  <AvatarFallback>{alert.tenant[0]}</AvatarFallback>
                </Avatar>
                <div className="grid gap-1">
                  <p className="text-sm font-medium leading-none">{alert.tenant}</p>
                  <p className="text-sm text-muted-foreground">
                    {alert.space} • Expires {alert.expires}
                  </p>
                </div>
              </div>
              <Badge variant={alert.status === "Urgent" ? "destructive" : "secondary"}>
                {alert.status}
              </Badge>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}