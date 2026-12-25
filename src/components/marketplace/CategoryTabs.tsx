import { Category } from "@/types/listing";
import { cn } from "@/lib/utils";

const CATEGORIES: Category[] = [
  "All",
  "Books",
  "Bikes",
  "Electronics",
  "Furniture",
  "Clothing",
  "Other",
];

interface CategoryTabsProps {
  activeCategory: Category;
  onCategoryChange: (c: Category) => void;
}

export default function CategoryTabs({
  activeCategory,
  onCategoryChange,
}: CategoryTabsProps) {
  return (
    <nav
      aria-label="Product categories"
      className="overflow-x-auto [-ms-overflow-style:none] [scrollbar-width:none]"
    >
      <div className="flex gap-2 pb-2">
        {CATEGORIES.map((category) => {
          const isActive = category === activeCategory;
          return (
            <button
              key={category}
              onClick={() => onCategoryChange(category)}
              aria-current={isActive ? "true" : undefined}
              className={cn(
                "px-4 py-2 rounded-full text-sm whitespace-nowrap transition-colors focus:outline-none focus:ring-2 focus:ring-primary",
                isActive
                  ? "bg-primary text-white font-medium"
                  : "bg-surface text-main-text border border-border-color hover:bg-light-blue"
              )}
            >
              {category}
            </button>
          );
        })}
      </div>
    </nav>
  );
}
