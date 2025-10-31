import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield, Headphones, CheckCircle, Truck, Car, Crown, Zap, MapPin, Users, MessageCircle, Heart } from "lucide-react";
import logoImage from "@assets/IMG_20251030_112532_1761837936172.jpg";
import heroImage from "@assets/generated_images/Miami_luxury_car_hero_c9fe0b62.png";

export default function Landing() {
  const handleLogin = () => {
    window.location.href = "/api/login";
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Hero Section with Background Image */}
      <div className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img 
            src={heroImage} 
            alt="Luxury vehicle in Miami" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/50 to-black/70" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 w-full py-20 text-center">
          {/* Logo */}
          <div className="flex items-center justify-center gap-3 mb-8">
            <img src={logoImage} alt="Plugg of Miami" className="h-20 w-auto rounded-lg shadow-lg" />
            <div className="flex flex-col leading-tight text-left">
              <div className="text-3xl font-bold" style={{ color: '#F5A623' }}>PLUGG</div>
              <div className="text-xs font-semibold tracking-widest text-white/90">OF MIAMI</div>
            </div>
          </div>

          {/* Hero Headline */}
          <div className="space-y-4 mb-8">
            <Badge 
              className="mb-2 px-4 py-1.5 text-sm font-semibold border-0"
              style={{ backgroundColor: '#F5A623', color: 'black' }}
            >
              Miami's Premier Luxury Fleet
            </Badge>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight tracking-tight text-white drop-shadow-2xl">
              Drive the
              <span className="block mt-2" style={{ color: '#F5A623' }}>
                Dream
              </span>
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto font-light">
              Experience Miami in style with exotic cars, luxury SUVs, and exclusive social features
            </p>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap items-center justify-center gap-6 mb-10 text-white/90 text-sm">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-5 h-5" style={{ color: '#20D4C4' }} />
              <span>Free Delivery</span>
            </div>
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5" style={{ color: '#20D4C4' }} />
              <span>Fully Insured</span>
            </div>
            <div className="flex items-center gap-2">
              <Headphones className="w-5 h-5" style={{ color: '#20D4C4' }} />
              <span>24/7 Support</span>
            </div>
          </div>

          {/* CTA Button */}
          <div className="flex flex-col items-center justify-center gap-6 max-w-md mx-auto">
            <Button
              variant="default"
              size="lg"
              onClick={handleLogin}
              className="w-full text-lg px-12 min-h-[64px] rounded-full border-0 shadow-2xl text-black font-bold hover:scale-105 transition-transform duration-200"
              style={{ backgroundColor: '#F5A623' }}
              data-testid="button-login"
            >
              <Crown className="w-6 h-6 mr-3" />
              Sign In to Explore
            </Button>
            <p className="text-white/70 text-sm">
              New here? Create your account instantly
            </p>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-8 h-12 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
            <div className="w-1.5 h-3 bg-white/50 rounded-full" />
          </div>
        </div>
      </div>

      {/* Fleet Preview Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <Badge className="mb-4 px-4 py-1.5" style={{ backgroundColor: '#F5A623', color: 'black' }}>
              Premium Fleet
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              12 Exotic Vehicles
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              From Lamborghini Urus to Rolls Royce Cullinan, experience Miami's finest collection
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Vehicle Categories */}
            <Card className="p-8 text-center hover-elevate active-elevate-2 cursor-pointer transition-all">
              <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center" 
                   style={{ backgroundColor: '#F5A623' + '20' }}>
                <Crown className="w-8 h-8" style={{ color: '#F5A623' }} />
              </div>
              <h3 className="text-2xl font-bold mb-2">Exotic</h3>
              <p className="text-muted-foreground mb-4">Lamborghini, Ferrari, McLaren</p>
              <Badge variant="secondary" className="font-semibold">$800 - $1,200/day</Badge>
            </Card>

            <Card className="p-8 text-center hover-elevate active-elevate-2 cursor-pointer transition-all">
              <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center" 
                   style={{ backgroundColor: '#20D4C4' + '20' }}>
                <Car className="w-8 h-8" style={{ color: '#20D4C4' }} />
              </div>
              <h3 className="text-2xl font-bold mb-2">Luxury SUV</h3>
              <p className="text-muted-foreground mb-4">G-Wagon, Cullinan, Urus</p>
              <Badge variant="secondary" className="font-semibold">$750 - $1,000/day</Badge>
            </Card>

            <Card className="p-8 text-center hover-elevate active-elevate-2 cursor-pointer transition-all">
              <div className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center" 
                   style={{ backgroundColor: '#9333EA' + '20' }}>
                <Zap className="w-8 h-8 text-purple-600" />
              </div>
              <h3 className="text-2xl font-bold mb-2">Performance</h3>
              <p className="text-muted-foreground mb-4">Porsche, BMW, Mercedes</p>
              <Badge variant="secondary" className="font-semibold">$400 - $800/day</Badge>
            </Card>
          </div>
        </div>
      </section>

      {/* Social Features Section */}
      <section className="py-20 bg-card/30">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-12">
            <Badge className="mb-4 px-4 py-1.5" style={{ backgroundColor: '#20D4C4', color: 'black' }}>
              Social Network
            </Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Connect with Riders
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Join Miami's exclusive community of luxury vehicle enthusiasts
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="p-6 text-center">
              <div className="w-14 h-14 rounded-full mx-auto mb-4 flex items-center justify-center bg-primary/10">
                <MapPin className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-lg font-bold mb-2">Real-Time Map</h3>
              <p className="text-sm text-muted-foreground">
                Share your location and discover nearby riders
              </p>
            </Card>

            <Card className="p-6 text-center">
              <div className="w-14 h-14 rounded-full mx-auto mb-4 flex items-center justify-center bg-primary/10">
                <MessageCircle className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-lg font-bold mb-2">Instant Chat</h3>
              <p className="text-sm text-muted-foreground">
                Connect with other enthusiasts in real-time
              </p>
            </Card>

            <Card className="p-6 text-center">
              <div className="w-14 h-14 rounded-full mx-auto mb-4 flex items-center justify-center bg-primary/10">
                <Users className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-lg font-bold mb-2">Meetup Spots</h3>
              <p className="text-sm text-muted-foreground">
                Coordinate group drives and events
              </p>
            </Card>

            <Card className="p-6 text-center">
              <div className="w-14 h-14 rounded-full mx-auto mb-4 flex items-center justify-center bg-primary/10">
                <Heart className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-lg font-bold mb-2">Recommendations</h3>
              <p className="text-sm text-muted-foreground">
                Share favorite vehicles and experiences
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Why Choose Plugg of Miami
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Experience unmatched luxury and service in Miami's premier rental destination
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center" data-testid="feature-exotic">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 rounded-full flex items-center justify-center" 
                     style={{ backgroundColor: '#F5A623' + '20' }}>
                  <Car className="w-10 h-10" style={{ color: '#F5A623' }} />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3">12 Exotic Vehicles</h3>
              <p className="text-muted-foreground">
                From Lamborghini to Rolls Royce, experience the finest fleet in Miami
              </p>
            </div>

            <div className="text-center" data-testid="feature-support">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 rounded-full flex items-center justify-center" 
                     style={{ backgroundColor: '#20D4C4' + '20' }}>
                  <Headphones className="w-10 h-10" style={{ color: '#20D4C4' }} />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3">24/7 Concierge</h3>
              <p className="text-muted-foreground">
                Round-the-clock support for any assistance you need
              </p>
            </div>

            <div className="text-center" data-testid="feature-delivery">
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 rounded-full flex items-center justify-center bg-primary/10">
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
                <div className="w-20 h-20 rounded-full flex items-center justify-center bg-primary/10">
                  <Zap className="w-10 h-10 text-primary" />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3">Instant Booking</h3>
              <p className="text-muted-foreground">
                Sign in and reserve your dream vehicle in seconds
              </p>
            </div>
          </div>

          {/* Final CTA */}
          <div className="mt-20 text-center">
            <div className="max-w-3xl mx-auto p-12 rounded-3xl relative overflow-hidden"
                 style={{ 
                   background: 'linear-gradient(135deg, #6B46C1 0%, #9333EA 25%, #DB2777 50%, #DC2626 75%, #F97316 100%)'
                 }}>
              <div className="absolute inset-0 bg-black/30" />
              <div className="relative z-10">
                <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  Ready to Experience Luxury?
                </h2>
                <p className="text-lg text-white/90 mb-8 max-w-xl mx-auto">
                  Join thousands of satisfied customers who've discovered Miami in style
                </p>
                <Button
                  variant="default"
                  size="lg"
                  onClick={handleLogin}
                  className="min-h-[64px] px-16 rounded-full text-lg font-bold text-black shadow-2xl hover:scale-105 transition-transform duration-200"
                  style={{ backgroundColor: '#F5A623' }}
                  data-testid="button-get-started"
                >
                  <Crown className="w-6 h-6 mr-3" />
                  Get Started Now
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-card border-t py-12">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-8">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <img src={logoImage} alt="Plugg of Miami" className="h-12 w-auto rounded-lg" />
                <div className="flex flex-col leading-tight">
                  <div className="text-xl font-bold" style={{ color: '#F5A623' }}>PLUGG</div>
                  <div className="text-xs font-semibold tracking-wide text-muted-foreground">
                    OF MIAMI
                  </div>
                </div>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                Miami's premier luxury vehicle rental service with exclusive social networking features
              </p>
              <div className="flex gap-2">
                <Badge variant="secondary" className="text-xs">12 Vehicles</Badge>
                <Badge variant="secondary" className="text-xs">24/7 Support</Badge>
              </div>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-lg">Quick Links</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="hover:text-foreground transition-colors cursor-pointer">Fleet</li>
                <li className="hover:text-foreground transition-colors cursor-pointer">Pricing</li>
                <li className="hover:text-foreground transition-colors cursor-pointer">Social Features</li>
                <li className="hover:text-foreground transition-colors cursor-pointer">About</li>
                <li className="hover:text-foreground transition-colors cursor-pointer">Contact</li>
              </ul>
            </div>

            <div>
              <h4 className="font-semibold mb-4 text-lg">Contact Us</h4>
              <ul className="space-y-3 text-sm text-muted-foreground">
                <li className="flex items-center gap-2">
                  <Headphones className="w-4 h-4" />
                  <span>+1 (561) 873-6288</span>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="w-4 h-4" />
                  <span>Miami, Florida</span>
                </li>
                <li className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  <span>Available 24/7</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t text-center">
            <p className="text-sm text-muted-foreground">
              © {new Date().getFullYear()} Plugg of Miami. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
