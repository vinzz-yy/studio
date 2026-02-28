import { MOCK_SPACES } from "@/app/lib/mock-data"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Search, Plus, MapPin, Maximize, DollarSign } from "lucide-react"

export default function SpacesPage() {
  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Space Listings</h1>
          <p className="text-muted-foreground">Manage unit availability and details.</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" /> Add New Space
        </Button>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Search by name, location, or type..." className="pl-10" />
        </div>
        <Button variant="outline">Filter</Button>
      </div>

      <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {MOCK_SPACES.map((space) => (
          <Card key={space.id} className="overflow-hidden">
            <div className="h-48 bg-muted relative">
              <img 
                src={`https://picsum.photos/seed/${space.id}/800/400`} 
                alt={space.name}
                className="h-full w-full object-cover"
              />
              <Badge 
                className="absolute top-4 right-4" 
                variant={space.status === 'Available' ? 'default' : space.status === 'Occupied' ? 'secondary' : 'outline'}
              >
                {space.status}
              </Badge>
            </div>
            <CardHeader>
              <CardTitle>{space.name}</CardTitle>
              <CardDescription className="flex items-center gap-1">
                <MapPin className="h-3 w-3" /> {space.location}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between text-sm">
                <div className="flex items-center gap-1">
                  <Maximize className="h-4 w-4 text-muted-foreground" />
                  <span>{space.sqft} sq ft</span>
                </div>
                <div className="flex items-center gap-1">
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                  <span>${space.rent}/mo</span>
                </div>
              </div>
              <div className="flex flex-wrap gap-1">
                {space.amenities.map(amenity => (
                  <Badge key={amenity} variant="outline" className="text-[10px]">
                    {amenity}
                  </Badge>
                ))}
              </div>
            </CardContent>
            <CardFooter className="bg-muted/50 gap-2">
              <Button variant="outline" size="sm" className="flex-1">Edit</Button>
              <Button size="sm" className="flex-1">Details</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  )
}