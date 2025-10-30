import { useQuery } from "@tanstack/react-query";
import VehicleCard from "./VehicleCard";

interface Vehicle {
  id: string;
  name: string;
  image: string;
  pricePerDay: string;
}

export default function VehicleFleet() {
  const { data: vehicles, isLoading } = useQuery<Vehicle[]>({
    queryKey: ["/api/vehicles"],
  });

  if (isLoading) {
    return (
      <section id="fleet" className="py-20 bg-background" data-testid="section-fleet">
        <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-spin w-12 h-12 border-4 border-primary border-t-transparent rounded-full mx-auto" />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="fleet" className="py-20 bg-background" data-testid="section-fleet">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-6" data-testid="text-fleet-title">
            Premium Fleet
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-fleet-subtitle">
            Drive the world's most prestigious vehicles through Miami's iconic streets
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {vehicles?.map((vehicle) => (
            <VehicleCard
              key={vehicle.id}
              id={vehicle.id}
              name={vehicle.name}
              image={vehicle.image}
              price={parseFloat(vehicle.pricePerDay)}
              deposit={parseFloat(vehicle.pricePerDay) * 2}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
