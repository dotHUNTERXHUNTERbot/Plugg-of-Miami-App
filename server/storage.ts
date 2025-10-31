import {
  type Vehicle, type InsertVehicle,
  type Yacht, type InsertYacht,
  type Jetski, type InsertJetski,
  type Booking, type InsertBooking,
  type User, type UpsertUser,
  type UserLocation, type InsertUserLocation,
  type UserPrivacySettings, type InsertPrivacySettings,
  type ChatMessage, type InsertChatMessage,
  type MeetupProposal, type InsertMeetupProposal,
  type VehicleRecommendation, type InsertVehicleRecommendation,
  vehicles, yachts, jetskis, bookings, users, userLocations, userPrivacySettings, chatMessages, meetupProposals, vehicleRecommendations
} from "@shared/schema";
import { db } from "./db";
import { eq, and, gte, lte, ne, or, desc, sql } from "drizzle-orm";

export interface IStorage {
  // User operations (required for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Vehicle operations
  getAllVehicles(): Promise<Vehicle[]>;
  getVehicleById(id: string): Promise<Vehicle | undefined>;
  getVehiclesByCategory(category: string): Promise<Vehicle[]>;
  createVehicle(vehicle: InsertVehicle): Promise<Vehicle>;
  
  // Yacht operations
  getAllYachts(): Promise<Yacht[]>;
  getYachtById(id: string): Promise<Yacht | undefined>;
  
  // Jetski operations
  getAllJetskis(): Promise<Jetski[]>;
  getJetskiById(id: string): Promise<Jetski | undefined>;
  
  // Booking operations
  createBooking(booking: InsertBooking): Promise<Booking>;
  getBookingById(id: string): Promise<Booking | undefined>;
  updateBookingStatus(id: string, status: string): Promise<Booking | undefined>;
  getBookingsByDateRange(rentalItemId: string, startDate: Date, endDate: Date): Promise<Booking[]>;
  
  // Location operations
  upsertUserLocation(location: InsertUserLocation): Promise<UserLocation>;
  getUserLocation(userId: string): Promise<UserLocation | undefined>;
  getNearbyUsers(latitude: number, longitude: number, radiusMeters: number, excludeUserId: string): Promise<Array<UserLocation & { user: User }>>;
  updateLocationVisibility(userId: string, status: string): Promise<UserLocation | undefined>;
  
  // Privacy settings operations
  getPrivacySettings(userId: string): Promise<UserPrivacySettings | undefined>;
  upsertPrivacySettings(settings: InsertPrivacySettings): Promise<UserPrivacySettings>;
  
  // Chat operations
  sendChatMessage(message: InsertChatMessage): Promise<ChatMessage>;
  getChatMessages(userId1: string, userId2: string, limit?: number): Promise<ChatMessage[]>;
  markMessagesAsRead(toUserId: string, fromUserId: string): Promise<void>;
  getUnreadMessageCount(userId: string): Promise<number>;
  
  // Meetup operations
  createMeetupProposal(proposal: InsertMeetupProposal): Promise<MeetupProposal>;
  getMeetupProposalsForUser(userId: string): Promise<MeetupProposal[]>;
  updateMeetupStatus(id: string, status: string): Promise<MeetupProposal | undefined>;
  
  // Vehicle recommendation operations
  sendVehicleRecommendation(recommendation: InsertVehicleRecommendation): Promise<VehicleRecommendation>;
  getVehicleRecommendationsForUser(userId: string): Promise<Array<VehicleRecommendation & { vehicle: Vehicle, fromUser: User }>>;
}

export class DatabaseStorage implements IStorage {
  // User operations (required for Replit Auth)
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Vehicle operations
  async getAllVehicles(): Promise<Vehicle[]> {
    return await db.select().from(vehicles);
  }

  async getVehicleById(id: string): Promise<Vehicle | undefined> {
    const [vehicle] = await db.select().from(vehicles).where(eq(vehicles.id, id));
    return vehicle || undefined;
  }

  async getVehiclesByCategory(category: string): Promise<Vehicle[]> {
    return await db.select().from(vehicles).where(eq(vehicles.category, category));
  }

  async createVehicle(insertVehicle: InsertVehicle): Promise<Vehicle> {
    const [vehicle] = await db.insert(vehicles).values(insertVehicle).returning();
    return vehicle;
  }

  // Yacht operations
  async getAllYachts(): Promise<Yacht[]> {
    return await db.select().from(yachts);
  }

  async getYachtById(id: string): Promise<Yacht | undefined> {
    const [yacht] = await db.select().from(yachts).where(eq(yachts.id, id));
    return yacht || undefined;
  }

  // Jetski operations
  async getAllJetskis(): Promise<Jetski[]> {
    return await db.select().from(jetskis);
  }

  async getJetskiById(id: string): Promise<Jetski | undefined> {
    const [jetski] = await db.select().from(jetskis).where(eq(jetskis.id, id));
    return jetski || undefined;
  }

  async createBooking(insertBooking: InsertBooking): Promise<Booking> {
    const [booking] = await db
      .insert(bookings)
      .values({
        ...insertBooking,
        pickupDate: new Date(insertBooking.pickupDate),
        returnDate: new Date(insertBooking.returnDate),
      })
      .returning();
    return booking;
  }

  async getBookingById(id: string): Promise<Booking | undefined> {
    const [booking] = await db.select().from(bookings).where(eq(bookings.id, id));
    return booking || undefined;
  }

  async updateBookingStatus(id: string, status: string): Promise<Booking | undefined> {
    const [booking] = await db
      .update(bookings)
      .set({ status })
      .where(eq(bookings.id, id))
      .returning();
    return booking || undefined;
  }

  async getBookingsByDateRange(
    rentalItemId: string,
    startDate: Date,
    endDate: Date
  ): Promise<Booking[]> {
    return await db
      .select()
      .from(bookings)
      .where(
        and(
          eq(bookings.rentalItemId, rentalItemId),
          ne(bookings.status, "cancelled"),
          gte(bookings.returnDate, startDate),
          lte(bookings.pickupDate, endDate)
        )
      );
  }

  // Location operations
  async upsertUserLocation(location: InsertUserLocation): Promise<UserLocation> {
    const [userLocation] = await db
      .insert(userLocations)
      .values({
        ...location,
        lastUpdated: new Date(),
      })
      .onConflictDoUpdate({
        target: userLocations.userId,
        set: {
          latitude: location.latitude,
          longitude: location.longitude,
          visibilityStatus: location.visibilityStatus,
          lastUpdated: new Date(),
        },
      })
      .returning();
    return userLocation;
  }

  async getUserLocation(userId: string): Promise<UserLocation | undefined> {
    const [location] = await db
      .select()
      .from(userLocations)
      .where(eq(userLocations.userId, userId));
    return location;
  }

  async getNearbyUsers(
    latitude: number,
    longitude: number,
    radiusMeters: number,
    excludeUserId: string
  ): Promise<Array<UserLocation & { user: User }>> {
    // Using Haversine formula to calculate distance
    const radiusInDegrees = radiusMeters / 111320; // Approximate conversion
    
    const results = await db
      .select({
        location: userLocations,
        user: users,
      })
      .from(userLocations)
      .innerJoin(users, eq(userLocations.userId, users.id))
      .where(
        and(
          ne(userLocations.userId, excludeUserId),
          eq(userLocations.visibilityStatus, "online"),
          sql`${userLocations.latitude} BETWEEN ${latitude - radiusInDegrees} AND ${latitude + radiusInDegrees}`,
          sql`${userLocations.longitude} BETWEEN ${longitude - radiusInDegrees} AND ${longitude + radiusInDegrees}`
        )
      );

    return results.map(r => ({ ...r.location, user: r.user }));
  }

  async updateLocationVisibility(userId: string, status: string): Promise<UserLocation | undefined> {
    const [location] = await db
      .update(userLocations)
      .set({ visibilityStatus: status, lastUpdated: new Date() })
      .where(eq(userLocations.userId, userId))
      .returning();
    return location;
  }

  // Privacy settings operations
  async getPrivacySettings(userId: string): Promise<UserPrivacySettings | undefined> {
    const [settings] = await db
      .select()
      .from(userPrivacySettings)
      .where(eq(userPrivacySettings.userId, userId));
    return settings;
  }

  async upsertPrivacySettings(settings: InsertPrivacySettings): Promise<UserPrivacySettings> {
    const [privacySettings] = await db
      .insert(userPrivacySettings)
      .values(settings)
      .onConflictDoUpdate({
        target: userPrivacySettings.userId,
        set: {
          ...settings,
          updatedAt: new Date(),
        },
      })
      .returning();
    return privacySettings;
  }

  // Chat operations
  async sendChatMessage(message: InsertChatMessage): Promise<ChatMessage> {
    const [chatMessage] = await db
      .insert(chatMessages)
      .values(message)
      .returning();
    return chatMessage;
  }

  async getChatMessages(userId1: string, userId2: string, limit: number = 50): Promise<ChatMessage[]> {
    return await db
      .select()
      .from(chatMessages)
      .where(
        or(
          and(eq(chatMessages.fromUserId, userId1), eq(chatMessages.toUserId, userId2)),
          and(eq(chatMessages.fromUserId, userId2), eq(chatMessages.toUserId, userId1))
        )
      )
      .orderBy(desc(chatMessages.createdAt))
      .limit(limit);
  }

  async markMessagesAsRead(toUserId: string, fromUserId: string): Promise<void> {
    await db
      .update(chatMessages)
      .set({ read: true })
      .where(
        and(
          eq(chatMessages.toUserId, toUserId),
          eq(chatMessages.fromUserId, fromUserId),
          eq(chatMessages.read, false)
        )
      );
  }

  async getUnreadMessageCount(userId: string): Promise<number> {
    const result = await db
      .select({ count: sql<number>`count(*)` })
      .from(chatMessages)
      .where(
        and(
          eq(chatMessages.toUserId, userId),
          eq(chatMessages.read, false)
        )
      );
    return result[0]?.count || 0;
  }

  // Meetup operations
  async createMeetupProposal(proposal: InsertMeetupProposal): Promise<MeetupProposal> {
    const [meetup] = await db
      .insert(meetupProposals)
      .values(proposal)
      .returning();
    return meetup;
  }

  async getMeetupProposalsForUser(userId: string): Promise<MeetupProposal[]> {
    return await db
      .select()
      .from(meetupProposals)
      .where(
        or(
          eq(meetupProposals.fromUserId, userId),
          eq(meetupProposals.toUserId, userId)
        )
      )
      .orderBy(desc(meetupProposals.createdAt));
  }

  async updateMeetupStatus(id: string, status: string): Promise<MeetupProposal | undefined> {
    const [meetup] = await db
      .update(meetupProposals)
      .set({ status, updatedAt: new Date() })
      .where(eq(meetupProposals.id, id))
      .returning();
    return meetup;
  }

  // Vehicle recommendation operations
  async sendVehicleRecommendation(recommendation: InsertVehicleRecommendation): Promise<VehicleRecommendation> {
    const [rec] = await db
      .insert(vehicleRecommendations)
      .values(recommendation)
      .returning();
    return rec;
  }

  async getVehicleRecommendationsForUser(userId: string): Promise<Array<VehicleRecommendation & { vehicle: Vehicle, fromUser: User }>> {
    const results = await db
      .select({
        recommendation: vehicleRecommendations,
        vehicle: vehicles,
        fromUser: users,
      })
      .from(vehicleRecommendations)
      .innerJoin(vehicles, eq(vehicleRecommendations.vehicleId, vehicles.id))
      .innerJoin(users, eq(vehicleRecommendations.fromUserId, users.id))
      .where(eq(vehicleRecommendations.toUserId, userId))
      .orderBy(desc(vehicleRecommendations.createdAt));

    return results.map(r => ({ ...r.recommendation, vehicle: r.vehicle, fromUser: r.fromUser }));
  }
}

export const storage = new DatabaseStorage();
