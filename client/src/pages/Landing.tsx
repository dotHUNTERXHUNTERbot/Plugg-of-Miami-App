import { Button } from "@/components/ui/button";
import { Shield, Headphones, CheckCircle, Truck, Car, Crown, Zap } from "lucide-react";
import logoImage from "@assets/IMG_20251030_112532_1761837936172.jpg";

export default function Landing() {
  const handleLogin = () => {
    window.location.href = "/api/login";
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Hero Section */}
      <div className="relative min-h-screen flex items-center justify-center">
        <div
          className="absolute inset-0"
          style={{
            background: 'linear-gradient(180deg, #6B46C1 0%, #9333EA 25%, #DB2777 50%, #DC2626 75%, #F97316 100%)',
          }}
        >
          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 w-full pt-20 pb-12 text-center">
          {/* Logo */}
          <div className="flex items-center justify-center gap-2 mb-8">
            <img src={logoImage} alt="Plugg of Miami" className="h-16 w-auto" />
            <div className="flex flex-col leading-tight text-left">
              <div className="text-2xl font-bold" style={{ color: '#F5A623' }}>PLUGG</div>
              <div className="text-xs font-semibold tracking-wide text-white/80">OF MIAMI</div>
            </div>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight tracking-tight text-white">
            Drive the Dream
          </h1>
          <p className="text-xl md:text-2xl text-white mb-4 max-w-3xl mx-auto">
            Exotic Car & Yacht Rentals in Miami
          </p>
          <p className="text-base md:text-lg text-white/80 mb-12 max-w-2xl mx-auto">
            Experience luxury like never before. From Lamborghinis to Rolls Royces, 
            your perfect Miami adventure awaits.
          </p>

          <div className="flex flex-col items-center justify-center gap-4 max-w-md mx-auto">
            <Button
              variant="default"
              size="lg"
              onClick={handleLogin}
              className="w-full text-base px-8 min-h-[56px] rounded-full border-0 shadow-lg"
              data-testid="button-login"
            >
              <Crown className="w-5 h-5 mr-2" />
              Sign In to Book
            </Button>
            <div className="flex items-center gap-4 text-white/80 text-sm">
              <div className="flex items-center gap-1">
                <CheckCircle className="w-4 h-4" />
                <span>Free Delivery</span>
              </div>
              <div className="flex items-center gap-1">
                <Shield className="w-4 h-4" />
                <span>Fully Insured</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose Plugg of Miami
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Experience unmatched luxury and service in Miami's premier rental destination
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center" data-testid="feature-exotic">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
                  <Car className="w-10 h-10 text-primary" />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3">12 Exotic Vehicles</h3>
              <p className="text-muted-foreground">
                From Lamborghini to Rolls Royce, experience the finest fleet in Miami
              </p>
            </div>

            <div className="text-center" data-testid="feature-support">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
                  <Headphones className="w-10 h-10 text-primary" />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3">24/7 Concierge</h3>
              <p className="text-muted-foreground">
                Round-the-clock support for any assistance you need
              </p>
            </div>

            <div className="text-center" data-testid="feature-delivery">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
                  <Truck className="w-10 h-10 text-primary" />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3">Free Delivery</h3>
              <p className="text-muted-foreground">
                We'll bring your vehicle to your hotel, airport, or preferred location
              </p>
            </div>

            <div className="text-center" data-testid="feature-instant">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
                  <Zap className="w-10 h-10 text-primary" />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3">Instant Booking</h3>
              <p className="text-muted-foreground">
                Sign in and reserve your dream vehicle in seconds
              </p>
            </div>
          </div>

          {/* CTA Section */}
          <div className="mt-16 text-center">
            <Button
              variant="default"
              size="lg"
              onClick={handleLogin}
              className="min-h-[56px] px-12 rounded-full text-lg"
              data-testid="button-get-started"
            >
              Get Started
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <img src={logoImage} alt="Plugg of Miami" className="h-10 w-auto" />
                <div className="flex flex-col leading-tight">
                  <div className="text-lg font-bold text-primary">PLUGG</div>
                  <div className="text-[10px] font-semibold tracking-wide text-muted-foreground">
                    OF MIAMI
                  </div>
                </div>
              </div>
              <p className="text-sm text-muted-foreground">
                Miami's premier luxury vehicle rental service
              </p>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Fleet</li>
                <li>Pricing</li>
                <li>About</li>
                <li>Contact</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>Phone: +1 (561) 873-6288</li>
                <li>Miami, Florida</li>
                <li>Available 24/7</li>
              </ul>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} Plugg of Miami. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
