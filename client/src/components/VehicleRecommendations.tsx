import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { X, Send, Car } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import type { VehicleRecommendation, User, Vehicle } from "@shared/schema";

interface VehicleRecommendationsProps {
  onClose: () => void;
  nearbyUsers: User[];
}

interface RecommendationWithDetails extends VehicleRecommendation {
  fromUser?: User;
  toUser?: User;
  vehicle?: Vehicle;
}

export default function VehicleRecommendations({ onClose, nearbyUsers }: VehicleRecommendationsProps) {
  const { user } = useAuth();
  const { toast } = useToast();
  const [showSendForm, setShowSendForm] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState("");
  const [selectedVehicleId, setSelectedVehicleId] = useState("");
  const [message, setMessage] = useState("");

  // Fetch recommendations
  const { data: recommendations = [] } = useQuery<RecommendationWithDetails[]>({
    queryKey: ["/api/recommendations"],
  });

  // Fetch vehicles
  const { data: vehicles = [] } = useQuery<Vehicle[]>({
    queryKey: ["/api/vehicles"],
  });

  // Send recommendation mutation
  const sendRecommendationMutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await apiRequest("POST", "/api/recommendations/send", data);
      return res.json();
    },
    onSuccess: () => {
      toast({
        title: "Recommendation Sent",
        description: "Your vehicle recommendation has been shared",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/recommendations"] });
      setShowSendForm(false);
      resetForm();
    },
    onError: (error) => {
      toast({
        title: "Failed to send recommendation",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const resetForm = () => {
    setSelectedUserId("");
    setSelectedVehicleId("");
    setMessage("");
  };

  const handleSendRecommendation = () => {
    if (!selectedUserId || !selectedVehicleId) {
      toast({
        title: "Missing Information",
        description: "Please select a user and a vehicle",
        variant: "destructive",
      });
      return;
    }

    sendRecommendationMutation.mutate({
      toUserId: selectedUserId,
      vehicleId: selectedVehicleId,
      message: message || null,
    });
  };

  const receivedRecommendations = recommendations.filter((r) => r.toUserId === user?.id);
  const sentRecommendations = recommendations.filter((r) => r.fromUserId === user?.id);

  return (
    <Card className="bg-background/95 backdrop-blur-sm shadow-xl" data-testid="vehicle-recommendations">
      <CardHeader className="gap-1 space-y-0 pb-2">
        <div className="flex items-center justify-between">
          <CardTitle>Vehicle Recommendations</CardTitle>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowSendForm(!showSendForm)}
              data-testid="button-toggle-send-recommendation"
            >
              {showSendForm ? <X className="w-5 h-5" /> : <Send className="w-5 h-5" />}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              data-testid="button-close-recommendations"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
        </div>
        <CardDescription>Share and discover vehicle recommendations</CardDescription>
      </CardHeader>

      <CardContent>
        <ScrollArea className="h-96">
          {showSendForm ? (
            <div className="space-y-4" data-testid="form-send-recommendation">
              <div className="space-y-2">
                <Label htmlFor="select-user-rec">Select User</Label>
                <Select value={selectedUserId} onValueChange={setSelectedUserId}>
                  <SelectTrigger id="select-user-rec" data-testid="select-recommendation-user">
                    <SelectValue placeholder="Choose a nearby user" />
                  </SelectTrigger>
                  <SelectContent>
                    {nearbyUsers.map((nearbyUser) => (
                      <SelectItem key={nearbyUser.id} value={nearbyUser.id} data-testid={`option-user-${nearbyUser.id}`}>
                        {nearbyUser.firstName} {nearbyUser.lastName}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="select-vehicle">Select Vehicle</Label>
                <Select value={selectedVehicleId} onValueChange={setSelectedVehicleId}>
                  <SelectTrigger id="select-vehicle" data-testid="select-vehicle">
                    <SelectValue placeholder="Choose a vehicle to recommend" />
                  </SelectTrigger>
                  <SelectContent>
                    {vehicles.map((vehicle) => (
                      <SelectItem key={vehicle.id} value={vehicle.id} data-testid={`option-vehicle-${vehicle.id}`}>
                        {vehicle.name} - ${vehicle.pricePerDay}/day
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="rec-message">Message (Optional)</Label>
                <Textarea
                  id="rec-message"
                  placeholder="Why are you recommending this vehicle?"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  data-testid="textarea-recommendation-message"
                />
              </div>

              <Button
                className="w-full rounded-full"
                onClick={handleSendRecommendation}
                disabled={sendRecommendationMutation.isPending}
                data-testid="button-send-recommendation"
              >
                Send Recommendation
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Received Recommendations */}
              {receivedRecommendations.length > 0 && (
                <div>
                  <h3 className="font-semibold mb-2">Recommendations for You</h3>
                  <div className="space-y-2">
                    {receivedRecommendations.map((rec) => (
                      <Card key={rec.id} data-testid={`recommendation-received-${rec.id}`}>
                        <CardContent className="p-4">
                          <div className="flex gap-3">
                            <Avatar>
                              <AvatarImage src={rec.fromUser?.profileImageUrl || ""} />
                              <AvatarFallback>
                                {rec.fromUser?.firstName?.[0]}{rec.fromUser?.lastName?.[0]}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm text-muted-foreground">
                                {rec.fromUser?.firstName} {rec.fromUser?.lastName} recommends
                              </p>
                              <div className="flex items-center gap-2 mt-1">
                                <Car className="w-4 h-4 text-primary" />
                                <p className="font-semibold">{rec.vehicle?.name}</p>
                              </div>
                              <p className="text-sm text-muted-foreground">
                                ${rec.vehicle?.pricePerDay}/day • {rec.vehicle?.category}
                              </p>
                              {rec.message && (
                                <p className="text-sm mt-2 p-2 bg-muted rounded-lg">{rec.message}</p>
                              )}
                              <p className="text-xs text-muted-foreground mt-2">
                                {formatDistanceToNow(new Date(rec.createdAt), { addSuffix: true })}
                              </p>
                              <Button
                                size="sm"
                                variant="outline"
                                className="mt-2 rounded-full"
                                onClick={() => window.location.href = `/booking?vehicle=${rec.vehicleId}`}
                                data-testid={`button-view-vehicle-${rec.id}`}
                              >
                                View Vehicle
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {/* Sent Recommendations */}
              {sentRecommendations.length > 0 && (
                <div>
                  <h3 className="font-semibold mb-2">Recommendations You Sent</h3>
                  <div className="space-y-2">
                    {sentRecommendations.map((rec) => (
                      <Card key={rec.id} data-testid={`recommendation-sent-${rec.id}`}>
                        <CardContent className="p-4">
                          <div className="flex gap-3">
                            <Avatar>
                              <AvatarImage src={rec.toUser?.profileImageUrl || ""} />
                              <AvatarFallback>
                                {rec.toUser?.firstName?.[0]}{rec.toUser?.lastName?.[0]}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm text-muted-foreground">
                                To {rec.toUser?.firstName} {rec.toUser?.lastName}
                              </p>
                              <div className="flex items-center gap-2 mt-1">
                                <Car className="w-4 h-4 text-primary" />
                                <p className="font-semibold">{rec.vehicle?.name}</p>
                              </div>
                              <p className="text-sm text-muted-foreground">
                                ${rec.vehicle?.pricePerDay}/day • {rec.vehicle?.category}
                              </p>
                              {rec.message && (
                                <p className="text-sm mt-2 p-2 bg-muted/50 rounded-lg">{rec.message}</p>
                              )}
                              <p className="text-xs text-muted-foreground mt-2">
                                {formatDistanceToNow(new Date(rec.createdAt), { addSuffix: true })}
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {receivedRecommendations.length === 0 && sentRecommendations.length === 0 && (
                <div className="text-center py-8 text-muted-foreground" data-testid="text-no-recommendations">
                  No vehicle recommendations yet. Share one with a nearby user!
                </div>
              )}
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
