import VehicleCard from "./VehicleCard";
import economyImage from "@assets/generated_images/Economy_sedan_product_71673fb8.png";
import suvImage from "@assets/generated_images/Range_Rover_SUV_product_1a8e6ad1.png";
import ferrariImage from "@assets/generated_images/Ferrari_convertible_product_b39abcc5.png";
import jeepImage from "@assets/generated_images/Jeep_Wrangler_SUV_232ae3ae.png";
import porscheImage from "@assets/generated_images/Porsche_sports_car_7e3a292f.png";

const vehicles = [
  {
    id: "1",
    name: "Toyota Camry",
    image: economyImage,
    price: 150,
    deposit: 500,
  },
  {
    id: "2",
    name: "Range Rover Sport",
    image: suvImage,
    price: 350,
    deposit: 1000,
  },
  {
    id: "3",
    name: "Ferrari 488 Spider",
    image: ferrariImage,
    price: 1200,
    deposit: 2000,
  },
  {
    id: "4",
    name: "Jeep Wrangler",
    image: jeepImage,
    price: 200,
    deposit: 500,
  },
  {
    id: "5",
    name: "Porsche 911",
    image: porscheImage,
    price: 750,
    deposit: 1500,
  },
];

export default function VehicleFleet() {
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
          {vehicles.map((vehicle) => (
            <VehicleCard key={vehicle.id} {...vehicle} />
          ))}
        </div>
      </div>
    </section>
  );
}
