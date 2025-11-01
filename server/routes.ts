import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { 
  insertBookingSchema, 
  insertUserLocationSchema, 
  insertPrivacySettingsSchema, 
  insertChatMessageSchema, 
  insertMeetupProposalSchema, 
  insertVehicleRecommendationSchema 
} from "@shared/schema";
import { z } from "zod";
import { setupAuth, isAuthenticated } from "./replitAuth";
import { setupWebSocket } from "./websocket";
import { sendBookingNotification, sendCustomerConfirmation, sendContactMessage } from "./lib/resend";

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

  // Get all yachts
  app.get("/api/yachts", async (_req, res) => {
    try {
      const yachts = await storage.getAllYachts();
      res.json(yachts);
    } catch (error: any) {
      res.status(500).json({ message: "Error fetching yachts: " + error.message });
    }
  });

  // Get yacht by ID
  app.get("/api/yachts/:id", async (req, res) => {
    try {
      const yacht = await storage.getYachtById(req.params.id);
      if (!yacht) {
        return res.status(404).json({ message: "Yacht not found" });
      }
      res.json(yacht);
    } catch (error: any) {
      res.status(500).json({ message: "Error fetching yacht: " + error.message });
    }
  });

  // Get all jetskis
  app.get("/api/jetskis", async (_req, res) => {
    try {
      const jetskis = await storage.getAllJetskis();
      res.json(jetskis);
    } catch (error: any) {
      res.status(500).json({ message: "Error fetching jetskis: " + error.message });
    }
  });

  // Get jetski by ID
  app.get("/api/jetskis/:id", async (req, res) => {
    try {
      const jetski = await storage.getJetskiById(req.params.id);
      if (!jetski) {
        return res.status(404).json({ message: "Jetski not found" });
      }
      res.json(jetski);
    } catch (error: any) {
      res.status(500).json({ message: "Error fetching jetski: " + error.message });
    }
  });

  // Create a booking
  app.post("/api/bookings", async (req, res) => {
    try {
      const bookingData = insertBookingSchema.parse(req.body);
      const booking = await storage.createBooking(bookingData);
      
      // Send email notifications asynchronously (don't block response)
      // Wrapped in try-catch to prevent server crashes from email failures
      try {
        // Send notification to business
        sendBookingNotification({
          customerName: bookingData.customerName,
          customerEmail: bookingData.customerEmail,
          customerPhone: bookingData.customerPhone,
          rentalType: bookingData.rentalType,
          rentalItemId: bookingData.rentalItemId,
          pickupDate: bookingData.pickupDate,
          returnDate: bookingData.returnDate,
          pickupLocation: bookingData.pickupLocation,
          additionalRequests: bookingData.additionalRequests,
          totalPrice: bookingData.totalPrice,
        }).catch(emailError => {
          console.error('Failed to send booking notification email:', emailError);
        });
        
        // Send confirmation to customer
        sendCustomerConfirmation({
          customerName: bookingData.customerName,
          customerEmail: bookingData.customerEmail,
          customerPhone: bookingData.customerPhone,
          rentalType: bookingData.rentalType,
          rentalItemId: bookingData.rentalItemId,
          pickupDate: bookingData.pickupDate,
          returnDate: bookingData.returnDate,
          pickupLocation: bookingData.pickupLocation,
          additionalRequests: bookingData.additionalRequests,
          totalPrice: bookingData.totalPrice,
        }).catch(emailError => {
          console.error('Failed to send customer confirmation email:', emailError);
        });
      } catch (importError) {
        console.error('Failed to import or execute email notifications:', importError);
      }
      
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

  // Contact form submission
  app.post("/api/contact", async (req, res) => {
    try {
      const contactSchema = z.object({
        name: z.string().min(1),
        email: z.string().email(),
        phone: z.string().optional(),
        message: z.string().min(1),
      });

      const contactData = contactSchema.parse(req.body);
      
      // Send email notification asynchronously (don't block response)
      sendContactMessage({
        name: contactData.name,
        email: contactData.email,
        phone: contactData.phone,
        message: contactData.message,
      }).catch(emailError => {
        console.error('Failed to send contact message email:', emailError);
      });
      
      res.status(200).json({ message: "Contact message sent successfully" });
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid contact data", errors: error.errors });
      }
      res.status(500).json({ message: "Error sending contact message: " + error.message });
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

  // Location routes
  app.post("/api/location/update", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const locationData = insertUserLocationSchema.parse({
        ...req.body,
        userId
      });
      const location = await storage.upsertUserLocation(locationData);
      res.json(location);
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid location data", errors: error.errors });
      }
      res.status(500).json({ message: "Error updating location: " + error.message });
    }
  });

  app.get("/api/location/nearby", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const userLocation = await storage.getUserLocation(userId);
      
      if (!userLocation) {
        return res.status(404).json({ message: "User location not found" });
      }

      const radiusMeters = parseInt(req.query.radius as string) || 5000;
      const nearbyUsers = await storage.getNearbyUsers(
        userLocation.latitude,
        userLocation.longitude,
        radiusMeters,
        userId
      );
      
      res.json(nearbyUsers);
    } catch (error: any) {
      res.status(500).json({ message: "Error fetching nearby users: " + error.message });
    }
  });

  app.put("/api/location/visibility", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { visibilityStatus } = req.body;
      
      if (!visibilityStatus || !["online", "invisible", "offline"].includes(visibilityStatus)) {
        return res.status(400).json({ message: "Invalid visibility status" });
      }

      const location = await storage.updateLocationVisibility(userId, visibilityStatus);
      if (!location) {
        return res.status(404).json({ message: "User location not found" });
      }
      
      res.json(location);
    } catch (error: any) {
      res.status(500).json({ message: "Error updating visibility: " + error.message });
    }
  });

  // Privacy routes
  app.get("/api/privacy", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      let settings = await storage.getPrivacySettings(userId);
      
      if (!settings) {
        settings = await storage.upsertPrivacySettings({ userId });
      }
      
      res.json(settings);
    } catch (error: any) {
      res.status(500).json({ message: "Error fetching privacy settings: " + error.message });
    }
  });

  app.put("/api/privacy", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const settingsData = insertPrivacySettingsSchema.parse({
        ...req.body,
        userId
      });
      const settings = await storage.upsertPrivacySettings(settingsData);
      res.json(settings);
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid privacy settings", errors: error.errors });
      }
      res.status(500).json({ message: "Error updating privacy settings: " + error.message });
    }
  });

  // Chat routes
  app.post("/api/chat/send", isAuthenticated, async (req: any, res) => {
    try {
      const fromUserId = req.user.claims.sub;
      const messageData = insertChatMessageSchema.parse({
        ...req.body,
        fromUserId
      });
      const message = await storage.sendChatMessage(messageData);
      res.status(201).json(message);
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid message data", errors: error.errors });
      }
      res.status(500).json({ message: "Error sending message: " + error.message });
    }
  });

  app.get("/api/chat/:userId", isAuthenticated, async (req: any, res) => {
    try {
      const currentUserId = req.user.claims.sub;
      const otherUserId = req.params.userId;
      const limit = parseInt(req.query.limit as string) || 50;
      
      const messages = await storage.getChatMessages(currentUserId, otherUserId, limit);
      res.json(messages);
    } catch (error: any) {
      res.status(500).json({ message: "Error fetching messages: " + error.message });
    }
  });

  app.put("/api/chat/read/:fromUserId", isAuthenticated, async (req: any, res) => {
    try {
      const toUserId = req.user.claims.sub;
      const fromUserId = req.params.fromUserId;
      
      await storage.markMessagesAsRead(toUserId, fromUserId);
      res.json({ success: true });
    } catch (error: any) {
      res.status(500).json({ message: "Error marking messages as read: " + error.message });
    }
  });

  app.get("/api/chat/unread-count", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const count = await storage.getUnreadMessageCount(userId);
      res.json({ count });
    } catch (error: any) {
      res.status(500).json({ message: "Error fetching unread count: " + error.message });
    }
  });

  // Meetup routes
  app.post("/api/meetup/propose", isAuthenticated, async (req: any, res) => {
    try {
      const fromUserId = req.user.claims.sub;
      const proposalData = insertMeetupProposalSchema.parse({
        ...req.body,
        fromUserId
      });
      const proposal = await storage.createMeetupProposal(proposalData);
      res.status(201).json(proposal);
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid proposal data", errors: error.errors });
      }
      res.status(500).json({ message: "Error creating meetup proposal: " + error.message });
    }
  });

  app.get("/api/meetup", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const proposals = await storage.getMeetupProposalsForUser(userId);
      res.json(proposals);
    } catch (error: any) {
      res.status(500).json({ message: "Error fetching meetup proposals: " + error.message });
    }
  });

  app.put("/api/meetup/:id/status", isAuthenticated, async (req: any, res) => {
    try {
      const { status } = req.body;
      
      if (!status || !["accepted", "declined", "cancelled"].includes(status)) {
        return res.status(400).json({ message: "Invalid meetup status" });
      }

      const proposal = await storage.updateMeetupStatus(req.params.id, status);
      if (!proposal) {
        return res.status(404).json({ message: "Meetup proposal not found" });
      }
      
      res.json(proposal);
    } catch (error: any) {
      res.status(500).json({ message: "Error updating meetup status: " + error.message });
    }
  });

  // Vehicle recommendation routes
  app.post("/api/recommendations/send", isAuthenticated, async (req: any, res) => {
    try {
      const fromUserId = req.user.claims.sub;
      const recommendationData = insertVehicleRecommendationSchema.parse({
        ...req.body,
        fromUserId
      });
      const recommendation = await storage.sendVehicleRecommendation(recommendationData);
      res.status(201).json(recommendation);
    } catch (error: any) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid recommendation data", errors: error.errors });
      }
      res.status(500).json({ message: "Error sending recommendation: " + error.message });
    }
  });

  app.get("/api/recommendations", isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const recommendations = await storage.getVehicleRecommendationsForUser(userId);
      res.json(recommendations);
    } catch (error: any) {
      res.status(500).json({ message: "Error fetching recommendations: " + error.message });
    }
  });

  const httpServer = createServer(app);
  setupWebSocket(httpServer);

  return httpServer;
}
