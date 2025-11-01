// AI-generated vehicle images
import c8Corvette from '@assets/generated_images/C8_Corvette_exotic_sports_car_984f3958.png';
import mercedesC300 from '@assets/generated_images/Mercedes_C300_luxury_sedan_c38da687.png';
import teslaModelY from '@assets/generated_images/Tesla_Model_Y_electric_SUV_4332c9b8.png';
import bmw330i from '@assets/generated_images/BMW_330i_M_Package_sedan_1cb5e2d4.png';
import slingshot from '@assets/generated_images/Polaris_Slingshot_three-wheeler_e92ac2b7.png';
import cadillacCT4V from '@assets/generated_images/Cadillac_CT4-V_performance_sedan_72c934bd.png';
import porscheMacan from '@assets/generated_images/Porsche_Macan_S_luxury_SUV_d807e66b.png';
import lexusRCF from '@assets/generated_images/Lexus_RCF_sports_coupe_06b9d7dd.png';
import mercedesG63 from '@assets/generated_images/Mercedes_G63_AMG_SUV_a7196e38.png';
import rollsRoyce from '@assets/generated_images/Rolls_Royce_Cullinan_ultra-luxury_SUV_3de9b80c.png';
import lamborghiniUrus from '@assets/generated_images/Lamborghini_Urus_exotic_SUV_7965aa36.png';
import maybachSUV from '@assets/generated_images/Maybach_SUV_ultra-luxury_f0670178.png';

// AI-generated yacht images
import yacht45ft from '@assets/generated_images/45ft_Sea_Ray_Sundancer_yacht_c8f07e9b.png';
import yacht50ft from '@assets/generated_images/50ft_Four_Winns_yacht_10b019fb.png';
import yacht55ft from '@assets/generated_images/55ft_Sea_Ray_Sedan_Bridge_yacht_8b0fe8fb.png';
import yacht58ft from '@assets/generated_images/58ft_Sea_Ray_Sundancer_yacht_ddb6faa7.png';
import yacht67ft from '@assets/generated_images/67ft_Hulk_mega_yacht_6fd156a6.png';

// AI-generated jetski image
import jetski from '@assets/generated_images/Yamaha_Waverunner_jetski_rental_922e9726.png';

const imageMap: Record<string, string> = {
  // Vehicles
  'C8_Corvette_exotic_sports_car_984f3958.png': c8Corvette,
  'Mercedes_C300_luxury_sedan_c38da687.png': mercedesC300,
  'Tesla_Model_Y_electric_SUV_4332c9b8.png': teslaModelY,
  'BMW_330i_M_Package_sedan_1cb5e2d4.png': bmw330i,
  'Polaris_Slingshot_three-wheeler_e92ac2b7.png': slingshot,
  'Cadillac_CT4-V_performance_sedan_72c934bd.png': cadillacCT4V,
  'Porsche_Macan_S_luxury_SUV_d807e66b.png': porscheMacan,
  'Lexus_RCF_sports_coupe_06b9d7dd.png': lexusRCF,
  'Mercedes_G63_AMG_SUV_a7196e38.png': mercedesG63,
  'Rolls_Royce_Cullinan_ultra-luxury_SUV_3de9b80c.png': rollsRoyce,
  'Lamborghini_Urus_exotic_SUV_7965aa36.png': lamborghiniUrus,
  'Maybach_SUV_ultra-luxury_f0670178.png': maybachSUV,
  
  // Yachts
  '45ft_Sea_Ray_Sundancer_yacht_c8f07e9b.png': yacht45ft,
  '50ft_Four_Winns_yacht_10b019fb.png': yacht50ft,
  '55ft_Sea_Ray_Sedan_Bridge_yacht_8b0fe8fb.png': yacht55ft,
  '58ft_Sea_Ray_Sundancer_yacht_ddb6faa7.png': yacht58ft,
  '67ft_Hulk_mega_yacht_6fd156a6.png': yacht67ft,
  
  // Jetski
  'Yamaha_Waverunner_jetski_rental_922e9726.png': jetski,
};

export function resolveImage(imagePath: string | null): string | null {
  if (!imagePath) return null;
  
  // If it's already a full URL, return as-is
  if (imagePath.startsWith('http')) {
    return imagePath;
  }
  
  // Look up in our image map, return null if not found to trigger fallback UI
  return imageMap[imagePath] || null;
}
