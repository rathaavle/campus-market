import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
}

export default function SearchBar({
  value,
  onChange,
  className,
}: SearchBarProps) {
  return (
    <div className={cn("relative", className)}>
      <label className="sr-only" htmlFor="search-input">
        Search listings
      </label>
      <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center">
        <Search size={18} className="text-secondary-text" aria-hidden="true" />
      </span>
      <input
        id="search-input"
        type="text"
        placeholder="Search for books, bikes, electronics..."
        className="w-full pl-10 pr-10 py-2.5 border border-border-color rounded-lg bg-surface text-main-text placeholder-secondary-text focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      {value && (
        <button
          type="button"
          aria-label="Clear search"
          onClick={() => onChange("")}
          className="absolute inset-y-0 right-3 flex items-center text-secondary-text hover:text-main-text transition-colors"
        >
          <X size={18} aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
