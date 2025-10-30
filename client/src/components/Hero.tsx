import { Button } from "@/components/ui/button";
import heroImage from "@assets/generated_images/Miami_luxury_car_hero_c9fe0b62.png";

export default function Hero() {
  const scrollToFleet = () => {
    const fleetSection = document.getElementById("fleet");
    fleetSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center" data-testid="hero-section">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${heroImage})`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8 w-full pt-20 text-center">
        <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-6 leading-tight tracking-tight" data-testid="text-hero-title">
          Drive the Dream
        </h1>
        <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto" data-testid="text-hero-subtitle">
          Experience Miami in ultimate luxury with our premium fleet
        </p>
        
        <div className="flex flex-wrap items-center justify-center gap-4">
          <Button 
            variant="default" 
            size="lg" 
            className="text-lg px-8"
            onClick={scrollToFleet}
            data-testid="button-explore-fleet"
          >
            Explore Fleet
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="text-lg px-8 bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
            data-testid="button-contact"
          >
            Contact Us
          </Button>
        </div>
      </div>
    </div>
  );
}
