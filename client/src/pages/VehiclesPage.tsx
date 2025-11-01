import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Car, Users, Fuel, Luggage } from "lucide-react";
import { Link } from "wouter";
import type { Vehicle } from "@shared/schema";

export default function VehiclesPage() {
  const { data: vehicles, isLoading } = useQuery<Vehicle[]>({
    queryKey: ["/api/vehicles"],
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="text-muted-foreground">Loading vehicles...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-24 pt-20">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-primary mb-2" data-testid="heading-vehicles">
            Vehicle Rentals
          </h1>
          <p className="text-muted-foreground" data-testid="text-vehicles-description">
            Choose from our premium fleet of vehicles
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {vehicles?.map((vehicle) => (
            <Card key={vehicle.id} className="hover-elevate" data-testid={`card-vehicle-${vehicle.id}`}>
              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <CardTitle className="text-xl" data-testid={`text-vehicle-name-${vehicle.id}`}>
                    {vehicle.name}
                  </CardTitle>
                  <Badge variant="secondary" data-testid={`badge-category-${vehicle.id}`}>
                    {vehicle.category}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="aspect-video bg-muted rounded-md overflow-hidden">
                  <img 
                    src={vehicle.image} 
                    alt={vehicle.name}
                    className="w-full h-full object-cover"
                    data-testid={`img-vehicle-${vehicle.id}`}
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-muted-foreground" />
                    <span data-testid={`text-passengers-${vehicle.id}`}>{vehicle.passengers} Seats</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Fuel className="w-4 h-4 text-muted-foreground" />
                    <span data-testid={`text-fuel-${vehicle.id}`}>{vehicle.fuelType}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Luggage className="w-4 h-4 text-muted-foreground" />
                    <span data-testid={`text-luggage-${vehicle.id}`}>{vehicle.luggage} Bags</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Car className="w-4 h-4 text-muted-foreground" />
                    <span data-testid={`text-transmission-${vehicle.id}`}>{vehicle.transmission}</span>
                  </div>
                </div>

                <div className="pt-4 border-t space-y-2">
                  <div className="flex items-baseline justify-between">
                    <span className="text-muted-foreground">Daily Rate:</span>
                    <span className="text-2xl font-bold text-primary" data-testid={`text-price-${vehicle.id}`}>
                      ${vehicle.pricePerDay}/day
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-muted-foreground">Deposit:</span>
                    <span className="text-lg font-semibold" data-testid={`text-deposit-${vehicle.id}`}>
                      ${vehicle.deposit}
                    </span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Link href={`/booking?vehicle=${vehicle.id}`} className="w-full">
                  <Button className="w-full rounded-full" data-testid={`button-book-${vehicle.id}`}>
                    Book Now
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
