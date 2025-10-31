import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { X, MapPin, Calendar, Check, XCircle, Plus } from "lucide-react";
import { formatDistanceToNow } from "date-fns";
import type { MeetupProposal, User } from "@shared/schema";

interface MeetupPanelProps {
  onClose: () => void;
  nearbyUsers: User[];
}

interface MeetupWithUsers extends MeetupProposal {
  fromUser?: User;
  toUser?: User;
}

export default function MeetupPanel({ onClose, nearbyUsers }: MeetupPanelProps) {
  const { user } = useAuth();
  const { toast } = useToast();
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [selectedUserId, setSelectedUserId] = useState("");
  const [locationName, setLocationName] = useState("");
  const [proposedTime, setProposedTime] = useState("");
  const [message, setMessage] = useState("");

  // Fetch meetup proposals
  const { data: proposals = [] } = useQuery<MeetupWithUsers[]>({
    queryKey: ["/api/meetup"],
  });

  // Create proposal mutation
  const createProposalMutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await apiRequest("POST", "/api/meetup/propose", data);
      return res.json();
    },
    onSuccess: () => {
      toast({
        title: "Meetup Proposed",
        description: "Your meetup proposal has been sent",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/meetup"] });
      setShowCreateForm(false);
      resetForm();
    },
    onError: (error) => {
      toast({
        title: "Failed to create proposal",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Update proposal status mutation
  const updateStatusMutation = useMutation({
    mutationFn: async ({ id, status }: { id: string; status: string }) => {
      const res = await apiRequest("PUT", `/api/meetup/${id}/status`, { status });
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/meetup"] });
      toast({
        title: "Proposal Updated",
        description: "The meetup proposal has been updated",
      });
    },
    onError: (error) => {
      toast({
        title: "Failed to update proposal",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const resetForm = () => {
    setSelectedUserId("");
    setLocationName("");
    setProposedTime("");
    setMessage("");
  };

  const handleCreateProposal = () => {
    if (!selectedUserId || !locationName) {
      toast({
        title: "Missing Information",
        description: "Please select a user and enter a location",
        variant: "destructive",
      });
      return;
    }

    // For now, use user's current location or a default Miami location
    createProposalMutation.mutate({
      toUserId: selectedUserId,
      latitude: 25.7617,
      longitude: -80.1918,
      locationName,
      proposedTime: proposedTime || null,
      message: message || null,
    });
  };

  const incomingProposals = proposals.filter((p) => p.toUserId === user?.id && p.status === "pending");
  const outgoingProposals = proposals.filter((p) => p.fromUserId === user?.id);

  return (
    <Card className="bg-background/95 backdrop-blur-sm shadow-xl" data-testid="meetup-panel">
      <CardHeader className="gap-1 space-y-0 pb-2">
        <div className="flex items-center justify-between">
          <CardTitle>Meetup Proposals</CardTitle>
          <div className="flex gap-2">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setShowCreateForm(!showCreateForm)}
              data-testid="button-toggle-create-meetup"
            >
              {showCreateForm ? <X className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              data-testid="button-close-meetup"
            >
              <X className="w-5 h-5" />
            </Button>
          </div>
        </div>
        <CardDescription>Propose and manage meetups with nearby users</CardDescription>
      </CardHeader>

      <CardContent>
        <ScrollArea className="h-96">
          {showCreateForm ? (
            <div className="space-y-4" data-testid="form-create-meetup">
              <div className="space-y-2">
                <Label htmlFor="select-user">Select User</Label>
                <Select value={selectedUserId} onValueChange={setSelectedUserId}>
                  <SelectTrigger id="select-user" data-testid="select-meetup-user">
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
                <Label htmlFor="location-name">Location Name</Label>
                <Input
                  id="location-name"
                  placeholder="e.g., Starbucks on Ocean Drive"
                  value={locationName}
                  onChange={(e) => setLocationName(e.target.value)}
                  data-testid="input-location-name"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="proposed-time">Proposed Time (Optional)</Label>
                <Input
                  id="proposed-time"
                  type="datetime-local"
                  value={proposedTime}
                  onChange={(e) => setProposedTime(e.target.value)}
                  data-testid="input-proposed-time"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="message">Message (Optional)</Label>
                <Textarea
                  id="message"
                  placeholder="Add a message to your proposal..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  data-testid="textarea-meetup-message"
                />
              </div>

              <Button
                className="w-full rounded-full"
                onClick={handleCreateProposal}
                disabled={createProposalMutation.isPending}
                data-testid="button-send-proposal"
              >
                Send Proposal
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              {/* Incoming Proposals */}
              {incomingProposals.length > 0 && (
                <div>
                  <h3 className="font-semibold mb-2">Incoming Proposals</h3>
                  <div className="space-y-2">
                    {incomingProposals.map((proposal) => (
                      <Card key={proposal.id} data-testid={`proposal-incoming-${proposal.id}`}>
                        <CardContent className="p-4">
                          <div className="flex items-start gap-3">
                            <Avatar>
                              <AvatarImage src={proposal.fromUser?.profileImageUrl || ""} />
                              <AvatarFallback>
                                {proposal.fromUser?.firstName?.[0]}{proposal.fromUser?.lastName?.[0]}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1 min-w-0">
                              <p className="font-medium">
                                {proposal.fromUser?.firstName} {proposal.fromUser?.lastName}
                              </p>
                              <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                                <MapPin className="w-3 h-3" />
                                <span>{proposal.locationName || "Location pending"}</span>
                              </div>
                              {proposal.proposedTime && (
                                <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                                  <Calendar className="w-3 h-3" />
                                  <span>{new Date(proposal.proposedTime).toLocaleString()}</span>
                                </div>
                              )}
                              {proposal.message && (
                                <p className="text-sm mt-2">{proposal.message}</p>
                              )}
                              <div className="flex gap-2 mt-3">
                                <Button
                                  size="sm"
                                  className="rounded-full"
                                  onClick={() => updateStatusMutation.mutate({ id: proposal.id, status: "accepted" })}
                                  data-testid={`button-accept-${proposal.id}`}
                                >
                                  <Check className="w-4 h-4 mr-1" />
                                  Accept
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  className="rounded-full"
                                  onClick={() => updateStatusMutation.mutate({ id: proposal.id, status: "declined" })}
                                  data-testid={`button-decline-${proposal.id}`}
                                >
                                  <XCircle className="w-4 h-4 mr-1" />
                                  Decline
                                </Button>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {/* Outgoing Proposals */}
              {outgoingProposals.length > 0 && (
                <div>
                  <h3 className="font-semibold mb-2">Your Proposals</h3>
                  <div className="space-y-2">
                    {outgoingProposals.map((proposal) => (
                      <Card key={proposal.id} data-testid={`proposal-outgoing-${proposal.id}`}>
                        <CardContent className="p-4">
                          <div className="flex items-start gap-3">
                            <Avatar>
                              <AvatarImage src={proposal.toUser?.profileImageUrl || ""} />
                              <AvatarFallback>
                                {proposal.toUser?.firstName?.[0]}{proposal.toUser?.lastName?.[0]}
                              </AvatarFallback>
                            </Avatar>
                            <div className="flex-1 min-w-0">
                              <div className="flex items-center justify-between">
                                <p className="font-medium">
                                  {proposal.toUser?.firstName} {proposal.toUser?.lastName}
                                </p>
                                <Badge variant={proposal.status === "accepted" ? "default" : proposal.status === "declined" ? "destructive" : "secondary"}>
                                  {proposal.status}
                                </Badge>
                              </div>
                              <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                                <MapPin className="w-3 h-3" />
                                <span>{proposal.locationName || "Location pending"}</span>
                              </div>
                              {proposal.proposedTime && (
                                <div className="flex items-center gap-1 text-sm text-muted-foreground mt-1">
                                  <Calendar className="w-3 h-3" />
                                  <span>{new Date(proposal.proposedTime).toLocaleString()}</span>
                                </div>
                              )}
                              <p className="text-xs text-muted-foreground mt-2">
                                {formatDistanceToNow(new Date(proposal.createdAt), { addSuffix: true })}
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              )}

              {incomingProposals.length === 0 && outgoingProposals.length === 0 && (
                <div className="text-center py-8 text-muted-foreground" data-testid="text-no-proposals">
                  No meetup proposals yet. Create one to get started!
                </div>
              )}
            </div>
          )}
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
