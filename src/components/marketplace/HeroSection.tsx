import { Button } from "@/components/ui/Button";
import SearchBar from "@/components/marketplace/SearchBar";

interface HeroSectionProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onExploreClick: () => void;
}

export default function HeroSection({
  searchQuery,
  onSearchChange,
  onExploreClick,
}: HeroSectionProps) {
  return (
    <section className="bg-primary py-16 md:py-24">
      <div className="max-w-4xl mx-auto px-4 text-center">
        <h1 className="text-3xl md:text-5xl font-bold text-white mb-4">
          Find your next favorite thing.
        </h1>
        <p className="text-light-blue text-lg md:text-xl mb-8">
          Buy, sell, and discover great finds around your campus.
        </p>
        <SearchBar
          value={searchQuery}
          onChange={onSearchChange}
          className="mb-6 max-w-xl mx-auto"
        />
        <Button variant="secondary" onClick={onExploreClick}>
          Explore Marketplace
        </Button>
      </div>
    </section>
  );
}
