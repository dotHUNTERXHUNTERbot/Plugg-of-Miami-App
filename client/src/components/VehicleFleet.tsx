import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import VehicleCard from "./VehicleCard";
import CategoryFilter from "./CategoryFilter";
import { Button } from "@/components/ui/button";
import { ArrowUpDown } from "lucide-react";

interface Vehicle {
  id: string;
  name: string;
  image: string;
  pricePerDay: string;
  category: string;
}

type SortOption = "popular" | "price-low" | "price-high";

export default function VehicleFleet() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<SortOption>("popular");
  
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
  
  let filteredVehicles = selectedCategory
    ? vehicles?.filter((v) => v.category === selectedCategory)
    : vehicles;

  // Apply sorting
  if (filteredVehicles) {
    filteredVehicles = [...filteredVehicles].sort((a, b) => {
      const priceA = parseFloat(a.pricePerDay);
      const priceB = parseFloat(b.pricePerDay);
      
      switch (sortBy) {
        case "price-low":
          return priceA - priceB;
        case "price-high":
          return priceB - priceA;
        case "popular":
        default:
          // Popular = higher price vehicles first (premium positioning)
          return priceB - priceA;
      }
    });
  }

  const vehicleCounts = categories.reduce((acc, category) => {
    acc[category] = vehicles?.filter((v) => v.category === category).length || 0;
    return acc;
  }, {} as Record<string, number>);

  const sortOptions: { value: SortOption; label: string }[] = [
    { value: "popular", label: "Popular" },
    { value: "price-low", label: "Price: Low to High" },
    { value: "price-high", label: "Price: High to Low" },
  ];

  return (
    <section id="fleet" className="py-12 bg-background" data-testid="section-fleet">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-4" data-testid="text-fleet-title">
            Premium Fleet
          </h2>
          <p className="text-base text-muted-foreground max-w-3xl mx-auto px-4" data-testid="text-fleet-subtitle">
            Drive the world's most prestigious vehicles through Miami's iconic streets
          </p>
        </div>

        <CategoryFilter
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          vehicleCounts={vehicleCounts}
          totalCount={vehicles?.length || 0}
        />

        {/* Sort Options */}
        <div className="flex items-center gap-2 mb-4">
          <ArrowUpDown className="w-4 h-4 text-muted-foreground" />
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {sortOptions.map((option) => (
              <Button
                key={option.value}
                variant={sortBy === option.value ? "default" : "ghost"}
                size="sm"
                className="whitespace-nowrap rounded-full border-0 shadow-none"
                onClick={() => setSortBy(option.value)}
                data-testid={`sort-${option.value}`}
              >
                {option.label}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6">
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
