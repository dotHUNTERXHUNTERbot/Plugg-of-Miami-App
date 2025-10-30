import { Card, CardContent } from "@/components/ui/card";
import { Truck, Shield, Calendar, Construction, Check, Star } from "lucide-react";

const features = [
  {
    icon: Truck,
    title: "Free Delivery",
    description: "We deliver to your hotel, airport, or residence anywhere in Miami",
  },
  {
    icon: Shield,
    title: "Fully Insured",
    description: "Comprehensive coverage included with every rental for peace of mind",
  },
  {
    icon: Calendar,
    title: "Flexible Cancellation",
    description: "Free cancellation up to 24 hours before your pickup time",
  },
  {
    icon: Construction,
    title: "Unlimited Mileage",
    description: "Explore Miami and beyond without worrying about mileage limits",
  },
  {
    icon: Check,
    title: "24/7 Roadside Assistance",
    description: "Round-the-clock support whenever and wherever you need us",
  },
  {
    icon: Star,
    title: "Premium Fleet",
    description: "All vehicles are 2023-2024 models, meticulously maintained",
  },
];

export default function Features() {
  return (
    <section className="py-20 bg-card" data-testid="section-features">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4" data-testid="text-features-title">
            Why Choose Us
          </h2>
          <p className="text-xl text-muted-foreground" data-testid="text-features-subtitle">
            Premium service that sets us apart
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="text-center p-8 hover-elevate transition-all duration-300"
              data-testid={`card-feature-${index}`}
            >
              <CardContent className="p-0">
                <div className="flex justify-center mb-6">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <feature.icon className="w-8 h-8 text-primary" data-testid={`icon-feature-${index}`} />
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-3" data-testid={`text-feature-title-${index}`}>
                  {feature.title}
                </h3>
                <p className="text-muted-foreground" data-testid={`text-feature-description-${index}`}>
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
