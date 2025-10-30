import { Button } from "@/components/ui/button";

interface CategoryFilterProps {
  categories: string[];
  selectedCategory: string | null;
  onSelectCategory: (category: string | null) => void;
}

export default function CategoryFilter({
  categories,
  selectedCategory,
  onSelectCategory,
}: CategoryFilterProps) {
  return (
    <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-hide mb-6" role="group" aria-label="Filter vehicles by category">
      <Button
        variant={selectedCategory === null ? "default" : "outline"}
        size="sm"
        className="whitespace-nowrap"
        onClick={() => onSelectCategory(null)}
        aria-pressed={selectedCategory === null}
        aria-label="Show all vehicles"
        data-testid="filter-all"
      >
        All
      </Button>
      {categories.map((category) => (
        <Button
          key={category}
          variant={selectedCategory === category ? "default" : "outline"}
          size="sm"
          className="whitespace-nowrap"
          onClick={() => onSelectCategory(category)}
          aria-pressed={selectedCategory === category}
          aria-label={`Filter by ${category}`}
          data-testid={`filter-${category.toLowerCase().replace(/\s+/g, "-")}`}
        >
          {category}
        </Button>
      ))}
    </div>
  );
}
