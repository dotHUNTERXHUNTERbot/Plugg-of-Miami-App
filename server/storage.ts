import { type Vehicle, type InsertVehicle, type Booking, type InsertBooking } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Vehicle operations
  getAllVehicles(): Promise<Vehicle[]>;
  getVehicleById(id: string): Promise<Vehicle | undefined>;
  getVehiclesByCategory(category: string): Promise<Vehicle[]>;
  createVehicle(vehicle: InsertVehicle): Promise<Vehicle>;
  
  // Booking operations
  createBooking(booking: InsertBooking): Promise<Booking>;
  getBookingById(id: string): Promise<Booking | undefined>;
  updateBookingStatus(id: string, status: string): Promise<Booking | undefined>;
  getBookingsByDateRange(vehicleId: string, startDate: Date, endDate: Date): Promise<Booking[]>;
}

export class MemStorage implements IStorage {
  private vehicles: Map<string, Vehicle>;
  private bookings: Map<string, Booking>;

  constructor() {
    this.vehicles = new Map();
    this.bookings = new Map();
    this.initializeVehicles();
  }

  private initializeVehicles() {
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

    initialVehicles.forEach(vehicle => {
      const id = randomUUID();
      this.vehicles.set(id, {
        ...vehicle,
        id,
        available: vehicle.available ?? 1,
      });
    });
  }

  async getAllVehicles(): Promise<Vehicle[]> {
    return Array.from(this.vehicles.values());
  }

  async getVehicleById(id: string): Promise<Vehicle | undefined> {
    return this.vehicles.get(id);
  }

  async getVehiclesByCategory(category: string): Promise<Vehicle[]> {
    return Array.from(this.vehicles.values()).filter(
      (vehicle) => vehicle.category === category
    );
  }

  async createVehicle(insertVehicle: InsertVehicle): Promise<Vehicle> {
    const id = randomUUID();
    const vehicle: Vehicle = {
      ...insertVehicle,
      id,
      available: insertVehicle.available ?? 1,
    };
    this.vehicles.set(id, vehicle);
    return vehicle;
  }

  async createBooking(insertBooking: InsertBooking): Promise<Booking> {
    const id = randomUUID();
    const booking: Booking = {
      ...insertBooking,
      id,
      pickupDate: new Date(insertBooking.pickupDate),
      returnDate: new Date(insertBooking.returnDate),
      additionalRequests: insertBooking.additionalRequests || null,
      createdAt: new Date(),
      status: "pending",
    };
    this.bookings.set(id, booking);
    return booking;
  }

  async getBookingById(id: string): Promise<Booking | undefined> {
    return this.bookings.get(id);
  }

  async updateBookingStatus(
    id: string,
    status: string
  ): Promise<Booking | undefined> {
    const booking = this.bookings.get(id);
    if (!booking) return undefined;

    const updatedBooking: Booking = {
      ...booking,
      status,
    };
    this.bookings.set(id, updatedBooking);
    return updatedBooking;
  }

  async getBookingsByDateRange(
    vehicleId: string,
    startDate: Date,
    endDate: Date
  ): Promise<Booking[]> {
    return Array.from(this.bookings.values()).filter(
      (booking) =>
        booking.vehicleId === vehicleId &&
        booking.status !== "cancelled" &&
        ((booking.pickupDate >= startDate && booking.pickupDate <= endDate) ||
          (booking.returnDate >= startDate && booking.returnDate <= endDate) ||
          (booking.pickupDate <= startDate && booking.returnDate >= endDate))
    );
  }
}

export const storage = new MemStorage();
