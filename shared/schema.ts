import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, timestamp, numeric, jsonb, index, boolean, doublePrecision } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Session storage table for Replit Auth
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table for Replit Auth
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const vehicles = pgTable("vehicles", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  category: text("category").notNull(),
  image: text("image").notNull(),
  pricePerDay: numeric("price_per_day", { precision: 10, scale: 2 }).notNull(),
  deposit: numeric("deposit", { precision: 10, scale: 2 }).notNull(),
  passengers: integer("passengers").notNull(),
  transmission: text("transmission").notNull(),
  fuelType: text("fuel_type").notNull(),
  luggage: integer("luggage").notNull(),
  available: integer("available").notNull().default(1),
});

export const yachts = pgTable("yachts", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  size: text("size").notNull(),
  image: text("image"),
  price4Hours: numeric("price_4_hours", { precision: 10, scale: 2 }).notNull(),
  price5Hours: numeric("price_5_hours", { precision: 10, scale: 2 }).notNull(),
  price6Hours: numeric("price_6_hours", { precision: 10, scale: 2 }).notNull(),
  available: integer("available").notNull().default(1),
});

export const jetskis = pgTable("jetskis", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  pricePerHour: numeric("price_per_hour", { precision: 10, scale: 2 }).notNull(),
  image: text("image"),
  available: integer("available").notNull().default(10),
});

export const bookings = pgTable("bookings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  rentalType: text("rental_type").notNull(),
  rentalItemId: varchar("rental_item_id").notNull(),
  customerName: text("customer_name").notNull(),
  customerEmail: text("customer_email").notNull(),
  customerPhone: text("customer_phone").notNull(),
  pickupDate: timestamp("pickup_date").notNull(),
  returnDate: timestamp("return_date").notNull(),
  pickupLocation: text("pickup_location").notNull(),
  additionalRequests: text("additional_requests"),
  totalPrice: numeric("total_price", { precision: 10, scale: 2 }).notNull(),
  status: text("status").notNull().default("pending"),
  createdAt: timestamp("created_at").notNull().default(sql`now()`),
});

export const insertVehicleSchema = createInsertSchema(vehicles).omit({
  id: true,
});

export const insertYachtSchema = createInsertSchema(yachts).omit({
  id: true,
});

export const insertJetskiSchema = createInsertSchema(jetskis).omit({
  id: true,
});

export const insertBookingSchema = createInsertSchema(bookings).omit({
  id: true,
  createdAt: true,
  status: true,
}).extend({
  rentalType: z.string(),
  rentalItemId: z.string(),
  pickupDate: z.string(),
  returnDate: z.string(),
  additionalRequests: z.string().optional(),
});

export type InsertVehicle = z.infer<typeof insertVehicleSchema>;
export type Vehicle = typeof vehicles.$inferSelect;
export type InsertYacht = z.infer<typeof insertYachtSchema>;
export type Yacht = typeof yachts.$inferSelect;
export type InsertJetski = z.infer<typeof insertJetskiSchema>;
export type Jetski = typeof jetskis.$inferSelect;
export type InsertBooking = z.infer<typeof insertBookingSchema>;
export type Booking = typeof bookings.$inferSelect;

export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;

// User location tracking for social map feature
export const userLocations = pgTable("user_locations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().unique().references(() => users.id, { onDelete: "cascade" }),
  latitude: doublePrecision("latitude").notNull(),
  longitude: doublePrecision("longitude").notNull(),
  visibilityStatus: text("visibility_status").notNull().default("online"), // online, invisible, offline
  lastUpdated: timestamp("last_updated").notNull().defaultNow(),
});

// User privacy settings for location and chat features
export const userPrivacySettings = pgTable("user_privacy_settings", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().unique().references(() => users.id, { onDelete: "cascade" }),
  locationSharingEnabled: boolean("location_sharing_enabled").notNull().default(true),
  showExactLocation: boolean("show_exact_location").notNull().default(false), // false shows general area
  locationSharingRadius: integer("location_sharing_radius").notNull().default(5000), // meters
  allowMessagesFrom: text("allow_messages_from").notNull().default("everyone"), // everyone, connections, none
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Chat messages between users
export const chatMessages = pgTable("chat_messages", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  fromUserId: varchar("from_user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  toUserId: varchar("to_user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  message: text("message").notNull(),
  read: boolean("read").notNull().default(false),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Meetup proposals between users
export const meetupProposals = pgTable("meetup_proposals", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  fromUserId: varchar("from_user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  toUserId: varchar("to_user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  latitude: doublePrecision("latitude").notNull(),
  longitude: doublePrecision("longitude").notNull(),
  locationName: text("location_name"),
  proposedTime: timestamp("proposed_time"),
  message: text("message"),
  status: text("status").notNull().default("pending"), // pending, accepted, declined, cancelled
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Vehicle recommendations shared between users
export const vehicleRecommendations = pgTable("vehicle_recommendations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  fromUserId: varchar("from_user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  toUserId: varchar("to_user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  vehicleId: varchar("vehicle_id").notNull().references(() => vehicles.id),
  message: text("message"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
});

// Create insert schemas
export const insertUserLocationSchema = createInsertSchema(userLocations).omit({
  id: true,
  lastUpdated: true,
});

export const insertPrivacySettingsSchema = createInsertSchema(userPrivacySettings).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertChatMessageSchema = createInsertSchema(chatMessages).omit({
  id: true,
  read: true,
  createdAt: true,
});

export const insertMeetupProposalSchema = createInsertSchema(meetupProposals).omit({
  id: true,
  status: true,
  createdAt: true,
  updatedAt: true,
});

export const insertVehicleRecommendationSchema = createInsertSchema(vehicleRecommendations).omit({
  id: true,
  createdAt: true,
});

// Export types
export type UserLocation = typeof userLocations.$inferSelect;
export type InsertUserLocation = z.infer<typeof insertUserLocationSchema>;
export type UserPrivacySettings = typeof userPrivacySettings.$inferSelect;
export type InsertPrivacySettings = z.infer<typeof insertPrivacySettingsSchema>;
export type ChatMessage = typeof chatMessages.$inferSelect;
export type InsertChatMessage = z.infer<typeof insertChatMessageSchema>;
export type MeetupProposal = typeof meetupProposals.$inferSelect;
export type InsertMeetupProposal = z.infer<typeof insertMeetupProposalSchema>;
export type VehicleRecommendation = typeof vehicleRecommendations.$inferSelect;
export type InsertVehicleRecommendation = z.infer<typeof insertVehicleRecommendationSchema>;
