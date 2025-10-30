import { Shield, Headphones, CheckCircle, Truck } from "lucide-react";

const features = [
  {
    icon: Shield,
    title: "Fully Insured",
    description: "Comprehensive insurance coverage on all rentals for your peace of mind",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "Round-the-clock concierge service for any assistance you need",
  },
  {
    icon: CheckCircle,
    title: "Easy Booking",
    description: "Simple online reservation system with instant confirmation",
  },
  {
    icon: Truck,
    title: "Delivery Service",
    description: "Free delivery to your hotel, airport, or preferred location in Miami",
  },
];

export default function Features() {
  return (
    <section className="py-20 bg-card" data-testid="section-features">
      <div className="max-w-7xl mx-auto px-4 md:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-6" data-testid="text-features-title">
            Why Choose Miami Luxury Rentals
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto" data-testid="text-features-subtitle">
            Experience unmatched luxury and service in Miami's premier rental destination
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="text-center"
              data-testid={`card-feature-${index}`}
            >
              <div className="flex justify-center mb-6">
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
                  <feature.icon className="w-10 h-10 text-primary" data-testid={`icon-feature-${index}`} />
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3" data-testid={`text-feature-title-${index}`}>
                {feature.title}
              </h3>
              <p className="text-muted-foreground leading-relaxed" data-testid={`text-feature-description-${index}`}>
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
