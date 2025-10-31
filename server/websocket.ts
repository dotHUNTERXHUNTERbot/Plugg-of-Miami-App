import { WebSocketServer, WebSocket } from "ws";
import type { Server, IncomingMessage } from "http";
import { storage } from "./storage";
import { getSession } from "./replitAuth";
import type { SessionData } from "express-session";

interface AuthenticatedWebSocket extends WebSocket {
  userId?: string;
  isAlive?: boolean;
}

interface WebSocketMessage {
  type: string;
  data?: any;
}

const connections = new Map<string, AuthenticatedWebSocket>();

async function authenticateWebSocket(req: IncomingMessage): Promise<string | null> {
  return new Promise((resolve) => {
    const sessionMiddleware = getSession();
    
    const mockReq = req as any;
    const mockRes = {
      getHeader: () => {},
      setHeader: () => {},
      end: () => {}
    } as any;

    sessionMiddleware(mockReq, mockRes, () => {
      const session = mockReq.session as SessionData & { passport?: { user?: any } };
      const user = session?.passport?.user;
      
      if (user?.claims?.sub) {
        resolve(user.claims.sub);
      } else {
        resolve(null);
      }
    });
  });
}

export function setupWebSocket(server: Server) {
  const wss = new WebSocketServer({ 
    server,
    path: "/ws"
  });

  const heartbeat = setInterval(() => {
    wss.clients.forEach((ws: AuthenticatedWebSocket) => {
      if (ws.isAlive === false) {
        connections.delete(ws.userId || "");
        return ws.terminate();
      }
      ws.isAlive = false;
      ws.ping();
    });
  }, 30000);

  wss.on("close", () => {
    clearInterval(heartbeat);
  });

  wss.on("connection", async (ws: AuthenticatedWebSocket, req) => {
    ws.isAlive = true;
    
    ws.on("pong", () => {
      ws.isAlive = true;
    });

    const userId = await authenticateWebSocket(req);

    if (!userId) {
      ws.close(1008, "Authentication required");
      return;
    }

    ws.userId = userId;
    connections.set(userId, ws);

    console.log(`WebSocket connected: ${userId}`);

    ws.on("message", async (message: string) => {
      try {
        const parsedMessage: WebSocketMessage = JSON.parse(message.toString());
        await handleWebSocketMessage(ws, parsedMessage);
      } catch (error) {
        console.error("WebSocket message error:", error);
        ws.send(JSON.stringify({ type: "error", data: { message: "Invalid message format" } }));
      }
    });

    ws.on("close", () => {
      console.log(`WebSocket disconnected: ${userId}`);
      connections.delete(userId);
    });

    ws.on("error", (error) => {
      console.error(`WebSocket error for ${userId}:`, error);
      connections.delete(userId);
    });

    ws.send(JSON.stringify({ type: "connected", data: { userId } }));
  });

  return wss;
}

async function handleWebSocketMessage(ws: AuthenticatedWebSocket, message: WebSocketMessage) {
  const { type, data } = message;
  const userId = ws.userId;

  if (!userId) return;

  switch (type) {
    case "location_update":
      await handleLocationUpdate(userId, data);
      break;
    
    case "chat_message":
      await handleChatMessage(userId, data);
      break;
    
    case "ping":
      ws.send(JSON.stringify({ type: "pong", data: { timestamp: Date.now() } }));
      break;
    
    default:
      ws.send(JSON.stringify({ type: "error", data: { message: `Unknown message type: ${type}` } }));
  }
}

async function handleLocationUpdate(userId: string, data: any) {
  try {
    const { latitude, longitude, visibilityStatus } = data;

    await storage.upsertUserLocation({
      userId,
      latitude,
      longitude,
      visibilityStatus: visibilityStatus || "online"
    });

    const nearbyUsers = await storage.getNearbyUsers(latitude, longitude, 5000, userId);

    for (const nearbyUser of nearbyUsers) {
      const nearbyWs = connections.get(nearbyUser.userId);
      if (nearbyWs && nearbyWs.readyState === WebSocket.OPEN) {
        nearbyWs.send(JSON.stringify({
          type: "nearby_user_update",
          data: {
            userId,
            latitude,
            longitude,
            user: await storage.getUser(userId)
          }
        }));
      }
    }

    const senderWs = connections.get(userId);
    if (senderWs && senderWs.readyState === WebSocket.OPEN) {
      senderWs.send(JSON.stringify({
        type: "location_updated",
        data: { success: true }
      }));
    }
  } catch (error) {
    console.error("Location update error:", error);
    const senderWs = connections.get(userId);
    if (senderWs && senderWs.readyState === WebSocket.OPEN) {
      senderWs.send(JSON.stringify({
        type: "error",
        data: { message: "Failed to update location" }
      }));
    }
  }
}

async function handleChatMessage(fromUserId: string, data: any) {
  try {
    const { toUserId, message } = data;

    const chatMessage = await storage.sendChatMessage({
      fromUserId,
      toUserId,
      message
    });

    const recipientWs = connections.get(toUserId);
    if (recipientWs && recipientWs.readyState === WebSocket.OPEN) {
      const fromUser = await storage.getUser(fromUserId);
      recipientWs.send(JSON.stringify({
        type: "chat_message",
        data: {
          ...chatMessage,
          fromUser
        }
      }));
    }

    const senderWs = connections.get(fromUserId);
    if (senderWs && senderWs.readyState === WebSocket.OPEN) {
      senderWs.send(JSON.stringify({
        type: "message_sent",
        data: { success: true, message: chatMessage }
      }));
    }
  } catch (error) {
    console.error("Chat message error:", error);
    const senderWs = connections.get(fromUserId);
    if (senderWs && senderWs.readyState === WebSocket.OPEN) {
      senderWs.send(JSON.stringify({
        type: "error",
        data: { message: "Failed to send message" }
      }));
    }
  }
}

export function broadcastToUser(userId: string, message: WebSocketMessage) {
  const ws = connections.get(userId);
  if (ws && ws.readyState === WebSocket.OPEN) {
    ws.send(JSON.stringify(message));
  }
}

export function getOnlineUsers(): string[] {
  return Array.from(connections.keys());
}
