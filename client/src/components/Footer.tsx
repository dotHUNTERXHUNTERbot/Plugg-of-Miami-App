import { Link } from "wouter";
import { Facebook, Instagram, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-card border-t" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold text-primary mb-4" data-testid="text-footer-brand">
              Miami Luxury Rentals
            </h3>
            <p className="text-muted-foreground mb-4" data-testid="text-footer-tagline">
              Premium vehicle rentals in the heart of Miami
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-facebook">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-twitter">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4" data-testid="text-footer-quick-links">
              Quick Links
            </h4>
            <div className="space-y-2">
              <Link href="/" data-testid="link-footer-fleet">
                <div className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                  Fleet
                </div>
              </Link>
              <Link href="/" data-testid="link-footer-pricing">
                <div className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                  Pricing
                </div>
              </Link>
              <Link href="/" data-testid="link-footer-faqs">
                <div className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                  FAQs
                </div>
              </Link>
              <Link href="/" data-testid="link-footer-contact">
                <div className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                  Contact
                </div>
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4" data-testid="text-footer-categories">
              Categories
            </h4>
            <div className="space-y-2">
              <Link href="/" data-testid="link-footer-economy">
                <div className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                  Economy
                </div>
              </Link>
              <Link href="/" data-testid="link-footer-suv">
                <div className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                  SUV
                </div>
              </Link>
              <Link href="/" data-testid="link-footer-luxury">
                <div className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                  Luxury
                </div>
              </Link>
              <Link href="/" data-testid="link-footer-exotic">
                <div className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                  Exotic
                </div>
              </Link>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4" data-testid="text-footer-contact">
              Contact Info
            </h4>
            <div className="space-y-2 text-muted-foreground">
              <p data-testid="text-footer-phone">
                <a href="tel:+13055551234" className="hover:text-primary transition-colors">
                  (305) 555-1234
                </a>
              </p>
              <p data-testid="text-footer-email">
                <a href="mailto:info@miamiluxuryrentals.com" className="hover:text-primary transition-colors">
                  info@miamiluxuryrentals.com
                </a>
              </p>
              <p data-testid="text-footer-address">
                123 Ocean Drive
                <br />
                Miami Beach, FL 33139
              </p>
              <p data-testid="text-footer-hours">
                Mon-Sun: 8AM - 10PM
              </p>
            </div>
          </div>
        </div>

        <div className="border-t pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground">
          <p data-testid="text-footer-copyright">
            © 2024 Miami Luxury Rentals. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/" data-testid="link-footer-privacy">
              <span className="hover:text-primary transition-colors cursor-pointer">Privacy Policy</span>
            </Link>
            <Link href="/" data-testid="link-footer-terms">
              <span className="hover:text-primary transition-colors cursor-pointer">Terms of Service</span>
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
