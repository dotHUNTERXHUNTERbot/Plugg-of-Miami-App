import { useState } from "react";
import { useQuery, useMutation } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import type { Vehicle, Yacht, Jetski } from "@shared/schema";

export default function BookingPage() {
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [showSuccess, setShowSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    rentalType: "vehicle",
    vehicleId: "",
    yachtId: "",
    jetskiId: "",
    pickupDate: "",
    pickupTime: "",
    duration: "1",
    durationUnit: "days",
    additionalRequests: "",
  });

  const { data: vehicles } = useQuery<Vehicle[]>({
    queryKey: ["/api/vehicles"],
  });

  const { data: yachts } = useQuery<Yacht[]>({
    queryKey: ["/api/yachts"],
  });

  const { data: jetskis } = useQuery<Jetski[]>({
    queryKey: ["/api/jetskis"],
  });

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => {
      const updates: any = { [field]: value };
      
      if (field === "rentalType") {
        updates.durationUnit = value === "jetski" ? "hours" : "days";
      }
      
      return { ...prev, ...updates };
    });
  };

  const bookingMutation = useMutation({
    mutationFn: async () => {
      const selectedId =
        formData.rentalType === "vehicle"
          ? formData.vehicleId
          : formData.rentalType === "yacht"
          ? formData.yachtId
          : formData.jetskiId;

      if (!selectedId) {
        throw new Error("Please select a rental item");
      }

      const pickupDateTime = new Date(`${formData.pickupDate}T${formData.pickupTime}`);
      const returnDateTime = new Date(pickupDateTime);
      
      if (formData.durationUnit === "hours") {
        returnDateTime.setHours(returnDateTime.getHours() + parseInt(formData.duration));
      } else {
        returnDateTime.setDate(returnDateTime.getDate() + parseInt(formData.duration));
      }

      return apiRequest("POST", "/api/bookings", {
        rentalType: formData.rentalType,
        rentalItemId: selectedId,
        customerName: formData.fullName,
        customerEmail: formData.email,
        customerPhone: formData.phone,
        pickupDate: pickupDateTime.toISOString(),
        returnDate: returnDateTime.toISOString(),
        pickupLocation: "Miami, FL",
        additionalRequests: formData.additionalRequests || "",
        totalPrice: "0",
      });
    },
    onSuccess: () => {
      setShowSuccess(true);
      setTimeout(() => {
        queryClient.invalidateQueries({ queryKey: ["/api/bookings"] });
        setLocation("/vehicles");
      }, 2500);
    },
    onError: (error: Error) => {
      toast({
        title: "Booking Failed",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    bookingMutation.mutate();
  };

  return (
    <motion.div 
      className="min-h-screen pb-24 pt-20"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-card p-8 rounded-lg shadow-2xl text-center max-w-md mx-4"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", duration: 0.5 }}
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              >
                <CheckCircle2 className="w-20 h-20 mx-auto text-primary mb-4" />
              </motion.div>
              <motion.h2
                className="text-2xl font-bold text-primary mb-2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
              >
                Booking Confirmed!
              </motion.h2>
              <motion.p
                className="text-muted-foreground"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                We'll contact you within 24 hours to confirm your reservation.
              </motion.p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-2xl mx-auto px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
        <Card className="transition-all duration-300 hover:shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl" data-testid="heading-booking">
              Book Your Rental
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="fullName">Full Name *</Label>
                <Input
                  id="fullName"
                  type="text"
                  required
                  value={formData.fullName}
                  onChange={(e) => handleChange("fullName", e.target.value)}
                  data-testid="input-fullname"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="email">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  data-testid="input-email"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  type="tel"
                  required
                  value={formData.phone}
                  onChange={(e) => handleChange("phone", e.target.value)}
                  data-testid="input-phone"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="rentalType">Rental Type *</Label>
                <Select value={formData.rentalType} onValueChange={(value) => handleChange("rentalType", value)}>
                  <SelectTrigger data-testid="select-rental-type">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="vehicle">Vehicle</SelectItem>
                    <SelectItem value="yacht">Yacht</SelectItem>
                    <SelectItem value="jetski">Jetski</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              {formData.rentalType === "vehicle" && (
                <div className="space-y-2">
                  <Label htmlFor="vehicle">Select Vehicle *</Label>
                  <Select value={formData.vehicleId} onValueChange={(value) => handleChange("vehicleId", value)}>
                    <SelectTrigger data-testid="select-vehicle">
                      <SelectValue placeholder="Choose a vehicle" />
                    </SelectTrigger>
                    <SelectContent>
                      {vehicles?.map((vehicle) => (
                        <SelectItem key={vehicle.id} value={vehicle.id}>
                          {vehicle.name} - ${vehicle.pricePerDay}/day
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {formData.rentalType === "yacht" && (
                <div className="space-y-2">
                  <Label htmlFor="yacht">Select Yacht *</Label>
                  <Select value={formData.yachtId} onValueChange={(value) => handleChange("yachtId", value)}>
                    <SelectTrigger data-testid="select-yacht">
                      <SelectValue placeholder="Choose a yacht" />
                    </SelectTrigger>
                    <SelectContent>
                      {yachts?.map((yacht) => (
                        <SelectItem key={yacht.id} value={yacht.id}>
                          {yacht.name} - {yacht.size}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {formData.rentalType === "jetski" && (
                <div className="space-y-2">
                  <Label htmlFor="jetski">Select Jetski *</Label>
                  <Select value={formData.jetskiId} onValueChange={(value) => handleChange("jetskiId", value)}>
                    <SelectTrigger data-testid="select-jetski">
                      <SelectValue placeholder="Choose jetski rental" />
                    </SelectTrigger>
                    <SelectContent>
                      {jetskis?.map((jetski) => (
                        <SelectItem key={jetski.id} value={jetski.id}>
                          {jetski.name} - ${jetski.pricePerHour}/hour
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="pickupDate">Pickup Date *</Label>
                  <Input
                    id="pickupDate"
                    type="date"
                    required
                    value={formData.pickupDate}
                    onChange={(e) => handleChange("pickupDate", e.target.value)}
                    data-testid="input-pickup-date"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="pickupTime">Pickup Time *</Label>
                  <Input
                    id="pickupTime"
                    type="time"
                    required
                    value={formData.pickupTime}
                    onChange={(e) => handleChange("pickupTime", e.target.value)}
                    data-testid="input-pickup-time"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="duration">
                  Duration ({formData.durationUnit === "hours" ? "Hours" : "Days"}) *
                </Label>
                <Input
                  id="duration"
                  type="number"
                  min="1"
                  required
                  value={formData.duration}
                  onChange={(e) => handleChange("duration", e.target.value)}
                  data-testid="input-duration"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="additionalRequests">Additional Requests (Optional)</Label>
                <Textarea
                  id="additionalRequests"
                  rows={4}
                  value={formData.additionalRequests}
                  onChange={(e) => handleChange("additionalRequests", e.target.value)}
                  placeholder="Any special requests or questions..."
                  data-testid="textarea-requests"
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full rounded-full ripple-effect button-press"
                disabled={bookingMutation.isPending}
                data-testid="button-submit"
              >
                {bookingMutation.isPending ? "Submitting..." : "Submit Reservation"}
              </Button>

              <p className="text-xs text-muted-foreground text-center">
                We'll contact you within 24 hours to confirm your reservation
              </p>
            </form>
          </CardContent>
        </Card>
        </motion.div>
      </div>
    </motion.div>
  );
}
