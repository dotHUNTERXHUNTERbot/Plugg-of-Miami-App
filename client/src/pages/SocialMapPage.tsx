import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { APIProvider, Map, AdvancedMarker } from "@vis.gl/react-google-maps";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { MapPin, Search, Users, MessageCircle, Navigation } from "lucide-react";
import type { UserLocation, User } from "@shared/schema";

interface NearbyUser extends UserLocation {
  user: User;
}

export default function SocialMapPage() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilter, setActiveFilter] = useState<"nearby" | "trending" | "connections">("nearby");
  const [userLocation, setUserLocation] = useState<{ lat: number; lng: number } | null>(null);

  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

  // Get user's location
  useEffect(() => {
    if (!user) {
      // Default to Miami if not authenticated
      setUserLocation({ lat: 25.7617, lng: -80.1918 });
      return;
    }

    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const location = {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          };
          setUserLocation(location);
          
          // Update user location on backend (only if authenticated)
          if (user?.id) {
            updateLocationMutation.mutate({
              userId: user.id,
              latitude: location.lat,
              longitude: location.lng,
              visibilityStatus: "online",
            });
          }
        },
        (error) => {
          console.error("Error getting location:", error);
          // Default to Miami
          setUserLocation({ lat: 25.7617, lng: -80.1918 });
        }
      );
    } else {
      // Default to Miami if geolocation not available
      setUserLocation({ lat: 25.7617, lng: -80.1918 });
    }
  }, [user?.id]);

  const updateLocationMutation = useMutation({
    mutationFn: async (data: any) => {
      return apiRequest("POST", "/api/location/update", data);
    },
    onError: (error) => {
      console.error("Failed to update location:", error);
    },
  });

  const { data: nearbyUsers, isLoading: nearbyLoading, error: nearbyError } = useQuery<NearbyUser[]>({
    queryKey: ["/api/location/nearby"],
    enabled: !!user && !!userLocation,
    refetchInterval: 10000, // Refresh every 10 seconds
  });

  const handleStartChat = (userId: string) => {
    toast({
      title: "Chat Coming Soon",
      description: "Direct messaging will be available soon!",
    });
  };

  if (!apiKey) {
    return (
      <div className="min-h-screen pb-24 pt-20 flex items-center justify-center bg-[#0F1216]">
        <Card className="max-w-md p-6 bg-[#171B20]/60 border-white/5">
          <div className="text-center space-y-4">
            <MapPin className="w-12 h-12 text-primary mx-auto" />
            <h2 className="text-xl font-semibold text-white">Google Maps API Key Required</h2>
            <p className="text-sm text-white/60">
              Please add your VITE_GOOGLE_MAPS_API_KEY to enable the social map feature.
            </p>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-24 pt-16 bg-[#0F1216]">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-primary/5 via-transparent to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 py-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-white/60 text-sm">Plugg of Miami</p>
            <h1 className="text-2xl font-semibold text-white">
              Hey, {user?.firstName || "there"} 👋
            </h1>
          </div>
          <div className="w-9 h-9 rounded-full bg-white/5 border border-white/5" />
        </div>

        {/* Search Box */}
        <div className="mb-4 flex items-center gap-2 bg-[#0B0D12]/35 border border-white/5 rounded-2xl px-4 py-2">
          <Search className="w-4 h-4 text-white/40" />
          <Input
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search users, locations, events..."
            className="flex-1 bg-transparent border-0 text-white placeholder:text-white/40 focus-visible:ring-0 p-0"
            data-testid="input-map-search"
          />
          <Button
            size="sm"
            className="bg-accent text-black hover:bg-accent/90 rounded-xl px-4"
            data-testid="button-map-search"
          >
            Go
          </Button>
        </div>

        {/* Filter Pills */}
        <div className="flex gap-2 mb-5 overflow-x-auto scrollbar-hide">
          <Button
            variant={activeFilter === "nearby" ? "default" : "ghost"}
            size="sm"
            onClick={() => setActiveFilter("nearby")}
            className={`rounded-2xl border transition-all ${
              activeFilter === "nearby"
                ? "bg-accent/10 border-accent/20 text-white"
                : "bg-[#16191D]/25 border-transparent text-white/60"
            }`}
            data-testid="button-filter-nearby"
          >
            <Users className="w-4 h-4 mr-2" />
            Nearby
            {activeFilter === "nearby" && <div className="w-1.5 h-1.5 rounded-full bg-accent ml-2" />}
          </Button>
          <Button
            variant={activeFilter === "trending" ? "default" : "ghost"}
            size="sm"
            onClick={() => setActiveFilter("trending")}
            className={`rounded-2xl border transition-all ${
              activeFilter === "trending"
                ? "bg-accent/10 border-accent/20 text-white"
                : "bg-[#16191D]/25 border-transparent text-white/60"
            }`}
            data-testid="button-filter-trending"
          >
            Trending
          </Button>
          <Button
            variant={activeFilter === "connections" ? "default" : "ghost"}
            size="sm"
            onClick={() => setActiveFilter("connections")}
            className={`rounded-2xl border transition-all ${
              activeFilter === "connections"
                ? "bg-accent/10 border-accent/20 text-white"
                : "bg-[#16191D]/25 border-transparent text-white/60"
            }`}
            data-testid="button-filter-connections"
          >
            My Plugs
          </Button>
        </div>

        {/* Active Users Section */}
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-white font-semibold text-lg">Active nearby</h2>
          <span className="text-white/60 text-sm">
            {nearbyUsers?.length || 0} online
          </span>
        </div>

        {/* User Cards */}
        <div className="grid grid-cols-2 gap-3 mb-5">
          {nearbyLoading ? (
            <div className="col-span-2 text-center py-8">
              <p className="text-white/40 text-sm">Loading nearby users...</p>
            </div>
          ) : nearbyError ? (
            <div className="col-span-2 text-center py-8">
              <p className="text-white/40 text-sm">Unable to load nearby users</p>
            </div>
          ) : !nearbyUsers || nearbyUsers.length === 0 ? (
            <div className="col-span-2 text-center py-8">
              <p className="text-white/40 text-sm">No users nearby</p>
            </div>
          ) : nearbyUsers.slice(0, 4).map((nearby) => (
            <Card
              key={nearby.id}
              className="bg-[#101216]/40 border-white/2 backdrop-blur-sm rounded-3xl p-4"
              data-testid={`card-user-${nearby.userId}`}
            >
              <div className="flex items-start justify-between mb-1">
                <h3 className="text-white font-medium text-sm">
                  {nearby.user?.firstName || "User"} {nearby.user?.lastName?.[0] || ""}.
                </h3>
                <Badge className="bg-accent/12 text-accent text-xs px-2 py-0.5 rounded-full">
                  ONLINE
                </Badge>
              </div>
              <p className="text-white/60 text-xs mb-4">
                Within 5km • Active now
              </p>
              <div className="flex items-center justify-between">
                <Button
                  size="sm"
                  onClick={() => handleStartChat(nearby.userId)}
                  className="text-white font-medium text-xs bg-transparent hover:bg-white/5 p-0"
                  data-testid={`button-chat-${nearby.userId}`}
                >
                  <MessageCircle className="w-3 h-3 mr-1" />
                  Chat
                </Button>
                <div className="w-8 h-1 rounded-full bg-accent/45" />
              </div>
            </Card>
          ))}
        </div>

        {/* Map Block */}
        <Card className="bg-[#0D0F12]/55 border-white/2 rounded-3xl p-4 overflow-hidden">
          <div className="mb-3">
            <h2 className="text-white font-semibold text-base">Live Map</h2>
            <p className="text-white/60 text-xs mt-1">
              See active users • Real-time updates
            </p>
          </div>

          <div className="rounded-2xl overflow-hidden h-[280px] bg-[#030303]/28 border border-white/3">
            {userLocation ? (
              <APIProvider apiKey={apiKey}>
                <Map
                  mapId="social-map"
                  defaultCenter={userLocation}
                  defaultZoom={13}
                  gestureHandling="greedy"
                  disableDefaultUI={false}
                  className="w-full h-full"
                  style={{
                    borderRadius: "1rem",
                  }}
                  styles={[
                    {
                      featureType: "all",
                      elementType: "geometry",
                      stylers: [{ color: "#242f3e" }],
                    },
                    {
                      featureType: "all",
                      elementType: "labels.text.stroke",
                      stylers: [{ color: "#242f3e" }],
                    },
                    {
                      featureType: "all",
                      elementType: "labels.text.fill",
                      stylers: [{ color: "#746855" }],
                    },
                  ]}
                >
                  {/* Current user marker */}
                  <AdvancedMarker position={userLocation}>
                    <div className="w-4 h-4 rounded-full bg-accent border-2 border-white shadow-lg" />
                  </AdvancedMarker>

                  {/* Nearby users markers */}
                  {nearbyUsers?.map((nearby) => (
                    <AdvancedMarker
                      key={nearby.id}
                      position={{ lat: nearby.latitude, lng: nearby.longitude }}
                    >
                      <div className="w-3 h-3 rounded-full bg-primary border-2 border-white shadow-lg" />
                    </AdvancedMarker>
                  ))}
                </Map>
              </APIProvider>
            ) : (
              <div className="w-full h-full flex items-center justify-center">
                <p className="text-white/40 text-xs tracking-wider">LOADING MAP...</p>
              </div>
            )}
          </div>

          <div className="flex gap-2 mt-3">
            <Button
              className="flex-1 bg-accent text-black hover:bg-accent/90 rounded-2xl"
              data-testid="button-find-nearby"
            >
              <Navigation className="w-4 h-4 mr-2" />
              Find Nearby
            </Button>
            <Button
              className="w-14 bg-[#0F1216]/35 hover:bg-[#0F1216]/50 text-white rounded-2xl"
              data-testid="button-save-location"
            >
              <MapPin className="w-4 h-4" />
            </Button>
          </div>
        </Card>

        <div className="h-6" />
      </div>
    </div>
  );
}
