import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Waves } from "lucide-react";
import { Link } from "wouter";
import type { Jetski } from "@shared/schema";

export default function JetskisPage() {
  const { data: jetskis, isLoading } = useQuery<Jetski[]>({
    queryKey: ["/api/jetskis"],
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="text-muted-foreground">Loading jetskis...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-24 pt-20">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-primary mb-2" data-testid="heading-jetskis">
            Jetski Rentals
          </h1>
          <p className="text-muted-foreground" data-testid="text-jetskis-description">
            Feel the thrill of the waves with our high-performance jetskis
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {jetskis?.map((jetski) => (
            <Card key={jetski.id} className="hover-elevate" data-testid={`card-jetski-${jetski.id}`}>
              <CardHeader>
                <CardTitle className="text-xl" data-testid={`text-jetski-name-${jetski.id}`}>
                  {jetski.name}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="aspect-video bg-muted rounded-md flex items-center justify-center">
                  <Waves className="w-16 h-16 text-muted-foreground" />
                </div>
                
                <div className="pt-4 border-t space-y-2">
                  <div className="flex items-baseline justify-between">
                    <span className="text-muted-foreground">Hourly Rate:</span>
                    <span className="text-2xl font-bold text-primary" data-testid={`text-price-${jetski.id}`}>
                      ${jetski.pricePerHour}/hour
                    </span>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Per jetski
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Link href={`/booking?jetski=${jetski.id}`} className="w-full">
                  <Button className="w-full rounded-full" data-testid={`button-book-${jetski.id}`}>
                    Book Now
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
