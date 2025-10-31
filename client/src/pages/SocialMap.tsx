import { useEffect, useState, useRef } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import icon from "leaflet/dist/images/marker-icon.png";
import iconShadow from "leaflet/dist/images/marker-shadow.png";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";
import { MessageCircle, Eye, EyeOff, Settings, Users, MapPin } from "lucide-react";
import ChatDrawer from "@/components/ChatDrawer";
import PrivacyControls from "@/components/PrivacyControls";
import MeetupPanel from "@/components/MeetupPanel";
import VehicleRecommendations from "@/components/VehicleRecommendations";
import type { UserLocation, User } from "@shared/schema";

// Fix default marker icon
let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

// Custom marker icons for different user types
const currentUserIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  className: "hue-rotate-180", // Blue tint
});

const nearbyUserIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  className: "hue-rotate-[-120deg]", // Red tint
});

interface NearbyUser extends User {
  location: UserLocation;
  distance?: number;
}

function MapUpdater({ center }: { center: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center);
  }, [center, map]);
  return null;
}

export default function SocialMap() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [userPosition, setUserPosition] = useState<[number, number]>([25.7617, -80.1918]); // Miami default
  const [visibilityStatus, setVisibilityStatus] = useState<"online" | "invisible" | "offline">("online");
  const [selectedUserId, setSelectedUserId] = useState<string | null>(null);
  const [showChat, setShowChat] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);
  const [showMeetup, setShowMeetup] = useState(false);
  const [showRecommendations, setShowRecommendations] = useState(false);
  const wsRef = useRef<WebSocket | null>(null);
  const locationUpdateIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Fetch nearby users
  const { data: nearbyUsers = [], refetch: refetchNearby } = useQuery<NearbyUser[]>({
    queryKey: ["/api/location/nearby"],
    enabled: !!user,
  });

  // Update location mutation
  const updateLocationMutation = useMutation({
    mutationFn: async (data: { latitude: number; longitude: number }) => {
      const res = await apiRequest("POST", "/api/location/update", data);
      return res.json();
    },
    onSuccess: () => {
      refetchNearby();
    },
  });

  // Update visibility mutation
  const updateVisibilityMutation = useMutation({
    mutationFn: async (status: string) => {
      const res = await apiRequest("PUT", "/api/location/visibility", { visibilityStatus: status });
      return res.json();
    },
    onSuccess: () => {
      toast({
        title: "Visibility Updated",
        description: `Your status is now ${visibilityStatus}`,
      });
    },
  });

  // Get user's geolocation
  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const newPos: [number, number] = [position.coords.latitude, position.coords.longitude];
          setUserPosition(newPos);
          // Update server with initial location
          updateLocationMutation.mutate({
            latitude: position.coords.latitude,
            longitude: position.coords.longitude,
          });
        },
        (error) => {
          console.error("Geolocation error:", error);
          toast({
            title: "Location Access Denied",
            description: "Please enable location services to use the social map",
            variant: "destructive",
          });
        }
      );

      // Watch position for updates
      const watchId = navigator.geolocation.watchPosition(
        (position) => {
          setUserPosition([position.coords.latitude, position.coords.longitude]);
        },
        (error) => console.error("Watch position error:", error),
        { enableHighAccuracy: true, maximumAge: 30000 }
      );

      return () => navigator.geolocation.clearWatch(watchId);
    }
  }, []);

  // Update location every 30 seconds
  useEffect(() => {
    if (user && visibilityStatus !== "offline") {
      locationUpdateIntervalRef.current = setInterval(() => {
        updateLocationMutation.mutate({
          latitude: userPosition[0],
          longitude: userPosition[1],
        });
      }, 30000);

      return () => {
        if (locationUpdateIntervalRef.current) {
          clearInterval(locationUpdateIntervalRef.current);
        }
      };
    }
  }, [user, userPosition, visibilityStatus]);

  // WebSocket connection for real-time updates
  useEffect(() => {
    if (!user) return;

    const protocol = window.location.protocol === "https:" ? "wss:" : "ws:";
    const wsUrl = `${protocol}//${window.location.host}/ws`;
    
    const connectWebSocket = () => {
      const ws = new WebSocket(wsUrl);
      
      ws.onopen = () => {
        console.log("WebSocket connected");
      };

      ws.onmessage = (event) => {
        try {
          const data = JSON.parse(event.data);
          
          // Handle different message types
          if (data.type === "location_update") {
            refetchNearby();
          } else if (data.type === "chat_message") {
            queryClient.invalidateQueries({ queryKey: ["/api/chat"] });
          } else if (data.type === "meetup_proposal") {
            queryClient.invalidateQueries({ queryKey: ["/api/meetup"] });
          }
        } catch (error) {
          console.error("WebSocket message parse error:", error);
        }
      };

      ws.onerror = (error) => {
        console.error("WebSocket error:", error);
      };

      ws.onclose = () => {
        console.log("WebSocket disconnected, reconnecting...");
        // Reconnect after 3 seconds
        setTimeout(connectWebSocket, 3000);
      };

      wsRef.current = ws;
    };

    connectWebSocket();

    return () => {
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, [user]);

  const toggleVisibility = () => {
    const statuses: Array<"online" | "invisible" | "offline"> = ["online", "invisible", "offline"];
    const currentIndex = statuses.indexOf(visibilityStatus);
    const nextStatus = statuses[(currentIndex + 1) % statuses.length];
    setVisibilityStatus(nextStatus);
    updateVisibilityMutation.mutate(nextStatus);
  };

  const handleMarkerClick = (userId: string) => {
    setSelectedUserId(userId);
    setShowChat(true);
  };

  if (!user) {
    return (
      <div className="flex items-center justify-center h-screen">
        <p className="text-muted-foreground">Please log in to use the social map</p>
      </div>
    );
  }

  return (
    <div className="relative h-screen w-full">
      {/* Map Container */}
      <MapContainer
        center={userPosition}
        zoom={12}
        className="h-full w-full"
        zoomControl={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapUpdater center={userPosition} />
        
        {/* Current user marker */}
        <Marker position={userPosition} icon={currentUserIcon}>
          <Popup>
            <div className="text-center" data-testid="popup-current-user">
              <p className="font-semibold">You</p>
              <Badge variant="outline" className="mt-1">{visibilityStatus}</Badge>
            </div>
          </Popup>
        </Marker>

        {/* Nearby users markers */}
        {nearbyUsers.map((nearbyUser) => (
          <Marker
            key={nearbyUser.id}
            position={[nearbyUser.location.latitude, nearbyUser.location.longitude]}
            icon={nearbyUserIcon}
            eventHandlers={{
              click: () => handleMarkerClick(nearbyUser.id),
            }}
          >
            <Popup data-testid={`popup-user-${nearbyUser.id}`}>
              <div className="text-center">
                <p className="font-semibold">{nearbyUser.firstName} {nearbyUser.lastName}</p>
                {nearbyUser.distance && (
                  <p className="text-xs text-muted-foreground">{(nearbyUser.distance / 1000).toFixed(1)} km away</p>
                )}
                <Button
                  size="sm"
                  className="mt-2 w-full rounded-full"
                  onClick={() => handleMarkerClick(nearbyUser.id)}
                  data-testid={`button-chat-${nearbyUser.id}`}
                >
                  <MessageCircle className="w-4 h-4 mr-1" />
                  Chat
                </Button>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>

      {/* Top Control Bar */}
      <div className="absolute top-4 left-4 right-4 z-[1000] flex gap-2 flex-wrap">
        <Button
          variant="outline"
          size="sm"
          className="bg-background/95 backdrop-blur-sm rounded-full shadow-lg"
          onClick={toggleVisibility}
          data-testid="button-toggle-visibility"
        >
          {visibilityStatus === "online" ? (
            <Eye className="w-4 h-4 mr-2" />
          ) : visibilityStatus === "invisible" ? (
            <EyeOff className="w-4 h-4 mr-2" />
          ) : (
            <EyeOff className="w-4 h-4 mr-2" />
          )}
          {visibilityStatus}
        </Button>

        <Button
          variant="outline"
          size="sm"
          className="bg-background/95 backdrop-blur-sm rounded-full shadow-lg"
          onClick={() => setShowPrivacy(!showPrivacy)}
          data-testid="button-privacy"
        >
          <Settings className="w-4 h-4 mr-2" />
          Privacy
        </Button>

        <Button
          variant="outline"
          size="sm"
          className="bg-background/95 backdrop-blur-sm rounded-full shadow-lg"
          onClick={() => setShowMeetup(!showMeetup)}
          data-testid="button-meetup"
        >
          <MapPin className="w-4 h-4 mr-2" />
          Meetups
        </Button>

        <Button
          variant="outline"
          size="sm"
          className="bg-background/95 backdrop-blur-sm rounded-full shadow-lg"
          onClick={() => setShowRecommendations(!showRecommendations)}
          data-testid="button-recommendations"
        >
          <Users className="w-4 h-4 mr-2" />
          Share
        </Button>

        <Badge variant="outline" className="bg-background/95 backdrop-blur-sm shadow-lg" data-testid="badge-nearby-count">
          {nearbyUsers.length} nearby
        </Badge>
      </div>

      {/* Chat Drawer */}
      {showChat && selectedUserId && (
        <ChatDrawer
          userId={selectedUserId}
          isOpen={showChat}
          onClose={() => {
            setShowChat(false);
            setSelectedUserId(null);
          }}
        />
      )}

      {/* Privacy Controls Panel */}
      {showPrivacy && (
        <div className="absolute top-16 left-4 right-4 z-[1000] md:left-auto md:w-96">
          <PrivacyControls onClose={() => setShowPrivacy(false)} />
        </div>
      )}

      {/* Meetup Panel */}
      {showMeetup && (
        <div className="absolute top-16 left-4 right-4 z-[1000] md:left-auto md:w-96">
          <MeetupPanel onClose={() => setShowMeetup(false)} nearbyUsers={nearbyUsers} />
        </div>
      )}

      {/* Vehicle Recommendations */}
      {showRecommendations && (
        <div className="absolute top-16 left-4 right-4 z-[1000] md:left-auto md:w-96">
          <VehicleRecommendations onClose={() => setShowRecommendations(false)} nearbyUsers={nearbyUsers} />
        </div>
      )}
    </div>
  );
}
