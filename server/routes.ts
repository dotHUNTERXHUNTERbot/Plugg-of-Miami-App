import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertBookingSchema } from "@shared/schema";
import { z } from "zod";
import { setupAuth, isAuthenticated } from "./replitAuth";

export async function registerRoutes(app: Express): Promise<Server> {
  // Setup authentication middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Get all vehicles
  app.get("/api/vehicles", async (_req, res) => {
    try {
      const vehicles = await storage.getAllVehicles();
      res.json(vehicles);
    } catch (error: any) {
      res.status(500).json({ message: "Error fetching vehicles: " + error.message });
    }
  });

  // Get vehicle by ID
  app.get("/api/vehicles/:id", async (req, res) => {
    try {
      const vehicle = await storage.getVehicleById(req.params.id);
      if (!vehicle) {
        return res.status(404).json({ message: "Vehicle not found" });
      }
      res.json(vehicle);
    } catch (error: any) {
      res.status(500).json({ message: "Error fetching vehicle: " + error.message });
    }
  });

  // Create a booking
  app.post("/api/bookings", async (req, res) => {
    try {
      const bookingData = insertBookingSchema.parse(req.body);
      const booking = await storage.createBooking(bookingData);
      res.status(201).json(booking);
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid booking data", errors: error.errors });
      }
      res.status(500).json({ message: "Error creating booking: " + error.message });
    }
  });

  // Get booking by ID
  app.get("/api/bookings/:id", async (req, res) => {
    try {
      const booking = await storage.getBookingById(req.params.id);
      if (!booking) {
        return res.status(404).json({ message: "Booking not found" });
      }
      res.json(booking);
    } catch (error: any) {
      res.status(500).json({ message: "Error fetching booking: " + error.message });
    }
  });

  // Check vehicle availability for date range
  app.post("/api/vehicles/:id/check-availability", async (req, res) => {
    try {
      const { pickupDate, returnDate } = req.body;
      const bookings = await storage.getBookingsByDateRange(
        req.params.id,
        new Date(pickupDate),
        new Date(returnDate)
      );
      
      res.json({
        available: bookings.length === 0,
        conflictingBookings: bookings.length,
      });
    } catch (error: any) {
      res.status(500).json({ message: "Error checking availability: " + error.message });
    }
  });

  // AI Chat endpoint
  app.post("/api/chat", async (req, res) => {
    try {
      const { message } = req.body;
      const vehicles = await storage.getAllVehicles();
      
      // Build context about the fleet
      const fleetContext = vehicles.map(v => 
        `${v.name} (${v.category}) - $${v.pricePerDay}/day`
      ).join('\n');
      
      const systemPrompt = `You are a helpful AI assistant for Plugg of Miami, a luxury vehicle rental service. 
      
Our fleet includes:
${fleetContext}

You can help customers:
- Find vehicles by category (Exotic, Luxury, SUV, Ultra Luxury, Electric)
- Answer pricing questions
- Explain booking process
- Recommend vehicles based on needs

Be friendly, professional, and concise. If asked about booking, explain they can click any vehicle card or use the Book button in the bottom navigation.

Contact info: +1 (561) 873-6288
Location: Miami, Florida`;

      // Temporary simple response logic (will be replaced with OpenAI)
      const lowerMessage = message.toLowerCase();
      let response = "";
      
      if (lowerMessage.includes("price") || lowerMessage.includes("cost") || lowerMessage.includes("how much")) {
        response = `Our vehicles range from $200-$1,200 per day. Here are some examples:\n\n${vehicles.slice(0, 3).map(v => `• ${v.name}: $${v.pricePerDay}/day`).join('\n')}\n\nWould you like to know about a specific vehicle?`;
      } else if (lowerMessage.includes("exotic") || lowerMessage.includes("lamborghini") || lowerMessage.includes("sports")) {
        const exotic = vehicles.filter(v => v.category === "Exotic");
        response = `We have ${exotic.length} exotic vehicles:\n\n${exotic.map(v => `• ${v.name} - $${v.pricePerDay}/day`).join('\n')}\n\nClick any vehicle to see details or book!`;
      } else if (lowerMessage.includes("luxury") || lowerMessage.includes("mercedes") || lowerMessage.includes("bmw")) {
        const luxury = vehicles.filter(v => v.category === "Luxury");
        response = `We have ${luxury.length} luxury vehicles:\n\n${luxury.map(v => `• ${v.name} - $${v.pricePerDay}/day`).join('\n')}\n\nInterested in any of these?`;
      } else if (lowerMessage.includes("suv")) {
        const suvs = vehicles.filter(v => v.category === "SUV");
        response = `We have ${suvs.length} luxury SUVs:\n\n${suvs.map(v => `• ${v.name} - $${v.pricePerDay}/day`).join('\n')}\n\nPerfect for families or groups!`;
      } else if (lowerMessage.includes("electric") || lowerMessage.includes("tesla") || lowerMessage.includes("ev")) {
        const electric = vehicles.filter(v => v.category === "Electric");
        response = `We have ${electric.length} electric vehicle:\n\n${electric.map(v => `• ${v.name} - $${v.pricePerDay}/day`).join('\n')}\n\nEco-friendly and fun to drive!`;
      } else if (lowerMessage.includes("book") || lowerMessage.includes("reserve") || lowerMessage.includes("rent")) {
        response = `To book a vehicle:\n\n1. Tap the "Book" button in the bottom navigation to see all vehicles\n2. Or click "Reserve" on any vehicle card\n3. Fill out the booking form with your details\n4. We'll contact you within 24 hours to confirm!\n\nNeed help choosing a vehicle?`;
      } else if (lowerMessage.includes("cheap") || lowerMessage.includes("affordable") || lowerMessage.includes("budget")) {
        const cheapest = vehicles.sort((a, b) => parseFloat(a.pricePerDay) - parseFloat(b.pricePerDay)).slice(0, 3);
        response = `Here are our most affordable options:\n\n${cheapest.map(v => `• ${v.name} - $${v.pricePerDay}/day`).join('\n')}\n\nAll vehicles include insurance and unlimited mileage!`;
      } else if (lowerMessage.includes("expensive") || lowerMessage.includes("premium") || lowerMessage.includes("best")) {
        const premium = vehicles.sort((a, b) => parseFloat(b.pricePerDay) - parseFloat(a.pricePerDay)).slice(0, 3);
        response = `Our premium vehicles:\n\n${premium.map(v => `• ${v.name} - $${v.pricePerDay}/day`).join('\n')}\n\nExperience ultimate luxury in Miami!`;
      } else {
        response = `I'm here to help you find the perfect luxury vehicle! I can answer questions about:\n\n• Vehicle categories and pricing\n• Booking process\n• Specific vehicle recommendations\n• Our fleet availability\n\nWhat would you like to know?`;
      }
      
      res.json({ response });
    } catch (error: any) {
      console.error("Chat error:", error);
      res.status(500).json({ message: "Error processing chat: " + error.message });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
