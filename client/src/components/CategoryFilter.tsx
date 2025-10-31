import { Button } from "@/components/ui/button";

interface CategoryFilterProps {
  categories: string[];
  selectedCategory: string | null;
  onSelectCategory: (category: string | null) => void;
  vehicleCounts: Record<string, number>;
  totalCount: number;
}

export default function CategoryFilter({
  categories,
  selectedCategory,
  onSelectCategory,
  vehicleCounts,
  totalCount,
}: CategoryFilterProps) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide mb-6" role="group" aria-label="Filter vehicles by category">
      <Button
        variant={selectedCategory === null ? "default" : "ghost"}
        size="sm"
        className="whitespace-nowrap rounded-full border-0 shadow-none"
        onClick={() => onSelectCategory(null)}
        aria-pressed={selectedCategory === null}
        aria-label="Show all vehicles"
        data-testid="filter-all"
      >
        All <span className="ml-1 opacity-70">({totalCount})</span>
      </Button>
      {categories.map((category) => (
        <Button
          key={category}
          variant={selectedCategory === category ? "default" : "ghost"}
          size="sm"
          className="whitespace-nowrap rounded-full border-0 shadow-none"
          onClick={() => onSelectCategory(category)}
          aria-pressed={selectedCategory === category}
          aria-label={`Filter by ${category}`}
          data-testid={`filter-${category.toLowerCase().replace(/\s+/g, "-")}`}
        >
          {category} <span className="ml-1 opacity-70">({vehicleCounts[category] || 0})</span>
        </Button>
      ))}
    </div>
  );
}
