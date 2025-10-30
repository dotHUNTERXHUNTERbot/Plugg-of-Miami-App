import { useLocation } from "wouter";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface VehicleCardProps {
  id: string;
  name: string;
  image: string;
  price: number;
  deposit: number;
}

export default function VehicleCard({
  id,
  name,
  image,
  price,
  deposit,
}: VehicleCardProps) {
  const [, setLocation] = useLocation();
  
  const handleReserve = () => {
    setLocation(`/booking?vehicle=${id}`);
  };

  return (
    <Card className="overflow-hidden hover-elevate active-elevate-2 transition-all duration-300 group" data-testid={`card-vehicle-${id}`}>
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          data-testid={`img-vehicle-${id}`}
        />
        <div className="absolute top-4 right-4 bg-black/60 backdrop-blur-sm px-4 py-2 rounded-md">
          <div className="text-2xl font-bold text-primary" data-testid={`text-price-${id}`}>
            ${price}<span className="text-base text-white/80">/day</span>
          </div>
        </div>
      </div>
      
      <div className="p-4 sm:p-6">
        <h3 className="text-xl sm:text-2xl font-bold mb-2" data-testid={`text-vehicle-name-${id}`}>
          {name}
        </h3>
        <p className="text-sm text-accent font-medium mb-4 sm:mb-6" data-testid={`text-deposit-${id}`}>
          ${deposit} deposit
        </p>
        <Button 
          variant="default"
          size="lg"
          className="w-full" 
          onClick={handleReserve} 
          data-testid={`button-reserve-${id}`}
        >
          Reserve Now
        </Button>
      </div>
    </Card>
  );
}
