import { Button } from "@/components/ui/button";

export default function Hero() {
  const scrollToFleet = () => {
    const fleetSection = document.getElementById("fleet");
    fleetSection?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center" data-testid="hero-section">
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(180deg, #6B46C1 0%, #9333EA 25%, #DB2777 50%, #DC2626 75%, #F97316 100%)',
        }}
      >
        <div className="absolute inset-0 bg-black/40" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8 w-full pt-20 pb-12 md:pb-0 text-center">
        <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold mb-4 md:mb-6 leading-tight tracking-tight" 
            style={{ color: '#F5A623' }}
            data-testid="text-hero-title">
          Drive the Dream
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl text-white mb-8 md:mb-12 max-w-3xl mx-auto px-4" data-testid="text-hero-subtitle">
          Exotic Car & Yacht Rentals in Miami
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 md:gap-4 px-4">
          <Button 
            variant="default" 
            size="lg" 
            className="w-full sm:w-auto text-base md:text-lg px-8 min-h-[48px]"
            onClick={scrollToFleet}
            data-testid="button-explore-fleet"
          >
            Explore Fleet
          </Button>
          <Button 
            variant="outline" 
            size="lg" 
            className="w-full sm:w-auto text-base md:text-lg px-8 min-h-[48px] bg-white/10 backdrop-blur-sm border-white/30 text-white hover:bg-white/20"
            data-testid="button-contact"
          >
            Contact Us
          </Button>
        </div>
      </div>
    </div>
  );
}
