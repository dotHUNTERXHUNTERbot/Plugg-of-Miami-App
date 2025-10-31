import { useState } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { MessageCircle } from "lucide-react";

interface VehicleCardProps {
  id: string;
  name: string;
  image: string;
  price: number;
  deposit: number;
}

export default function VehicleCard({
  id,
  name,
  image,
  price,
  deposit,
}: VehicleCardProps) {
  const [, setLocation] = useLocation();
  const [showQuotes, setShowQuotes] = useState(false);
  
  const handleReserve = () => {
    setLocation(`/booking?vehicle=${id}`);
  };

  const handleWhatsApp = () => {
    const message = encodeURIComponent(`Hi! I'm interested in the ${name} ($${price}/day)`);
    window.open(`https://wa.me/15618736288?text=${message}`, '_blank');
  };

  const quotes = [
    { days: 1, total: price },
    { days: 3, total: price * 3 },
    { days: 7, total: price * 7 },
  ];

  return (
    <div className="bg-background rounded-lg overflow-hidden hover-elevate active-elevate-2 transition-all duration-300 group border-0" data-testid={`card-vehicle-${id}`}>
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={image}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          data-testid={`img-vehicle-${id}`}
        />
        <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-md px-4 py-2 rounded-full">
          <div className="text-xl font-bold text-primary" data-testid={`text-price-${id}`}>
            ${price}<span className="text-sm text-white/90">/day</span>
          </div>
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="text-xl font-bold mb-1" data-testid={`text-vehicle-name-${id}`}>
          {name}
        </h3>
        <p className="text-xs text-muted-foreground font-medium mb-3" data-testid={`text-deposit-${id}`}>
          ${deposit} security deposit
        </p>

        {showQuotes ? (
          <div className="mb-3 bg-muted/30 rounded-lg p-3 space-y-2">
            {quotes.map((quote) => (
              <div key={quote.days} className="flex justify-between text-sm">
                <span className="text-muted-foreground">{quote.days} {quote.days === 1 ? 'day' : 'days'}</span>
                <span className="font-bold">${quote.total}</span>
              </div>
            ))}
            <button
              onClick={() => setShowQuotes(false)}
              className="text-xs text-primary mt-1 hover:underline"
            >
              Hide prices
            </button>
          </div>
        ) : (
          <button
            onClick={() => setShowQuotes(true)}
            className="text-xs text-primary mb-3 hover:underline"
            data-testid={`button-quick-quote-${id}`}
          >
            Quick quote (1, 3, 7 days)
          </button>
        )}

        <div className="flex gap-2">
          <Button 
            variant="default"
            size="lg"
            className="flex-1 rounded-full border-0 shadow-none" 
            onClick={handleReserve} 
            data-testid={`button-reserve-${id}`}
          >
            Reserve
          </Button>
          <Button 
            variant="ghost"
            size="lg"
            className="rounded-full border-0 shadow-none px-4" 
            onClick={handleWhatsApp} 
            data-testid={`button-whatsapp-${id}`}
            aria-label="Contact via WhatsApp"
          >
            <MessageCircle className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </div>
  );
}
