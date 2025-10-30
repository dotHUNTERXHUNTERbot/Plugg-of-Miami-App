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
  updateBookingPaymentStatus(id: string, status: string, paymentIntentId?: string): Promise<Booking | undefined>;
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
        name: "Toyota Camry",
        category: "Economy",
        image: "/images/economy-sedan.png",
        pricePerDay: "49.00",
        passengers: 5,
        transmission: "Automatic",
        fuelType: "Regular",
        luggage: 3,
        available: 1,
      },
      {
        name: "Range Rover Sport",
        category: "SUV",
        image: "/images/range-rover.png",
        pricePerDay: "299.00",
        passengers: 7,
        transmission: "Automatic",
        fuelType: "Premium",
        luggage: 5,
        available: 1,
      },
      {
        name: "Ferrari 488 Spider",
        category: "Exotic",
        image: "/images/ferrari.png",
        pricePerDay: "899.00",
        passengers: 2,
        transmission: "Automatic",
        fuelType: "Premium",
        luggage: 2,
        available: 1,
      },
      {
        name: "Jeep Wrangler",
        category: "SUV",
        image: "/images/jeep.png",
        pricePerDay: "129.00",
        passengers: 5,
        transmission: "Automatic",
        fuelType: "Regular",
        luggage: 4,
        available: 1,
      },
      {
        name: "Porsche 911",
        category: "Luxury",
        image: "/images/porsche.png",
        pricePerDay: "599.00",
        passengers: 4,
        transmission: "Automatic",
        fuelType: "Premium",
        luggage: 2,
        available: 1,
      },
    ];

    initialVehicles.forEach(vehicle => {
      const id = randomUUID();
      this.vehicles.set(id, { ...vehicle, id });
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
      createdAt: new Date(),
      paymentStatus: "pending",
      stripePaymentIntentId: null,
    };
    this.bookings.set(id, booking);
    return booking;
  }

  async getBookingById(id: string): Promise<Booking | undefined> {
    return this.bookings.get(id);
  }

  async updateBookingPaymentStatus(
    id: string,
    status: string,
    paymentIntentId?: string
  ): Promise<Booking | undefined> {
    const booking = this.bookings.get(id);
    if (!booking) return undefined;

    const updatedBooking: Booking = {
      ...booking,
      paymentStatus: status,
      stripePaymentIntentId: paymentIntentId || booking.stripePaymentIntentId,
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
        booking.paymentStatus !== "cancelled" &&
        ((booking.pickupDate >= startDate && booking.pickupDate <= endDate) ||
          (booking.returnDate >= startDate && booking.returnDate <= endDate) ||
          (booking.pickupDate <= startDate && booking.returnDate >= endDate))
    );
  }
}

export const storage = new MemStorage();
