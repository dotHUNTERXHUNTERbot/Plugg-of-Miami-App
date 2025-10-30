import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import VehicleCard from "./VehicleCard";
import CategoryFilter from "./CategoryFilter";

interface Vehicle {
  id: string;
  name: string;
  image: string;
  pricePerDay: string;
  category: string;
}

export default function VehicleFleet() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  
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

  const categories = Array.from(new Set(vehicles?.map((v) => v.category) || []));
  const filteredVehicles = selectedCategory
    ? vehicles?.filter((v) => v.category === selectedCategory)
    : vehicles;

  return (
    <section id="fleet" className="py-12 md:py-20 bg-background" data-testid="section-fleet">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-8 md:mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 md:mb-6" data-testid="text-fleet-title">
            Premium Fleet
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto px-4" data-testid="text-fleet-subtitle">
            Drive the world's most prestigious vehicles through Miami's iconic streets
          </p>
        </div>

        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {filteredVehicles?.map((vehicle) => (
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
