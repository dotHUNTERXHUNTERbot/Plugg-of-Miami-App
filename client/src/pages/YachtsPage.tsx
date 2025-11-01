import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Anchor, Waves } from "lucide-react";
import { Link } from "wouter";
import type { Yacht, Jetski } from "@shared/schema";

export default function YachtsPage() {
  const { data: yachts, isLoading: isLoadingYachts } = useQuery<Yacht[]>({
    queryKey: ["/api/yachts"],
  });

  const { data: jetskis, isLoading: isLoadingJetskis } = useQuery<Jetski[]>({
    queryKey: ["/api/jetskis"],
  });

  if (isLoadingYachts || isLoadingJetskis) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <div className="text-muted-foreground">Loading water activities...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pb-24 pt-20">
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-primary mb-2" data-testid="heading-yachts">
            Yachts & Jetskis
          </h1>
          <p className="text-muted-foreground" data-testid="text-yachts-description">
            Experience luxury on the water with our premium fleet
          </p>
        </div>

        <div className="mb-6">
          <h2 className="text-2xl font-bold text-foreground mb-1" data-testid="heading-yacht-section">
            Luxury Yachts
          </h2>
          <p className="text-sm text-muted-foreground">
            Premium yacht rentals with tiered pricing
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {yachts && yachts.length === 0 && (
            <div className="col-span-full text-center py-12">
              <Anchor className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No yachts available at the moment. Please check back soon.</p>
            </div>
          )}
          {yachts?.map((yacht) => (
            <Card key={yacht.id} className="hover-elevate" data-testid={`card-yacht-${yacht.id}`}>
              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <CardTitle className="text-xl" data-testid={`text-yacht-name-${yacht.id}`}>
                    {yacht.name}
                  </CardTitle>
                  <Badge variant="secondary" data-testid={`badge-size-${yacht.id}`}>
                    {yacht.size}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="aspect-video bg-muted rounded-md overflow-hidden">
                  {yacht.image ? (
                    <img 
                      src={yacht.image ?? undefined} 
                      alt={yacht.name}
                      className="w-full h-full object-cover"
                      data-testid={`img-yacht-${yacht.id}`}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-muted">
                      <Anchor className="w-16 h-16 text-muted-foreground" />
                    </div>
                  )}
                </div>
                
                <div className="pt-4 border-t space-y-3">
                  <div className="flex items-baseline justify-between">
                    <span className="text-muted-foreground">4 Hours:</span>
                    <span className="text-xl font-bold text-primary" data-testid={`text-price-4hr-${yacht.id}`}>
                      ${yacht.price4Hours}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between text-sm text-muted-foreground">
                    <span>+ 1 Hour Free</span>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-muted-foreground">5 Hours:</span>
                    <span className="text-xl font-bold text-primary" data-testid={`text-price-5hr-${yacht.id}`}>
                      ${yacht.price5Hours}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between text-sm text-muted-foreground">
                    <span>+ 1 Hour Free</span>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-muted-foreground">6 Hours:</span>
                    <span className="text-xl font-bold text-primary" data-testid={`text-price-6hr-${yacht.id}`}>
                      ${yacht.price6Hours}
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between text-sm text-muted-foreground">
                    <span>+ 1 Hour Free</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Link href={`/booking?yacht=${yacht.id}`} className="w-full">
                  <Button className="w-full rounded-full" data-testid={`button-book-${yacht.id}`}>
                    Book Now
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>

        <div className="mt-16 mb-6">
          <h2 className="text-2xl font-bold text-foreground mb-1" data-testid="heading-jetski-section">
            Jetski Rentals
          </h2>
          <p className="text-sm text-muted-foreground">
            Feel the thrill of the waves with our high-performance jetskis
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {jetskis && jetskis.length === 0 && (
            <div className="col-span-full text-center py-12">
              <Waves className="w-16 h-16 text-muted-foreground mx-auto mb-4" />
              <p className="text-muted-foreground">No jetskis available at the moment. Please check back soon.</p>
            </div>
          )}
          {jetskis?.map((jetski) => (
            <Card key={jetski.id} className="hover-elevate" data-testid={`card-jetski-${jetski.id}`}>
              <CardHeader>
                <CardTitle className="text-xl" data-testid={`text-jetski-name-${jetski.id}`}>
                  {jetski.name}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="aspect-video bg-muted rounded-md overflow-hidden">
                  {jetski.image ? (
                    <img 
                      src={jetski.image ?? undefined} 
                      alt={jetski.name}
                      className="w-full h-full object-cover"
                      data-testid={`img-jetski-${jetski.id}`}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-muted">
                      <Waves className="w-16 h-16 text-muted-foreground" />
                    </div>
                  )}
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
