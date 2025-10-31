import { db } from "./db";
import { vehicles, type InsertVehicle } from "@shared/schema";

const initialVehicles: InsertVehicle[] = [
  {
    name: "C8 3LT",
    category: "Exotic",
    image: "https://www.pluggofmiami.com/assets/c8-corvette-BGVTVBWg.jpg",
    pricePerDay: "350.00",
    passengers: 2,
    transmission: "Automatic",
    fuelType: "Premium",
    luggage: 2,
    available: 1,
  },
  {
    name: "Mercedes C300",
    category: "Luxury",
    image: "https://www.pluggofmiami.com/assets/c300-D1qUSRr5.jpg",
    pricePerDay: "200.00",
    passengers: 5,
    transmission: "Automatic",
    fuelType: "Premium",
    luggage: 3,
    available: 1,
  },
  {
    name: "Tesla Model Y",
    category: "Electric",
    image: "https://www.pluggofmiami.com/assets/tesla-model-y-DA0CXKrk.jpg",
    pricePerDay: "200.00",
    passengers: 5,
    transmission: "Automatic",
    fuelType: "Electric",
    luggage: 4,
    available: 1,
  },
  {
    name: "BMW 330i M Package",
    category: "Luxury",
    image: "https://www.pluggofmiami.com/assets/bmw-330i-BfLWkML4.jpg",
    pricePerDay: "250.00",
    passengers: 5,
    transmission: "Automatic",
    fuelType: "Premium",
    luggage: 3,
    available: 1,
  },
  {
    name: "Slingshot",
    category: "Exotic",
    image: "https://www.pluggofmiami.com/assets/slingshot-CcvG6c3N.jpg",
    pricePerDay: "200.00",
    passengers: 2,
    transmission: "Automatic",
    fuelType: "Regular",
    luggage: 1,
    available: 1,
  },
  {
    name: "Cadillac CT4-V",
    category: "Luxury",
    image: "https://www.pluggofmiami.com/assets/cadillac-ct4v-DCqjPou7.jpeg",
    pricePerDay: "200.00",
    passengers: 5,
    transmission: "Automatic",
    fuelType: "Premium",
    luggage: 3,
    available: 1,
  },
  {
    name: "Porsche Macan S",
    category: "SUV",
    image: "https://www.pluggofmiami.com/assets/porsche-macan-CH5h1Oi7.jpg",
    pricePerDay: "250.00",
    passengers: 5,
    transmission: "Automatic",
    fuelType: "Premium",
    luggage: 4,
    available: 1,
  },
  {
    name: "Lexus RCF",
    category: "Luxury",
    image: "https://www.pluggofmiami.com/assets/lexus-rcf-Bbu06Unk.jpg",
    pricePerDay: "300.00",
    passengers: 4,
    transmission: "Automatic",
    fuelType: "Premium",
    luggage: 2,
    available: 1,
  },
  {
    name: "Mercedes G63",
    category: "SUV",
    image: "https://www.pluggofmiami.com/assets/g63-CqjoL3Vo.jpg",
    pricePerDay: "750.00",
    passengers: 5,
    transmission: "Automatic",
    fuelType: "Premium",
    luggage: 5,
    available: 1,
  },
  {
    name: "Rolls Royce Cullinan",
    category: "Ultra Luxury",
    image: "https://www.pluggofmiami.com/assets/rolls-cullinan-C96lxzqV.jpg",
    pricePerDay: "1200.00",
    passengers: 5,
    transmission: "Automatic",
    fuelType: "Premium",
    luggage: 5,
    available: 1,
  },
  {
    name: "Lamborghini Urus",
    category: "Exotic",
    image: "https://www.pluggofmiami.com/assets/lambo-urus-DETDI6ve.jpg",
    pricePerDay: "1000.00",
    passengers: 5,
    transmission: "Automatic",
    fuelType: "Premium",
    luggage: 4,
    available: 1,
  },
  {
    name: "Maybach SUV",
    category: "Ultra Luxury",
    image: "https://www.pluggofmiami.com/assets/maybach-suv-BYY7RX4o.jpg",
    pricePerDay: "900.00",
    passengers: 5,
    transmission: "Automatic",
    fuelType: "Premium",
    luggage: 5,
    available: 1,
  },
];

async function seed() {
  console.log("🌱 Seeding database...");
  
  try {
    // Check if vehicles already exist
    const existingVehicles = await db.select().from(vehicles);
    
    if (existingVehicles.length > 0) {
      console.log(`✓ Database already has ${existingVehicles.length} vehicles. Skipping seed.`);
      return;
    }

    // Insert all vehicles
    await db.insert(vehicles).values(initialVehicles);
    
    console.log(`✓ Successfully seeded ${initialVehicles.length} vehicles`);
  } catch (error) {
    console.error("❌ Seed failed:", error);
    throw error;
  } finally {
    process.exit(0);
  }
}

seed();
