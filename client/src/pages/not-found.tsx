import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Home, Car, Anchor, Calendar } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";
import logoImage from "@assets/IMG_20251030_112532_1761926276660.jpg";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex items-center justify-center bg-gradient-to-br from-primary/10 via-background to-secondary/10 p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <Card className="w-full max-w-lg border-2 border-primary/20">
          <CardContent className="pt-8 pb-6 text-center">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 200 }}
              className="mb-6"
            >
              <img src={logoImage} alt="Plugg of Miami" className="w-32 h-32 mx-auto object-contain" />
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
            >
              <h1 className="text-6xl font-bold text-primary mb-2">404</h1>
              <h2 className="text-2xl font-semibold text-foreground mb-2">Page Not Found</h2>
              <p className="text-muted-foreground mb-8">
                The page you're looking for doesn't exist or has been moved.
              </p>
            </motion.div>

            <motion.div
              className="space-y-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
            >
              <div className="grid grid-cols-2 gap-3">
                <Link href="/vehicles">
                  <Button variant="outline" className="w-full gap-2 hover-elevate" data-testid="button-vehicles">
                    <Car className="w-4 h-4" />
                    Vehicles
                  </Button>
                </Link>
                <Link href="/yachts">
                  <Button variant="outline" className="w-full gap-2 hover-elevate" data-testid="button-yachts">
                    <Anchor className="w-4 h-4" />
                    Yachts
                  </Button>
                </Link>
              </div>
              <Link href="/booking">
                <Button variant="outline" className="w-full gap-2 hover-elevate" data-testid="button-booking">
                  <Calendar className="w-4 h-4" />
                  Book Now
                </Button>
              </Link>
              <Link href="/">
                <Button className="w-full gap-2 rounded-full" data-testid="button-home">
                  <Home className="w-4 h-4" />
                  Back to Home
                </Button>
              </Link>
            </motion.div>

            <p className="text-xs text-muted-foreground mt-6">
              Need help? Contact us at (561) 873-6288
            </p>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
