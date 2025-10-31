import { useState, useEffect } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { X } from "lucide-react";
import type { UserPrivacySettings } from "@shared/schema";

interface PrivacyControlsProps {
  onClose: () => void;
}

export default function PrivacyControls({ onClose }: PrivacyControlsProps) {
  const { toast } = useToast();
  const [locationSharingEnabled, setLocationSharingEnabled] = useState(true);
  const [showExactLocation, setShowExactLocation] = useState(false);
  const [locationSharingRadius, setLocationSharingRadius] = useState(5000);
  const [allowMessagesFrom, setAllowMessagesFrom] = useState("everyone");

  // Fetch privacy settings
  const { data: settings, isLoading } = useQuery<UserPrivacySettings>({
    queryKey: ["/api/privacy"],
  });

  // Update settings mutation
  const updateSettingsMutation = useMutation({
    mutationFn: async (data: Partial<UserPrivacySettings>) => {
      const res = await apiRequest("PUT", "/api/privacy", data);
      return res.json();
    },
    onSuccess: () => {
      toast({
        title: "Privacy Settings Updated",
        description: "Your privacy settings have been saved successfully",
      });
      queryClient.invalidateQueries({ queryKey: ["/api/privacy"] });
    },
    onError: (error) => {
      toast({
        title: "Failed to update settings",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  // Load settings when data is available
  useEffect(() => {
    if (settings) {
      setLocationSharingEnabled(settings.locationSharingEnabled);
      setShowExactLocation(settings.showExactLocation);
      setLocationSharingRadius(settings.locationSharingRadius);
      setAllowMessagesFrom(settings.allowMessagesFrom);
    }
  }, [settings]);

  const handleSave = () => {
    updateSettingsMutation.mutate({
      locationSharingEnabled,
      showExactLocation,
      locationSharingRadius,
      allowMessagesFrom,
    });
  };

  if (isLoading) {
    return (
      <Card className="bg-background/95 backdrop-blur-sm shadow-xl">
        <CardContent className="p-6">
          <p className="text-muted-foreground">Loading settings...</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="bg-background/95 backdrop-blur-sm shadow-xl" data-testid="privacy-controls">
      <CardHeader className="gap-1 space-y-0 pb-2">
        <div className="flex items-center justify-between">
          <CardTitle>Privacy Settings</CardTitle>
          <Button
            variant="ghost"
            size="icon"
            onClick={onClose}
            data-testid="button-close-privacy"
          >
            <X className="w-5 h-5" />
          </Button>
        </div>
        <CardDescription>Manage your location and messaging preferences</CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Location Sharing Toggle */}
        <div className="flex items-center justify-between space-x-2">
          <Label htmlFor="location-sharing" className="flex-1">
            <div>
              <p className="font-medium">Location Sharing</p>
              <p className="text-sm text-muted-foreground">Allow others to see your location</p>
            </div>
          </Label>
          <Switch
            id="location-sharing"
            checked={locationSharingEnabled}
            onCheckedChange={setLocationSharingEnabled}
            data-testid="switch-location-sharing"
          />
        </div>

        {/* Show Exact Location Toggle */}
        <div className="flex items-center justify-between space-x-2">
          <Label htmlFor="exact-location" className="flex-1">
            <div>
              <p className="font-medium">Show Exact Location</p>
              <p className="text-sm text-muted-foreground">
                {showExactLocation ? "Exact location visible" : "Only general area visible"}
              </p>
            </div>
          </Label>
          <Switch
            id="exact-location"
            checked={showExactLocation}
            onCheckedChange={setShowExactLocation}
            disabled={!locationSharingEnabled}
            data-testid="switch-exact-location"
          />
        </div>

        {/* Location Sharing Radius */}
        <div className="space-y-2">
          <Label htmlFor="radius-slider">
            <div className="flex justify-between">
              <span className="font-medium">Location Sharing Radius</span>
              <span className="text-sm text-muted-foreground">
                {(locationSharingRadius / 1000).toFixed(1)} km
              </span>
            </div>
          </Label>
          <Slider
            id="radius-slider"
            min={1000}
            max={10000}
            step={500}
            value={[locationSharingRadius]}
            onValueChange={(value) => setLocationSharingRadius(value[0])}
            disabled={!locationSharingEnabled}
            data-testid="slider-location-radius"
          />
          <p className="text-xs text-muted-foreground">
            Users within this radius can see your location
          </p>
        </div>

        {/* Who Can Message */}
        <div className="space-y-2">
          <Label htmlFor="message-permissions">
            <p className="font-medium">Who can message you</p>
          </Label>
          <Select
            value={allowMessagesFrom}
            onValueChange={setAllowMessagesFrom}
          >
            <SelectTrigger id="message-permissions" data-testid="select-message-permissions">
              <SelectValue placeholder="Select who can message you" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="everyone" data-testid="option-everyone">Everyone</SelectItem>
              <SelectItem value="connections" data-testid="option-connections">Connections Only</SelectItem>
              <SelectItem value="none" data-testid="option-none">No One</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </CardContent>

      <CardFooter>
        <Button
          className="w-full rounded-full"
          onClick={handleSave}
          disabled={updateSettingsMutation.isPending}
          data-testid="button-save-privacy"
        >
          {updateSettingsMutation.isPending ? "Saving..." : "Save Settings"}
        </Button>
      </CardFooter>
    </Card>
  );
}
