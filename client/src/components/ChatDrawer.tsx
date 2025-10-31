import { useEffect, useRef, useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { X, Send } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import type { ChatMessage, User } from "@shared/schema";

interface ChatDrawerProps {
  userId: string;
  isOpen: boolean;
  onClose: () => void;
}

interface ChatWithUser extends ChatMessage {
  otherUser?: User;
}

export default function ChatDrawer({ userId, isOpen, onClose }: ChatDrawerProps) {
  const { user } = useAuth();
  const { toast } = useToast();
  const [message, setMessage] = useState("");
  const scrollRef = useRef<HTMLDivElement>(null);

  // Fetch chat history
  const { data: messages = [], refetch } = useQuery<ChatWithUser[]>({
    queryKey: ["/api/chat", userId],
    enabled: isOpen && !!userId,
  });

  // Fetch unread count
  const { data: unreadData } = useQuery<{ count: number }>({
    queryKey: ["/api/chat/unread-count"],
    enabled: !!user,
  });

  // Fetch other user info
  const { data: otherUser } = useQuery<User>({
    queryKey: ["/api/users", userId],
    enabled: !!userId,
  });

  // Send message mutation
  const sendMessageMutation = useMutation({
    mutationFn: async (messageText: string) => {
      const res = await apiRequest("POST", "/api/chat/send", {
        toUserId: userId,
        message: messageText,
      });
      return res.json();
    },
    onSuccess: () => {
      setMessage("");
      refetch();
      queryClient.invalidateQueries({ queryKey: ["/api/chat/unread-count"] });
      // Scroll to bottom
      setTimeout(() => {
        if (scrollRef.current) {
          scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
      }, 100);
    },
    onError: (error) => {
      toast({
        title: "Failed to send message",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Mark messages as read
  const markAsReadMutation = useMutation({
    mutationFn: async () => {
      const res = await apiRequest("PUT", `/api/chat/read/${userId}`, {});
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/chat/unread-count"] });
    },
  });

  // Mark as read when drawer opens
  useEffect(() => {
    if (isOpen && userId) {
      markAsReadMutation.mutate();
    }
  }, [isOpen, userId]);

  // Scroll to bottom on new messages
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSend = () => {
    if (message.trim()) {
      sendMessageMutation.mutate(message.trim());
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-y-0 right-0 z-[1001] w-full md:w-96 bg-background shadow-2xl transform transition-transform duration-300 ease-in-out border-l"
      data-testid="chat-drawer"
    >
      <Card className="h-full rounded-none border-0 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <div className="flex items-center gap-3">
            <Avatar>
              <AvatarImage src={otherUser?.profileImageUrl || ""} />
              <AvatarFallback>
                {otherUser?.firstName?.[0]}{otherUser?.lastName?.[0]}
              </AvatarFallback>
            </Avatar>
            <div>
              <h3 className="font-semibold" data-testid="chat-user-name">
                {otherUser?.firstName} {otherUser?.lastName}
              </h3>
              <p className="text-xs text-muted-foreground">{otherUser?.email}</p>
            </div>
          </div>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            data-testid="button-close-chat"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>

        {/* Messages Area */}
        <ScrollArea className="flex-1 p-4" ref={scrollRef as any}>
          <div className="space-y-4">
            {messages.length === 0 ? (
              <div className="text-center text-muted-foreground py-8" data-testid="text-no-messages">
                No messages yet. Start the conversation!
              </div>
            ) : (
              messages.map((msg) => {
                const isFromCurrentUser = msg.fromUserId === user?.id;
                return (
                  <div
                    key={msg.id}
                    className={`flex ${isFromCurrentUser ? "justify-end" : "justify-start"}`}
                    data-testid={`message-${msg.id}`}
                  >
                    <div
                      className={`max-w-[75%] rounded-2xl px-4 py-2 ${
                        isFromCurrentUser
                          ? "bg-primary text-primary-foreground rounded-br-sm"
                          : "bg-muted text-foreground rounded-bl-sm"
                      }`}
                    >
                      <p className="text-sm break-words">{msg.message}</p>
                      <p
                        className={`text-xs mt-1 ${
                          isFromCurrentUser ? "text-primary-foreground/70" : "text-muted-foreground"
                        }`}
                      >
                        {formatDistanceToNow(new Date(msg.createdAt), { addSuffix: true })}
                      </p>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </ScrollArea>

        {/* Input Area */}
        <div className="p-4 border-t">
          <div className="flex gap-2">
            <Input
              placeholder="Type a message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              className="flex-1 rounded-full"
              data-testid="input-chat-message"
            />
            <Button
              size="icon"
              className="rounded-full"
              onClick={handleSend}
              disabled={!message.trim() || sendMessageMutation.isPending}
              data-testid="button-send-message"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        </div>

        {/* Unread Count Badge */}
        {unreadData && unreadData.count > 0 && (
          <Badge
            variant="destructive"
            className="absolute top-2 right-2"
            data-testid="badge-unread-count"
          >
            {unreadData.count}
          </Badge>
        )}
      </Card>
    </div>
  );
}
