import { useState, useMemo } from "react";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Anchor, Waves, Search, SlidersHorizontal } from "lucide-react";
import { Link } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import type { Yacht, Jetski } from "@shared/schema";
import { resolveImage } from "@/lib/imageResolver";

export default function YachtsPage() {
  const { data: yachts, isLoading: isLoadingYachts } = useQuery<Yacht[]>({
    queryKey: ["/api/yachts"],
  });

  const { data: jetskis, isLoading: isLoadingJetskis } = useQuery<Jetski[]>({
    queryKey: ["/api/jetskis"],
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedType, setSelectedType] = useState<string>("All");
  const [sortBy, setSortBy] = useState<string>("name");

  // Filter and sort yachts
  const filteredYachts = useMemo(() => {
    if (!yachts) return [];
    if (selectedType !== "All" && selectedType !== "Yachts") return [];

    let filtered = yachts;

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(y => 
        y.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        y.size.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sort
    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return parseFloat(a.price4Hours) - parseFloat(b.price4Hours);
        case "price-high":
          return parseFloat(b.price4Hours) - parseFloat(a.price4Hours);
        case "name":
        default:
          return a.name.localeCompare(b.name);
      }
    });

    return sorted;
  }, [yachts, searchQuery, selectedType, sortBy]);

  // Filter and sort jetskis
  const filteredJetskis = useMemo(() => {
    if (!jetskis) return [];
    if (selectedType !== "All" && selectedType !== "Jetskis") return [];

    let filtered = jetskis;

    // Search filter
    if (searchQuery) {
      filtered = filtered.filter(j => 
        j.name.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Sort
    const sorted = [...filtered].sort((a, b) => {
      switch (sortBy) {
        case "price-low":
          return parseFloat(a.pricePerHour) - parseFloat(b.pricePerHour);
        case "price-high":
          return parseFloat(b.pricePerHour) - parseFloat(a.pricePerHour);
        case "name":
        default:
          return a.name.localeCompare(b.name);
      }
    });

    return sorted;
  }, [jetskis, searchQuery, selectedType, sortBy]);

  if (isLoadingYachts || isLoadingJetskis) {
    return (
      <div className="min-h-screen pb-24 pt-20">
        <div className="max-w-7xl mx-auto px-4 py-8">
          <div className="mb-8 animate-pulse">
            <div className="h-10 w-64 bg-muted rounded-md mb-2"></div>
            <div className="h-6 w-96 bg-muted rounded-md"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[...Array(5)].map((_, i) => (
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
          <h1 className="text-4xl font-bold text-primary mb-2" data-testid="heading-yachts">
            Yachts & Jetskis
          </h1>
          <p className="text-muted-foreground" data-testid="text-yachts-description">
            Experience luxury on the water with our premium fleet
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
                placeholder="Search by name..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
                data-testid="input-search-yachts"
              />
            </div>
            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="sm:w-[200px]" data-testid="select-sort-yachts">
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

          {/* Type Filter Pills */}
          <div className="flex flex-wrap gap-2">
            <Button
              variant={selectedType === "All" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedType("All")}
              className="rounded-full"
              data-testid="filter-all"
            >
              All
            </Button>
            <Button
              variant={selectedType === "Yachts" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedType("Yachts")}
              className="rounded-full"
              data-testid="filter-yachts"
            >
              Yachts
            </Button>
            <Button
              variant={selectedType === "Jetskis" ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedType("Jetskis")}
              className="rounded-full"
              data-testid="filter-jetskis"
            >
              Jetskis
            </Button>
          </div>

          {/* Results Count */}
          <div className="text-sm text-muted-foreground">
            Showing {filteredYachts.length + filteredJetskis.length} {filteredYachts.length + filteredJetskis.length === 1 ? 'rental' : 'rentals'}
          </div>
        </motion.div>

        {/* Empty State */}
        {filteredYachts.length === 0 && filteredJetskis.length === 0 && !isLoadingYachts && !isLoadingJetskis && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center py-16"
          >
            <Anchor className="w-16 h-16 mx-auto text-muted-foreground/50 mb-4" />
            <h3 className="text-xl font-semibold mb-2">No rentals found</h3>
            <p className="text-muted-foreground mb-4">
              Try adjusting your search or filter criteria
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery("");
                setSelectedType("All");
              }}
              data-testid="button-clear-filters-yachts"
            >
              Clear Filters
            </Button>
          </motion.div>
        )}

        {/* Yachts Section */}
        {filteredYachts.length > 0 && (
          <>
            <motion.div 
              className="mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              <h2 className="text-2xl font-bold text-foreground mb-1" data-testid="heading-yacht-section">
                Luxury Yachts
              </h2>
              <p className="text-sm text-muted-foreground">
                Premium yacht rentals with tiered pricing
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence mode="popLayout">
                {filteredYachts.map((yacht, index) => (
            <motion.div
              key={yacht.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.05 }}
            >
            <Card className="hover-elevate transition-all duration-300 hover:shadow-lg hover:-translate-y-1" data-testid={`card-yacht-${yacht.id}`}>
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
                  {resolveImage(yacht.image) ? (
                    <img 
                      src={resolveImage(yacht.image)!} 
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
                
                <div className="pt-4 border-t space-y-2">
                  <div className="flex items-baseline justify-between">
                    <span className="text-muted-foreground">4 Hours:</span>
                    <span className="text-2xl font-bold text-primary" data-testid={`text-price-4hr-${yacht.id}`}>
                      ${yacht.price4Hours}
                    </span>
                  </div>
                  <div className="text-sm text-muted-foreground text-right">
                    + 1 Hour Free
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-muted-foreground">5 Hours:</span>
                    <span className="text-2xl font-bold text-primary" data-testid={`text-price-5hr-${yacht.id}`}>
                      ${yacht.price5Hours}
                    </span>
                  </div>
                  <div className="text-sm text-muted-foreground text-right">
                    + 1 Hour Free
                  </div>
                  <div className="flex items-baseline justify-between">
                    <span className="text-muted-foreground">6 Hours:</span>
                    <span className="text-2xl font-bold text-primary" data-testid={`text-price-6hr-${yacht.id}`}>
                      ${yacht.price6Hours}
                    </span>
                  </div>
                  <div className="text-sm text-muted-foreground text-right">
                    + 1 Hour Free
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Link href={`/booking?yacht=${yacht.id}`} className="w-full">
                  <Button className="w-full rounded-full ripple-effect button-press" data-testid={`button-book-${yacht.id}`}>
                    Book Now
                  </Button>
                </Link>
              </CardFooter>
            </Card>
            </motion.div>
          ))}
              </AnimatePresence>
            </div>
          </>
        )}

        {/* Jetskis Section */}
        {filteredJetskis.length > 0 && (
          <>
            <motion.div 
              className="mt-16 mb-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.2 }}
            >
              <h2 className="text-2xl font-bold text-foreground mb-1" data-testid="heading-jetski-section">
                Jetski Rentals
              </h2>
              <p className="text-sm text-muted-foreground">
                Feel the thrill of the waves with our high-performance jetskis
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence mode="popLayout">
                {filteredJetskis.map((jetski, index) => (
            <motion.div
              key={jetski.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: (yachts?.length || 0) * 0.05 + index * 0.05 }}
            >
            <Card className="hover-elevate transition-all duration-300 hover:shadow-lg hover:-translate-y-1" data-testid={`card-jetski-${jetski.id}`}>
              <CardHeader>
                <div className="flex items-start justify-between gap-2">
                  <CardTitle className="text-xl" data-testid={`text-jetski-name-${jetski.id}`}>
                    {jetski.name}
                  </CardTitle>
                  <Badge variant="secondary" data-testid={`badge-type-${jetski.id}`}>
                    Hourly
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="aspect-video bg-muted rounded-md overflow-hidden">
                  {resolveImage(jetski.image) ? (
                    <img 
                      src={resolveImage(jetski.image)!} 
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
                      ${jetski.pricePerHour}
                    </span>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Per jetski rental
                  </div>
                </div>
              </CardContent>
              <CardFooter>
                <Link href={`/booking?jetski=${jetski.id}`} className="w-full">
                  <Button className="w-full rounded-full ripple-effect button-press" data-testid={`button-book-${jetski.id}`}>
                    Book Now
                  </Button>
                </Link>
              </CardFooter>
            </Card>
            </motion.div>
          ))}
              </AnimatePresence>
            </div>
          </>
        )}
      </div>
    </motion.div>
  );
}
