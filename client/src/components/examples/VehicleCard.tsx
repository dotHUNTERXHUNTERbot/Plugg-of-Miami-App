import VehicleCard from '../VehicleCard';
import ferrariImage from '@assets/generated_images/Ferrari_convertible_product_b39abcc5.png';

export default function VehicleCardExample() {
  return (
    <VehicleCard
      id="1"
      name="Ferrari 488 Spider"
      image={ferrariImage}
      price={1200}
      deposit={2000}
    />
  );
}
