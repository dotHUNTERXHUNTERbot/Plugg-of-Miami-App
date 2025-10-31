import { useState } from "react";
import { Home, Car, Calendar, Users } from "lucide-react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { useQuery } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";

interface Vehicle {
  id: string;
  name: string;
  image: string;
  pricePerDay: string;
  category: string;
}

export default function MobileBottomNav() {
  const [, setLocation] = useLocation();
  const [location] = useLocation();
  const [open, setOpen] = useState(false);
  const { isAuthenticated } = useAuth();

  const { data: vehicles } = useQuery<Vehicle[]>({
    queryKey: ["/api/vehicles"],
  });

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    section?.scrollIntoView({ behavior: "smooth" });
  };

  const handleBookVehicle = (vehicleId: string) => {
    setOpen(false);
    setLocation(`/booking?vehicle=${vehicleId}`);
  };

  const navItems = [
    { icon: Home, label: "Home", action: () => setLocation("/"), type: "route" },
    { icon: Car, label: "Fleet", action: () => scrollToSection("fleet"), type: "scroll" },
    ...(isAuthenticated ? [{ icon: Users, label: "Social", action: () => setLocation("/social"), type: "route" }] : []),
  ];

  // Show nav on home, social, and booking pages
  if (location !== "/" && location !== "/social" && !location.startsWith("/booking")) return null;

  // Sort vehicles by price (premium first) for booking slide
  const sortedVehicles = vehicles
    ? [...vehicles].sort((a, b) => parseFloat(b.pricePerDay) - parseFloat(a.pricePerDay))
    : [];

  return (
    <>
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-background border-t border-border shadow-lg" aria-label="Mobile navigation">
        <div className="flex items-center justify-around p-2">
          {navItems.map((item, index) => {
            const Icon = item.icon;
            
            return (
              <Button
                key={index}
                variant="ghost"
                onClick={item.action}
                className="flex-1 flex-col min-h-[44px] h-auto py-2"
                aria-label={item.label}
                data-testid={item.label === "Social" ? "button-social" : `nav-${item.label.toLowerCase()}`}
              >
                <Icon className="w-5 h-5 mb-1" aria-hidden="true" />
                <span className="text-xs">{item.label}</span>
              </Button>
            );
          })}
          
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                className="flex-1 flex-col min-h-[44px] h-auto py-2"
                aria-label="Book Now"
                data-testid="nav-book"
              >
                <Calendar className="w-5 h-5 mb-1" aria-hidden="true" />
                <span className="text-xs">Book</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="bottom" className="h-[85vh] rounded-t-3xl border-0">
              <SheetHeader className="mb-6">
                <SheetTitle className="text-2xl">Quick Booking</SheetTitle>
                <SheetDescription>
                  Choose your dream vehicle and start your reservation
                </SheetDescription>
              </SheetHeader>
              
              <div className="overflow-y-auto h-[calc(85vh-120px)] pb-6">
                <div className="grid grid-cols-1 gap-4">
                  {sortedVehicles.map((vehicle) => (
                    <button
                      key={vehicle.id}
                      onClick={() => handleBookVehicle(vehicle.id)}
                      className="flex gap-4 p-3 rounded-2xl bg-muted/30 hover-elevate active-elevate-2 transition-all text-left"
                      data-testid={`quick-book-${vehicle.id}`}
                    >
                      <img
                        src={vehicle.image}
                        alt={vehicle.name}
                        className="w-24 h-24 object-cover rounded-xl flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-bold text-base mb-1 truncate">{vehicle.name}</h3>
                        <p className="text-xs text-muted-foreground mb-2">{vehicle.category}</p>
                        <div className="flex items-center gap-2">
                          <span className="text-xl font-bold text-primary">
                            ${vehicle.pricePerDay}
                          </span>
                          <span className="text-xs text-muted-foreground">/day</span>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </nav>
    </>
  );
}
