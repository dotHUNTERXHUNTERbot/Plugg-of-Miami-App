import { useState } from "react";
import { useLocation } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowLeft } from "lucide-react";

interface Vehicle {
  id: string;
  name: string;
  image: string;
  pricePerDay: string;
}

export default function Booking() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  
  // Get vehicle ID from URL
  const vehicleId = new URLSearchParams(window.location.search).get("vehicle");

  // Smart defaults: tomorrow for pickup, +3 days for return
  const getSmartDefaults = () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const returnDate = new Date();
    returnDate.setDate(returnDate.getDate() + 4);
    
    return {
      pickupDate: tomorrow.toISOString().split('T')[0],
      returnDate: returnDate.toISOString().split('T')[0],
    };
  };

  const smartDefaults = getSmartDefaults();
  
  const [formData, setFormData] = useState({
    customerName: "",
    customerEmail: "",
    customerPhone: "",
    pickupDate: smartDefaults.pickupDate,
    pickupTime: "10:00",
    returnDate: smartDefaults.returnDate,
    returnTime: "10:00",
    pickupLocation: "Miami International Airport",
    additionalRequests: "",
  });

  // Fetch vehicle details
  const { data: vehicle, isLoading: vehicleLoading } = useQuery<Vehicle>({
    queryKey: ["/api/vehicles", vehicleId],
    queryFn: async () => {
      if (!vehicleId) throw new Error("No vehicle ID provided");
      const response = await fetch(`/api/vehicles/${vehicleId}`);
      if (!response.ok) throw new Error("Failed to fetch vehicle");
      return response.json();
    },
    enabled: !!vehicleId,
  });

  // Booking mutation
  const bookingMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      if (!vehicleId) throw new Error("No vehicle selected");
      
      const pickupDateTime = `${data.pickupDate}T${data.pickupTime}:00`;
      const returnDateTime = `${data.returnDate}T${data.returnTime}:00`;
      
      // Calculate total price
      const days = Math.ceil(
        (new Date(returnDateTime).getTime() - new Date(pickupDateTime).getTime()) / 
        (1000 * 60 * 60 * 24)
      );
      const totalPrice = (parseFloat(vehicle?.pricePerDay || "0") * days).toFixed(2);

      return apiRequest("POST", "/api/bookings", {
        vehicleId,
        customerName: data.customerName,
        customerEmail: data.customerEmail,
        customerPhone: data.customerPhone,
        pickupDate: pickupDateTime,
        returnDate: returnDateTime,
        pickupLocation: data.pickupLocation,
        additionalRequests: data.additionalRequests,
        totalPrice,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/bookings"] });
      toast({
        title: "Booking Submitted!",
        description: "We'll contact you shortly to confirm your reservation.",
      });
      setTimeout(() => setLocation("/"), 2000);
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
    
    // Basic validation
    if (!formData.pickupDate || !formData.returnDate) {
      toast({
        title: "Missing Dates",
        description: "Please select pickup and return dates",
        variant: "destructive",
      });
      return;
    }
    
    if (new Date(formData.returnDate) <= new Date(formData.pickupDate)) {
      toast({
        title: "Invalid Dates",
        description: "Return date must be after pickup date",
        variant: "destructive",
      });
      return;
    }

    bookingMutation.mutate(formData);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Calculate rental duration and total price
  const calculatePrice = () => {
    if (!formData.pickupDate || !formData.returnDate || !vehicle) {
      return { days: 0, total: 0 };
    }
    
    const pickupDateTime = new Date(`${formData.pickupDate}T${formData.pickupTime}:00`);
    const returnDateTime = new Date(`${formData.returnDate}T${formData.returnTime}:00`);
    
    const days = Math.max(1, Math.ceil(
      (returnDateTime.getTime() - pickupDateTime.getTime()) / (1000 * 60 * 60 * 24)
    ));
    
    const dailyRate = parseFloat(vehicle.pricePerDay || "0");
    const total = dailyRate * days;
    
    return { days, total };
  };

  const priceInfo = calculatePrice();

  const commonLocations = [
    "Miami International Airport",
    "Fort Lauderdale Airport",
    "South Beach",
    "Brickell",
    "Downtown Miami",
    "Miami Beach",
    "Wynwood",
    "Coral Gables",
  ];

  if (vehicleLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-12 h-12 border-4 border-primary border-t-transparent rounded-full" />
      </div>
    );
  }

  if (!vehicle) {
    return (
      <div className="min-h-screen">
        <Header />
        <div className="max-w-2xl mx-auto px-4 py-20 text-center">
          <h1 className="text-3xl font-bold mb-4">Vehicle Not Found</h1>
          <Button onClick={() => setLocation("/")} data-testid="button-back-home">
            Return Home
          </Button>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <div className="max-w-4xl mx-auto px-4 py-16">
        <Button
          variant="ghost"
          onClick={() => setLocation("/")}
          className="mb-6 min-h-[44px] rounded-full border-0"
          data-testid="button-back"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Fleet
        </Button>

        <div className="grid grid-cols-1 gap-6 mb-8">
          <div>
            <img
              src={vehicle.image}
              alt={vehicle.name}
              className="w-full rounded-lg"
              data-testid="img-vehicle"
            />
          </div>
          <div className="flex flex-col justify-center">
            <h1 className="text-2xl font-bold mb-4" data-testid="text-vehicle-name">
              {vehicle.name}
            </h1>
            <p className="text-2xl font-bold text-primary mb-2" data-testid="text-price">
              ${vehicle.pricePerDay}<span className="text-lg text-muted-foreground">/day</span>
            </p>
          </div>
        </div>

        <Card className="p-4">
          <h2 className="text-xl font-bold mb-4" data-testid="text-form-title">
            Reservation Details
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 gap-4">
              <div>
                <label htmlFor="customerName" className="block text-sm font-medium mb-2">
                  Full Name *
                </label>
                <Input
                  id="customerName"
                  name="customerName"
                  value={formData.customerName}
                  onChange={handleChange}
                  required
                  data-testid="input-name"
                />
              </div>

              <div>
                <label htmlFor="customerEmail" className="block text-sm font-medium mb-2">
                  Email *
                </label>
                <Input
                  id="customerEmail"
                  name="customerEmail"
                  type="email"
                  value={formData.customerEmail}
                  onChange={handleChange}
                  required
                  data-testid="input-email"
                />
              </div>

              <div>
                <label htmlFor="customerPhone" className="block text-sm font-medium mb-2">
                  Phone Number *
                </label>
                <Input
                  id="customerPhone"
                  name="customerPhone"
                  type="tel"
                  value={formData.customerPhone}
                  onChange={handleChange}
                  required
                  data-testid="input-phone"
                />
              </div>

              <div>
                <label htmlFor="pickupLocation" className="block text-sm font-medium mb-2">
                  Pickup Location *
                </label>
                <Input
                  id="pickupLocation"
                  name="pickupLocation"
                  placeholder="Hotel, Airport, or Address"
                  value={formData.pickupLocation}
                  onChange={handleChange}
                  list="locations"
                  required
                  data-testid="input-location"
                />
                <datalist id="locations">
                  {commonLocations.map((loc) => (
                    <option key={loc} value={loc} />
                  ))}
                </datalist>
              </div>

              <div>
                <label htmlFor="pickupDate" className="block text-sm font-medium mb-2">
                  Pickup Date *
                </label>
                <Input
                  id="pickupDate"
                  name="pickupDate"
                  type="date"
                  value={formData.pickupDate}
                  onChange={handleChange}
                  min={new Date().toISOString().split("T")[0]}
                  required
                  data-testid="input-pickup-date"
                />
              </div>

              <div>
                <label htmlFor="pickupTime" className="block text-sm font-medium mb-2">
                  Pickup Time *
                </label>
                <Input
                  id="pickupTime"
                  name="pickupTime"
                  type="time"
                  value={formData.pickupTime}
                  onChange={handleChange}
                  required
                  data-testid="input-pickup-time"
                />
              </div>

              <div>
                <label htmlFor="returnDate" className="block text-sm font-medium mb-2">
                  Return Date *
                </label>
                <Input
                  id="returnDate"
                  name="returnDate"
                  type="date"
                  value={formData.returnDate}
                  onChange={handleChange}
                  min={formData.pickupDate || new Date().toISOString().split("T")[0]}
                  required
                  data-testid="input-return-date"
                />
              </div>

              <div>
                <label htmlFor="returnTime" className="block text-sm font-medium mb-2">
                  Return Time *
                </label>
                <Input
                  id="returnTime"
                  name="returnTime"
                  type="time"
                  value={formData.returnTime}
                  onChange={handleChange}
                  required
                  data-testid="input-return-time"
                />
              </div>
            </div>

            {/* Real-time Price Calculator */}
            {priceInfo.days > 0 && (
              <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg p-4 space-y-2" data-testid="price-calculator">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Rental Duration</span>
                  <span className="font-semibold">{priceInfo.days} {priceInfo.days === 1 ? 'day' : 'days'}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-muted-foreground">Daily Rate</span>
                  <span className="font-semibold">${vehicle.pricePerDay}</span>
                </div>
                <div className="border-t border-primary/20 pt-2 mt-2">
                  <div className="flex justify-between items-center">
                    <span className="font-bold">Estimated Total</span>
                    <span className="text-2xl font-bold text-primary" data-testid="text-total-price">
                      ${priceInfo.total.toLocaleString()}
                    </span>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  *Final price confirmed upon reservation approval
                </p>
              </div>
            )}

            <div>
              <label htmlFor="additionalRequests" className="block text-sm font-medium mb-2">
                Additional Requests (Optional)
              </label>
              <Textarea
                id="additionalRequests"
                name="additionalRequests"
                value={formData.additionalRequests}
                onChange={handleChange}
                rows={4}
                placeholder="Any special requests or questions..."
                data-testid="textarea-requests"
              />
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full text-base min-h-[52px] rounded-full border-0 shadow-lg"
              disabled={bookingMutation.isPending}
              data-testid="button-submit"
            >
              {bookingMutation.isPending ? "Submitting..." : "Submit Reservation"}
            </Button>

            <p className="text-xs text-muted-foreground text-center px-2">
              We'll contact you within 24 hours to confirm your reservation and collect payment
            </p>
          </form>
        </Card>
      </div>
      <Footer />
    </div>
  );
}
