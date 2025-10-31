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

      <div className="relative z-10 max-w-7xl mx-auto px-4 w-full pt-20 pb-12 text-center">
        <h1 className="text-4xl font-bold mb-4 leading-tight tracking-tight" 
            style={{ color: '#F5A623' }}
            data-testid="text-hero-title">
          Drive the Dream
        </h1>
        <p className="text-lg text-white mb-8 max-w-3xl mx-auto px-4" data-testid="text-hero-subtitle">
          Exotic Car & Yacht Rentals in Miami
        </p>
        
        <div className="flex flex-col items-center justify-center gap-3 px-4">
          <Button 
            variant="default" 
            size="lg" 
            className="w-full text-base px-8 min-h-[48px] rounded-full border-0 shadow-lg"
            onClick={scrollToFleet}
            data-testid="button-explore-fleet"
          >
            Explore Fleet
          </Button>
          <Button 
            variant="ghost" 
            size="lg" 
            className="w-full text-base px-8 min-h-[48px] rounded-full bg-white/15 backdrop-blur-md border-0 text-white hover:bg-white/25 shadow-none"
            data-testid="button-contact"
          >
            Contact Us
          </Button>
        </div>
      </div>
    </div>
  );
}
