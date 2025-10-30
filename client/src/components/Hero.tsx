import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Calendar, MapPin, Car } from "lucide-react";
import heroImage from "@assets/generated_images/Miami_luxury_car_hero_c9fe0b62.png";

export default function Hero() {
  const [pickupDate, setPickupDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [category, setCategory] = useState("");

  const handleSearch = () => {
    console.log("Search triggered", { pickupDate, returnDate, category });
  };

  return (
    <div className="relative min-h-screen flex items-center justify-center" data-testid="hero-section">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${heroImage})`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/50 to-black/70" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-6 lg:px-8 w-full pt-20">
        <div className="text-center mb-12">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight" data-testid="text-hero-title">
            Premium Vehicle Rentals in Miami
          </h1>
          <p className="text-xl md:text-2xl text-white/90 mb-2" data-testid="text-hero-subtitle">
            Explore Miami in Style - SUVs, Luxury Cars, Exotics
          </p>
        </div>

        <Card className="max-w-4xl mx-auto p-6 md:p-8 bg-background/95 backdrop-blur-lg" data-testid="card-booking-widget">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
            <div>
              <label className="text-sm font-medium mb-2 block" htmlFor="pickup-date">
                <Calendar className="w-4 h-4 inline mr-2" />
                Pickup Date
              </label>
              <input
                id="pickup-date"
                type="date"
                value={pickupDate}
                onChange={(e) => setPickupDate(e.target.value)}
                className="w-full px-4 py-2 border rounded-md bg-background"
                data-testid="input-pickup-date"
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block" htmlFor="return-date">
                <Calendar className="w-4 h-4 inline mr-2" />
                Return Date
              </label>
              <input
                id="return-date"
                type="date"
                value={returnDate}
                onChange={(e) => setReturnDate(e.target.value)}
                className="w-full px-4 py-2 border rounded-md bg-background"
                data-testid="input-return-date"
              />
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block" htmlFor="category">
                <Car className="w-4 h-4 inline mr-2" />
                Vehicle Category
              </label>
              <select
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-2 border rounded-md bg-background"
                data-testid="select-category"
              >
                <option value="">All Categories</option>
                <option value="economy">Economy</option>
                <option value="suv">SUV</option>
                <option value="luxury">Luxury</option>
                <option value="exotic">Exotic</option>
              </select>
            </div>
          </div>

          <Button variant="default" size="lg" className="w-full text-lg" onClick={handleSearch} data-testid="button-search-vehicles">
            Search Vehicles
          </Button>

          <div className="flex flex-wrap items-center justify-center gap-6 mt-6 text-sm text-muted-foreground" data-testid="text-trust-indicators">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              Free delivery
            </div>
            <div>•</div>
            <div>24/7 support</div>
            <div>•</div>
            <div>Instant confirmation</div>
          </div>
        </Card>
      </div>
    </div>
  );
}
