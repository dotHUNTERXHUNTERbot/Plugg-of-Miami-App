import { db } from "./db";
import { vehicles, yachts, jetskis, type InsertVehicle, type InsertYacht, type InsertJetski } from "@shared/schema";

const initialVehicles: InsertVehicle[] = [
  {
    name: "C8 3LT",
    category: "Exotic",
    image: "C8_Corvette_exotic_sports_car_984f3958.png",
    pricePerDay: "350.00",
    deposit: "1000.00",
    passengers: 2,
    transmission: "Automatic",
    fuelType: "Premium",
    luggage: 2,
    available: 1,
  },
  {
    name: "Mercedes C300",
    category: "Luxury",
    image: "Mercedes_C300_luxury_sedan_c38da687.png",
    pricePerDay: "200.00",
    deposit: "500.00",
    passengers: 5,
    transmission: "Automatic",
    fuelType: "Premium",
    luggage: 3,
    available: 1,
  },
  {
    name: "Tesla Model Y",
    category: "Electric",
    image: "Tesla_Model_Y_electric_SUV_4332c9b8.png",
    pricePerDay: "200.00",
    deposit: "500.00",
    passengers: 5,
    transmission: "Automatic",
    fuelType: "Electric",
    luggage: 4,
    available: 1,
  },
  {
    name: "BMW 330i M Package",
    category: "Luxury",
    image: "BMW_330i_M_Package_sedan_1cb5e2d4.png",
    pricePerDay: "250.00",
    deposit: "500.00",
    passengers: 5,
    transmission: "Automatic",
    fuelType: "Premium",
    luggage: 3,
    available: 1,
  },
  {
    name: "Slingshot",
    category: "Exotic",
    image: "Polaris_Slingshot_three-wheeler_e92ac2b7.png",
    pricePerDay: "200.00",
    deposit: "500.00",
    passengers: 2,
    transmission: "Automatic",
    fuelType: "Regular",
    luggage: 1,
    available: 1,
  },
  {
    name: "Cadillac CT4-V",
    category: "Luxury",
    image: "Cadillac_CT4-V_performance_sedan_72c934bd.png",
    pricePerDay: "200.00",
    deposit: "500.00",
    passengers: 5,
    transmission: "Automatic",
    fuelType: "Premium",
    luggage: 3,
    available: 1,
  },
  {
    name: "Porsche Macan S",
    category: "SUV",
    image: "Porsche_Macan_S_luxury_SUV_d807e66b.png",
    pricePerDay: "250.00",
    deposit: "500.00",
    passengers: 5,
    transmission: "Automatic",
    fuelType: "Premium",
    luggage: 4,
    available: 1,
  },
  {
    name: "Lexus RCF",
    category: "Luxury",
    image: "Lexus_RCF_sports_coupe_06b9d7dd.png",
    pricePerDay: "300.00",
    deposit: "750.00",
    passengers: 4,
    transmission: "Automatic",
    fuelType: "Premium",
    luggage: 2,
    available: 1,
  },
  {
    name: "Mercedes G63",
    category: "SUV",
    image: "Mercedes_G63_AMG_SUV_a7196e38.png",
    pricePerDay: "750.00",
    deposit: "1000.00",
    passengers: 5,
    transmission: "Automatic",
    fuelType: "Premium",
    luggage: 5,
    available: 1,
  },
  {
    name: "Rolls Royce Cullinan",
    category: "Ultra Luxury",
    image: "Rolls_Royce_Cullinan_ultra-luxury_SUV_3de9b80c.png",
    pricePerDay: "1200.00",
    deposit: "1000.00",
    passengers: 5,
    transmission: "Automatic",
    fuelType: "Premium",
    luggage: 5,
    available: 1,
  },
  {
    name: "Lamborghini Urus",
    category: "Exotic",
    image: "Lamborghini_Urus_exotic_SUV_7965aa36.png",
    pricePerDay: "1000.00",
    deposit: "1000.00",
    passengers: 5,
    transmission: "Automatic",
    fuelType: "Premium",
    luggage: 4,
    available: 1,
  },
  {
    name: "Maybach SUV",
    category: "Ultra Luxury",
    image: "Maybach_SUV_ultra-luxury_f0670178.png",
    pricePerDay: "900.00",
    deposit: "1000.00",
    passengers: 5,
    transmission: "Automatic",
    fuelType: "Premium",
    luggage: 5,
    available: 1,
  },
];

const initialYachts: InsertYacht[] = [
  {
    name: "45ft Searay Sundance",
    size: "45ft",
    image: "45ft_Sea_Ray_Sundancer_yacht_c8f07e9b.png",
    price4Hours: "1150.00",
    price5Hours: "1375.00",
    price6Hours: "1625.00",
    available: 1,
  },
  {
    name: "50ft Four Winn",
    size: "50ft",
    image: "50ft_Four_Winns_yacht_10b019fb.png",
    price4Hours: "1500.00",
    price5Hours: "1725.00",
    price6Hours: "1950.00",
    available: 1,
  },
  {
    name: '55ft SeaRay Sedan Bridge "PALANTUR"',
    size: "55ft",
    image: "55ft_Sea_Ray_Sedan_Bridge_yacht_8b0fe8fb.png",
    price4Hours: "1450.00",
    price5Hours: "1650.00",
    price6Hours: "1850.00",
    available: 1,
  },
  {
    name: "58ft Sea Ray Sundancer",
    size: "58ft",
    image: "58ft_Sea_Ray_Sundancer_yacht_ddb6faa7.png",
    price4Hours: "1750.00",
    price5Hours: "2400.00",
    price6Hours: "2750.00",
    available: 1,
  },
  {
    name: '67ft Hulk',
    size: "67ft",
    image: "67ft_Hulk_mega_yacht_6fd156a6.png",
    price4Hours: "2000.00",
    price5Hours: "2400.00",
    price6Hours: "2750.00",
    available: 1,
  },
];

const initialJetskis: InsertJetski[] = [
  {
    name: "Jetski Rental",
    pricePerHour: "150.00",
    image: "Yamaha_Waverunner_jetski_rental_922e9726.png",
    available: 10,
  },
];

async function seed() {
  console.log("🌱 Seeding database...");
  
  try {
    // Seed vehicles
    const existingVehicles = await db.select().from(vehicles);
    if (existingVehicles.length === 0) {
      await db.insert(vehicles).values(initialVehicles);
      console.log(`✓ Successfully seeded ${initialVehicles.length} vehicles`);
    } else {
      console.log(`✓ Database already has ${existingVehicles.length} vehicles. Skipping vehicle seed.`);
    }

    // Seed yachts
    const existingYachts = await db.select().from(yachts);
    if (existingYachts.length === 0) {
      await db.insert(yachts).values(initialYachts);
      console.log(`✓ Successfully seeded ${initialYachts.length} yachts`);
    } else {
      console.log(`✓ Database already has ${existingYachts.length} yachts. Skipping yacht seed.`);
    }

    // Seed jetskis
    const existingJetskis = await db.select().from(jetskis);
    if (existingJetskis.length === 0) {
      await db.insert(jetskis).values(initialJetskis);
      console.log(`✓ Successfully seeded ${initialJetskis.length} jetski options`);
    } else {
      console.log(`✓ Database already has ${existingJetskis.length} jetski options. Skipping jetski seed.`);
    }
    
    console.log("🎉 Seeding complete!");
  } catch (error) {
    console.error("❌ Seed failed:", error);
    throw error;
  } finally {
    process.exit(0);
  }
}

seed();
