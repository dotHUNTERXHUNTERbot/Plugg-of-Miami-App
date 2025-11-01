import { useState, useMemo } from "react";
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
import { CheckCircle2, Calendar, DollarSign } from "lucide-react";
import type { Vehicle, Yacht, Jetski } from "@shared/schema";

export default function BookingPage() {
  const { toast } = useToast();
  const [, setLocation] = useLocation();
  const [showSuccess, setShowSuccess] = useState(false);
  const [bookedDetails, setBookedDetails] = useState<{ rentalName: string; price: string; duration: string; pickupDate?: string; pickupTime?: string } | null>(null);
  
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

  // Calculate total price based on selected rental and duration
  const calculatedPrice = useMemo(() => {
    const duration = parseInt(formData.duration) || 0;
    
    if (formData.rentalType === "vehicle" && formData.vehicleId) {
      const vehicle = vehicles?.find(v => v.id === formData.vehicleId);
      if (vehicle) {
        return parseFloat(vehicle.pricePerDay) * duration;
      }
    } else if (formData.rentalType === "yacht" && formData.yachtId) {
      const yacht = yachts?.find(y => y.id === formData.yachtId);
      if (yacht) {
        // Yachts are booked per day, using 4-hour rate as daily base price
        // Duration for yachts is in days
        return parseFloat(yacht.price4Hours) * duration;
      }
    } else if (formData.rentalType === "jetski" && formData.jetskiId) {
      const jetski = jetskis?.find(j => j.id === formData.jetskiId);
      if (jetski) {
        // Jetskis are hourly rentals
        return parseFloat(jetski.pricePerHour) * duration;
      }
    }
    
    return 0;
  }, [formData.rentalType, formData.vehicleId, formData.yachtId, formData.jetskiId, formData.duration, vehicles, yachts, jetskis]);

  const handleChange = (field: string, value: string) => {
    setFormData((prev) => {
      const updates: any = { [field]: value };
      
      if (field === "rentalType") {
        updates.durationUnit = value === "jetski" ? "hours" : "days";
        // Reset selection when changing rental type
        updates.vehicleId = "";
        updates.yachtId = "";
        updates.jetskiId = "";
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
        totalPrice: calculatedPrice.toFixed(2),
      });
    },
    onSuccess: () => {
      // Capture booking details for success modal
      let rentalName = "";
      if (formData.rentalType === "vehicle" && formData.vehicleId) {
        rentalName = vehicles?.find(v => v.id === formData.vehicleId)?.name || "Vehicle";
      } else if (formData.rentalType === "yacht" && formData.yachtId) {
        rentalName = yachts?.find(y => y.id === formData.yachtId)?.name || "Yacht";
      } else if (formData.rentalType === "jetski" && formData.jetskiId) {
        rentalName = jetskis?.find(j => j.id === formData.jetskiId)?.name || "Jetski";
      }
      
      const pickupDateTime = new Date(`${formData.pickupDate}T${formData.pickupTime}`);
      
      setBookedDetails({
        rentalName,
        price: calculatedPrice.toFixed(2),
        duration: `${formData.duration} ${formData.durationUnit}`,
        pickupDate: pickupDateTime.toLocaleDateString(),
        pickupTime: pickupDateTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      });
      setShowSuccess(true);
      setTimeout(() => {
        queryClient.invalidateQueries({ queryKey: ["/api/bookings"] });
        setLocation("/vehicles");
      }, 3500);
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
        {showSuccess && bookedDetails && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="bg-card p-8 rounded-lg shadow-2xl text-center max-w-md mx-4 border-2 border-primary/20"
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
              <motion.div
                className="bg-gradient-to-r from-primary/5 via-secondary/5 to-primary/5 p-4 rounded-lg mt-4 mb-4 space-y-2"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
              >
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Rental:</span>
                  <span className="font-semibold">{bookedDetails.rentalName}</span>
                </div>
                {bookedDetails.pickupDate && (
                  <div className="flex justify-between items-center">
                    <span className="text-sm text-muted-foreground">Pickup:</span>
                    <span className="font-semibold">{bookedDetails.pickupDate} at {bookedDetails.pickupTime}</span>
                  </div>
                )}
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Duration:</span>
                  <span className="font-semibold">{bookedDetails.duration}</span>
                </div>
                <div className="flex justify-between items-center pt-2 border-t">
                  <span className="text-sm text-muted-foreground">Est. Total:</span>
                  <span className="text-xl font-bold text-primary">${bookedDetails.price}</span>
                </div>
              </motion.div>
              <motion.p
                className="text-sm text-muted-foreground"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
              >
                We'll contact you within 24 hours to confirm your reservation. A confirmation email has been sent to {formData.email}.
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
                  autoComplete="name"
                  placeholder="John Doe"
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
                  autoComplete="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  data-testid="input-email"
                />
                <p className="text-xs text-muted-foreground">We'll send your confirmation here</p>
              </div>

              <div className="space-y-2">
                <Label htmlFor="phone">Phone Number *</Label>
                <Input
                  id="phone"
                  type="tel"
                  required
                  autoComplete="tel"
                  placeholder="(555) 123-4567"
                  pattern="[\d\s\(\)\-\+]+"
                  value={formData.phone}
                  onChange={(e) => handleChange("phone", e.target.value)}
                  data-testid="input-phone"
                />
                <p className="text-xs text-muted-foreground">For booking confirmation and updates</p>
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
                    min={new Date().toISOString().split('T')[0]}
                    value={formData.pickupDate}
                    onChange={(e) => handleChange("pickupDate", e.target.value)}
                    data-testid="input-pickup-date"
                  />
                  <p className="text-xs text-muted-foreground">Select today or a future date</p>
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

              {calculatedPrice > 0 && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-gradient-to-r from-primary/10 via-secondary/10 to-primary/10 p-6 rounded-lg border-2 border-primary/20"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <DollarSign className="w-5 h-5 text-secondary" />
                      <span className="text-lg font-semibold text-foreground">Estimated Total:</span>
                    </div>
                    <span className="text-3xl font-bold text-primary" data-testid="text-total-price">
                      ${calculatedPrice.toFixed(2)}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground mt-2">
                    * Final price may vary based on additional services and requirements
                  </p>
                </motion.div>
              )}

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
