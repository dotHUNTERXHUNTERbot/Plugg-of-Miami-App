import VehicleCard from '../VehicleCard';
import ferrariImage from '@assets/generated_images/Ferrari_convertible_product_b39abcc5.png';

export default function VehicleCardExample() {
  return (
    <VehicleCard
      id="1"
      name="Ferrari 488 Spider"
      category="Exotic"
      image={ferrariImage}
      price={899}
      passengers={2}
      transmission="Automatic"
      fuelType="Premium"
      luggage={2}
    />
  );
}
