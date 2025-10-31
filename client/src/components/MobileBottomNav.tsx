import { Home, Car, MessageCircle, Menu } from "lucide-react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";

export default function MobileBottomNav() {
  const [location] = useLocation();

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    section?.scrollIntoView({ behavior: "smooth" });
  };

  const handleWhatsApp = () => {
    window.open("https://wa.me/15618736288?text=Hi!%20I'm%20interested%20in%20renting%20a%20luxury%20vehicle", '_blank');
  };

  const handleSMS = () => {
    window.open("sms:+15618736288?body=Hi!%20I'm%20interested%20in%20your%20luxury%20rentals", '_blank');
  };

  const navItems = [
    { icon: Home, label: "Home", action: () => window.scrollTo({ top: 0, behavior: "smooth" }) },
    { icon: Car, label: "Fleet", action: () => scrollToSection("fleet") },
    { icon: MessageCircle, label: "WhatsApp", action: handleWhatsApp },
    { icon: Menu, label: "Menu", action: () => scrollToSection("footer") },
  ];

  if (location !== "/") return null;

  return (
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
              data-testid={`nav-${item.label.toLowerCase()}`}
            >
              <Icon className="w-5 h-5 mb-1" aria-hidden="true" />
              <span className="text-xs">{item.label}</span>
            </Button>
          );
        })}
      </div>
    </nav>
  );
}
