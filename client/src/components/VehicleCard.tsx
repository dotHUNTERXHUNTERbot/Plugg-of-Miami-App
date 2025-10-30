import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Users, Luggage, Fuel, Settings } from "lucide-react";

interface VehicleCardProps {
  id: string;
  name: string;
  category: string;
  image: string;
  price: number;
  passengers: number;
  transmission: string;
  fuelType: string;
  luggage: number;
}

export default function VehicleCard({
  id,
  name,
  category,
  image,
  price,
  passengers,
  transmission,
  fuelType,
  luggage,
}: VehicleCardProps) {
  const handleViewDetails = () => {
    console.log("View details for vehicle:", id);
  };

  return (
    <Card className="overflow-hidden hover-elevate transition-all duration-300" data-testid={`card-vehicle-${id}`}>
      <CardHeader className="p-0">
        <div className="aspect-video overflow-hidden">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover"
            data-testid={`img-vehicle-${id}`}
          />
        </div>
      </CardHeader>
      <CardContent className="p-6">
        <div className="flex items-start justify-between mb-4 gap-2">
          <h3 className="text-xl font-semibold" data-testid={`text-vehicle-name-${id}`}>
            {name}
          </h3>
          <Badge variant="secondary" data-testid={`badge-category-${id}`}>
            {category}
          </Badge>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="flex items-center gap-2 text-sm text-muted-foreground" data-testid={`text-passengers-${id}`}>
            <Users className="w-4 h-4" />
            {passengers} Passengers
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground" data-testid={`text-transmission-${id}`}>
            <Settings className="w-4 h-4" />
            {transmission}
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground" data-testid={`text-fuel-${id}`}>
            <Fuel className="w-4 h-4" />
            {fuelType}
          </div>
          <div className="flex items-center gap-2 text-sm text-muted-foreground" data-testid={`text-luggage-${id}`}>
            <Luggage className="w-4 h-4" />
            {luggage} Bags
          </div>
        </div>

        <div className="flex items-baseline gap-2 mb-4">
          <span className="text-3xl font-bold text-primary" data-testid={`text-price-${id}`}>
            ${price}
          </span>
          <span className="text-sm text-muted-foreground">/day</span>
        </div>
      </CardContent>
      <CardFooter className="p-6 pt-0">
        <Button variant="default" className="w-full" onClick={handleViewDetails} data-testid={`button-view-details-${id}`}>
          View Details
        </Button>
      </CardFooter>
    </Card>
  );
}
