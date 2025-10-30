import { useState } from "react";
import VehicleCard from "./VehicleCard";
import { Button } from "@/components/ui/button";
import economyImage from "@assets/generated_images/Economy_sedan_product_71673fb8.png";
import suvImage from "@assets/generated_images/Range_Rover_SUV_product_1a8e6ad1.png";
import ferrariImage from "@assets/generated_images/Ferrari_convertible_product_b39abcc5.png";
import jeepImage from "@assets/generated_images/Jeep_Wrangler_SUV_232ae3ae.png";
import porscheImage from "@assets/generated_images/Porsche_sports_car_7e3a292f.png";

const vehicles = [
  {
    id: "1",
    name: "Toyota Camry",
    category: "Economy",
    image: economyImage,
    price: 49,
    passengers: 5,
    transmission: "Automatic",
    fuelType: "Regular",
    luggage: 3,
  },
  {
    id: "2",
    name: "Range Rover Sport",
    category: "SUV",
    image: suvImage,
    price: 299,
    passengers: 7,
    transmission: "Automatic",
    fuelType: "Premium",
    luggage: 5,
  },
  {
    id: "3",
    name: "Ferrari 488 Spider",
    category: "Exotic",
    image: ferrariImage,
    price: 899,
    passengers: 2,
    transmission: "Automatic",
    fuelType: "Premium",
    luggage: 2,
  },
  {
    id: "4",
    name: "Jeep Wrangler",
    category: "SUV",
    image: jeepImage,
    price: 129,
    passengers: 5,
    transmission: "Automatic",
    fuelType: "Regular",
    luggage: 4,
  },
  {
    id: "5",
    name: "Porsche 911",
    category: "Luxury",
    image: porscheImage,
    price: 599,
    passengers: 4,
    transmission: "Automatic",
    fuelType: "Premium",
    luggage: 2,
  },
];

export default function VehicleFleet() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", "Economy", "SUV", "Luxury", "Exotic"];

  const filteredVehicles =
    selectedCategory === "All"
      ? vehicles
      : vehicles.filter((v) => v.category === selectedCategory);

  return (
    <section className="py-20 bg-background" data-testid="section-fleet">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" data-testid="text-fleet-title">
            Our Premium Fleet
          </h2>
          <p className="text-xl text-muted-foreground" data-testid="text-fleet-subtitle">
            Choose from our selection of top-tier vehicles
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 mb-12" data-testid="filter-categories">
          {categories.map((cat) => (
            <Button
              key={cat}
              variant={selectedCategory === cat ? "default" : "outline"}
              onClick={() => setSelectedCategory(cat)}
              data-testid={`button-category-${cat.toLowerCase()}`}
            >
              {cat}
            </Button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredVehicles.map((vehicle) => (
            <VehicleCard key={vehicle.id} {...vehicle} />
          ))}
        </div>
      </div>
    </section>
  );
}
