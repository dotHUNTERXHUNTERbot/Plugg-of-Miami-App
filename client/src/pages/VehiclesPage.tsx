import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Car, Users, Fuel, Luggage, Search, SlidersHorizontal } from "lucide-react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import type { Vehicle } from "@shared/schema";
import { resolveImage } from "@/lib/imageResolver";

export default function VehiclesPage() {
  const { data: vehicles, isLoading } = useQuery<Vehicle[]>({
    queryKey: ["/api/vehicles"],
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [sortBy, setSortBy] = useState<string>("name");

  // Get unique categories
  const categories = useMemo(() => {
    if (!vehicles) return [];
    const unique = Array.from(new Set(vehicles.map(v => v.category)));
    return ["All", ...unique];
  }, [vehicles]);

  // Filter and sort vehicles
  const filteredVehicles = useMemo(() => {
    if (!vehicles) return [];

    let filtered = vehicles;

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(v => 
        v.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        v.category.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Category filter
    if (selectedCategory !== "All") {
      filtered = filtered.filter(v => v.category === selectedCategory);
    }

    // Sort
    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return parseFloat(a.pricePerDay) - parseFloat(b.pricePerDay);
        case "price-high":
          return parseFloat(b.pricePerDay) - parseFloat(a.pricePerDay);
        case "name":
        default:
          return a.name.localeCompare(b.name);
      }
    });

    return sorted;
  }, [vehicles, searchQuery, selectedCategory, sortBy]);

  if (isLoading) {
    return (
      <div className="min-h-screen pb-24 pt-20">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="mb-8 animate-pulse">
            <div className="h-10 w-64 bg-muted rounded-md mb-2"></div>
            <div className="h-6 w-96 bg-muted rounded-md"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(6)].map((_, i) => (
              <Card key={i} className="animate-pulse">
                <CardHeader>
                  <div className="h-6 w-3/4 bg-muted rounded-md"></div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="aspect-video bg-muted rounded-md"></div>
                  <div className="space-y-2">
                    <div className="h-4 w-full bg-muted rounded-md"></div>
                    <div className="h-4 w-2/3 bg-muted rounded-md"></div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <motion.div 
      className="min-h-screen pb-24 pt-20"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      <div className="max-w-7xl mx-auto px-4 py-8">
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h1 className="text-4xl font-bold text-primary mb-2" data-testid="heading-vehicles">
            Vehicle Rentals
          </h1>
          <p className="text-muted-foreground" data-testid="text-vehicles-description">
            Choose from our premium fleet of {vehicles?.length || 0} vehicles
          </p>
        </motion.div>

        {/* Search and Filter Section */}
        <motion.div
          className="mb-6 space-y-4"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
        >
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search vehicles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
                data-testid="input-search-vehicles"
              />
            </div>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="sm:w-[200px]" data-testid="select-sort">
                <SlidersHorizontal className="w-4 h-4 mr-2" />
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="name">Name (A-Z)</SelectItem>
                <SelectItem value="price-low">Price (Low to High)</SelectItem>
                <SelectItem value="price-high">Price (High to Low)</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
                className="rounded-full"
                data-testid={`filter-${category.toLowerCase()}`}
              >
                {category}
              </Button>
            ))}
          </div>

          {/* Results Count */}
          <div className="text-sm text-muted-foreground">
            Showing {filteredVehicles.length} {filteredVehicles.length === 1 ? 'vehicle' : 'vehicles'}
          </div>
        </motion.div>

        {/* Empty State */}
        {filteredVehicles.length === 0 && !isLoading && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-16"
          >
            <Car className="w-16 h-16 mx-auto text-muted-foreground/50 mb-4" />
            <h3 className="text-xl font-semibold mb-2">No vehicles found</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your search or filter criteria
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
              }}
              data-testid="button-clear-filters"
            >
              Clear Filters
            </Button>
          </motion.div>
        )}

        {/* Vehicles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredVehicles.map((vehicle, index) => (
            <motion.div
              key={vehicle.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
              <Card className="hover-elevate transition-all duration-300 hover:shadow-lg hover:-translate-y-1" data-testid={`card-vehicle-${vehicle.id}`}>
              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <CardTitle className="text-xl" data-testid={`text-vehicle-name-${vehicle.id}`}>
                    {vehicle.name}
                  </CardTitle>
                  <Badge variant="secondary" data-testid={`badge-category-${vehicle.id}`}>
                    {vehicle.category}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="aspect-video bg-muted rounded-md overflow-hidden">
                  {resolveImage(vehicle.image) ? (
                    <img 
                      src={resolveImage(vehicle.image)!} 
                      alt={vehicle.name}
                      className="w-full h-full object-cover"
                      data-testid={`img-vehicle-${vehicle.id}`}
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center bg-muted">
                      <Car className="w-16 h-16 text-muted-foreground" />
                    </div>
                  )}
                </div>
                
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-muted-foreground" />
                    <span data-testid={`text-passengers-${vehicle.id}`}>{vehicle.passengers} Seats</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Fuel className="w-4 h-4 text-muted-foreground" />
                    <span data-testid={`text-fuel-${vehicle.id}`}>{vehicle.fuelType}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Luggage className="w-4 h-4 text-muted-foreground" />
                    <span data-testid={`text-luggage-${vehicle.id}`}>{vehicle.luggage} Bags</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Car className="w-4 h-4 text-muted-foreground" />
                    <span data-testid={`text-transmission-${vehicle.id}`}>{vehicle.transmission}</span>
                  </div>
                </div>

                <div className="pt-4 border-t space-y-2">
                  <div className="flex items-baseline justify-between">
                    <span className="text-muted-foreground">Daily Rate:</span>
                    <span className="text-2xl font-bold text-primary" data-testid={`text-price-${vehicle.id}`}>
                      ${vehicle.pricePerDay}/day
                    </span>
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-muted-foreground">Deposit:</span>
                    <span className="text-lg font-semibold" data-testid={`text-deposit-${vehicle.id}`}>
                      ${vehicle.deposit}
                    </span>
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Link href={`/booking?vehicle=${vehicle.id}`} className="w-full">
                  <Button className="w-full rounded-full ripple-effect button-press" data-testid={`button-book-${vehicle.id}`}>
                    Book Now
                  </Button>
                </Link>
              </CardFooter>
            </Card>
            </motion.div>
          ))}
          </AnimatePresence>
        </div>
      </div>
    </motion.div>
  );
}
