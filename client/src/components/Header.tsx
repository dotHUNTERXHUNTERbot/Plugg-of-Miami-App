import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Phone, Menu, X } from "lucide-react";
import logoImage from "@assets/IMG_20251030_112532_1761837936172.jpg";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-background/95 backdrop-blur-md border-b" : "bg-transparent"
      }`}
      data-testid="header"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-4">
          <Link href="/">
            <div className="flex items-center gap-2 md:gap-3 cursor-pointer" data-testid="link-logo">
              <img src={logoImage} alt="Pluggo of Miami" className="h-10 md:h-12 w-auto" />
              <div className="flex flex-col leading-tight">
                <div className="text-lg md:text-xl font-bold text-primary">PLUGGO</div>
                <div className={`text-[10px] md:text-xs font-semibold tracking-wide ${isScrolled ? "text-muted-foreground" : "text-white/80"}`}>
                  OF MIAMI
                </div>
              </div>
            </div>
          </Link>

          <nav className="hidden md:flex items-center gap-8">
            <Link href="/" data-testid="link-fleet">
              <span className={`font-medium cursor-pointer hover:text-primary transition-colors ${isScrolled ? "text-foreground" : "text-white"}`}>
                Fleet
              </span>
            </Link>
            <Link href="/" data-testid="link-pricing">
              <span className={`font-medium cursor-pointer hover:text-primary transition-colors ${isScrolled ? "text-foreground" : "text-white"}`}>
                Pricing
              </span>
            </Link>
            <Link href="/" data-testid="link-about">
              <span className={`font-medium cursor-pointer hover:text-primary transition-colors ${isScrolled ? "text-foreground" : "text-white"}`}>
                About
              </span>
            </Link>
            <Link href="/" data-testid="link-contact">
              <span className={`font-medium cursor-pointer hover:text-primary transition-colors ${isScrolled ? "text-foreground" : "text-white"}`}>
                Contact
              </span>
            </Link>
          </nav>

          <div className="hidden md:flex items-center gap-3 lg:gap-4">
            <a href="tel:+13055551234" className={`hidden lg:flex items-center gap-2 font-medium ${isScrolled ? "text-foreground" : "text-white"}`} data-testid="link-phone">
              <Phone className="w-4 h-4" />
              (305) 555-1234
            </a>
            <Button variant="default" size="default" className="min-h-[44px]" data-testid="button-book">
              Book Now
            </Button>
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden min-h-[44px] min-w-[44px]"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            data-testid="button-menu-toggle"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
        </div>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-background border-t" data-testid="mobile-menu">
          <div className="px-4 py-6 space-y-2">
            <Link href="/" data-testid="link-fleet-mobile">
              <div className="block py-3 font-medium text-foreground hover:text-primary min-h-[44px] flex items-center">Fleet</div>
            </Link>
            <Link href="/" data-testid="link-pricing-mobile">
              <div className="block py-3 font-medium text-foreground hover:text-primary min-h-[44px] flex items-center">Pricing</div>
            </Link>
            <Link href="/" data-testid="link-about-mobile">
              <div className="block py-3 font-medium text-foreground hover:text-primary min-h-[44px] flex items-center">About</div>
            </Link>
            <Link href="/" data-testid="link-contact-mobile">
              <div className="block py-3 font-medium text-foreground hover:text-primary min-h-[44px] flex items-center">Contact</div>
            </Link>
            <a href="tel:+13055551234" className="flex items-center gap-2 py-3 font-medium text-foreground min-h-[44px]" data-testid="link-phone-mobile">
              <Phone className="w-4 h-4" />
              (305) 555-1234
            </a>
            <Button variant="default" className="w-full min-h-[48px]" data-testid="button-book-mobile">
              Book Now
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
