import { Link } from "wouter";
import { Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-card border-t" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold text-primary mb-4" data-testid="text-footer-brand">
              PLUGG OF MIAMI
            </h3>
            <p className="text-muted-foreground mb-4" data-testid="text-footer-tagline">
              Exotic Car & Yacht Rentals
            </p>
            <div className="flex gap-4">
              <a href="https://www.instagram.com/pluggofmia?igsh=cGN3NnUzazU5YmU4" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors" data-testid="link-instagram">
                <Instagram className="w-5 h-5" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4" data-testid="text-footer-quick-links">
              Quick Links
            </h4>
            <div className="space-y-2">
              <Link href="/vehicles" data-testid="link-footer-fleet">
                <div className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                  Vehicles
                </div>
              </Link>
              <Link href="/yachts" data-testid="link-footer-yachts">
                <div className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                  Yachts & Jetskis
                </div>
              </Link>
              <Link href="/booking" data-testid="link-footer-booking">
                <div className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                  Book Now
                </div>
              </Link>
              <Link href="/profile" data-testid="link-footer-contact">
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
              <Link href="/vehicles" data-testid="link-footer-exotic">
                <div className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                  Exotic
                </div>
              </Link>
              <Link href="/vehicles" data-testid="link-footer-luxury">
                <div className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                  Luxury
                </div>
              </Link>
              <Link href="/vehicles" data-testid="link-footer-suv">
                <div className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                  SUV
                </div>
              </Link>
              <Link href="/yachts" data-testid="link-footer-yachts-category">
                <div className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">
                  Yachts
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
                <a href="tel:+15618736288" className="hover:text-primary transition-colors">
                  (561) 873-6288
                </a>
              </p>
              <p data-testid="text-footer-email">
                <a href="mailto:contactpomgroup@gmail.com" className="hover:text-primary transition-colors">
                  contactpomgroup@gmail.com
                </a>
              </p>
              <p data-testid="text-footer-address">
                2187 SW 1st Street
                <br />
                Miami, Florida 33135
              </p>
            </div>
          </div>
        </div>

        <div className="border-t pt-8 flex flex-col justify-between items-center gap-4 text-sm text-muted-foreground">
          <p data-testid="text-footer-copyright">
            © 2025 Plugg of Miami. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/profile" data-testid="link-footer-privacy">
              <span className="hover:text-primary transition-colors cursor-pointer">Contact Us</span>
            </Link>
            <a href="https://www.instagram.com/pluggofmia?igsh=cGN3NnUzazU5YmU4" target="_blank" rel="noopener noreferrer" className="hover:text-primary transition-colors cursor-pointer" data-testid="link-footer-instagram-bottom">
              Follow Us
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
