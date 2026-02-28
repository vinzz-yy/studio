import { DashboardStats } from "@/components/dashboard/stats"
import { OccupancyChart } from "@/components/dashboard/occupancy-chart"
import { LeaseAlerts } from "@/components/dashboard/lease-alerts"
import { SmartListingGenerator } from "@/components/smart-listing-generator"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import Link from "next/link"

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Portfolio Overview</h1>
          <p className="text-muted-foreground">Manage your properties and tenants from a single view.</p>
        </div>
        <div className="flex gap-2">
          <Button asChild variant="outline">
            <Link href="/tenants">View Tenants</Link>
          </Button>
          <Button asChild>
            <Link href="/spaces">
              <Plus className="mr-2 h-4 w-4" /> Add Space
            </Link>
          </Button>
        </div>
      </div>

      <DashboardStats />

      <div className="grid gap-8 lg:grid-cols-2">
        <OccupancyChart />
        <LeaseAlerts />
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <SmartListingGenerator />
        </div>
        <Card>
          <CardHeader>
            <CardTitle>Recent Documents</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { name: "Lease_Aggr_QSI_2024.pdf", date: "2 days ago" },
                { name: "Maintenance_Report_Floor4.docx", date: "1 week ago" },
                { name: "Unit_12_Renovation_Specs.pdf", date: "2 weeks ago" }
              ].map(doc => (
                <div key={doc.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded bg-muted flex items-center justify-center text-[10px] font-bold">PDF</div>
                    <span>{doc.name}</span>
                  </div>
                  <span className="text-muted-foreground">{doc.date}</span>
                </div>
              ))}
              <Button variant="link" className="px-0">View All Documents</Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}