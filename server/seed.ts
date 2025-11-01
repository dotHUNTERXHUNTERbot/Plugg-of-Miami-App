import { db } from "./db";
import { vehicles, yachts, jetskis, type InsertVehicle, type InsertYacht, type InsertJetski } from "@shared/schema";

const initialVehicles: InsertVehicle[] = [
  {
    name: "C8 3LT",
    category: "Exotic",
    image: "https://www.pluggofmiami.com/assets/c8-corvette-BGVTVBWg.jpg",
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
    image: "https://www.pluggofmiami.com/assets/c300-D1qUSRr5.jpg",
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
    image: "https://www.pluggofmiami.com/assets/tesla-model-y-DA0CXKrk.jpg",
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
    image: "https://www.pluggofmiami.com/assets/bmw-330i-BfLWkML4.jpg",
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
    image: "https://www.pluggofmiami.com/assets/slingshot-CcvG6c3N.jpg",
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
    image: "https://www.pluggofmiami.com/assets/cadillac-ct4v-DCqjPou7.jpeg",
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
    image: "https://www.pluggofmiami.com/assets/porsche-macan-CH5h1Oi7.jpg",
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
    image: "https://www.pluggofmiami.com/assets/lexus-rcf-Bbu06Unk.jpg",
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
    image: "https://www.pluggofmiami.com/assets/g63-CqjoL3Vo.jpg",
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
    image: "https://www.pluggofmiami.com/assets/rolls-cullinan-C96lxzqV.jpg",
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
    image: "https://www.pluggofmiami.com/assets/lambo-urus-NZ-vzeeR.jpg",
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
    image: "https://www.pluggofmiami.com/assets/maybach-suv-BYY7RX4o.jpg",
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
    image: "https://www.pluggofmiami.com/assets/yacht-hero-DqtfQof1.jpg",
    price4Hours: "1150.00",
    price5Hours: "1375.00",
    price6Hours: "1625.00",
    available: 1,
  },
  {
    name: "50ft Four Winn",
    size: "50ft",
    image: "https://www.pluggofmiami.com/assets/yacht-hero-DqtfQof1.jpg",
    price4Hours: "1500.00",
    price5Hours: "1725.00",
    price6Hours: "1950.00",
    available: 1,
  },
  {
    name: '55ft SeaRay Sedan Bridge "PALANTUR"',
    size: "55ft",
    image: "https://www.pluggofmiami.com/assets/yacht-hero-DqtfQof1.jpg",
    price4Hours: "1450.00",
    price5Hours: "1650.00",
    price6Hours: "1850.00",
    available: 1,
  },
  {
    name: "58ft Sea Ray Sundancer",
    size: "58ft",
    image: "https://www.pluggofmiami.com/assets/yacht-hero-DqtfQof1.jpg",
    price4Hours: "1750.00",
    price5Hours: "2400.00",
    price6Hours: "2750.00",
    available: 1,
  },
  {
    name: '67ft Hulk',
    size: "67ft",
    image: "https://www.pluggofmiami.com/assets/yacht-hero-DqtfQof1.jpg",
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
    image: null,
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
