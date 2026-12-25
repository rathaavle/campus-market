import { ListingForm } from "@/components/listing/ListingForm";

export default function SellPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      {/* Page header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-main-text">Sell an Item</h1>
        <p className="text-secondary-text mt-2">Give your item a new home. Create your listing below.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Form column (takes 2/3 width on desktop) */}
        <div className="lg:col-span-2">
          <ListingForm />
        </div>

        {/* Tips panel (1/3 width on desktop) */}
        <div className="space-y-4">
          <div className="bg-surface border border-border-color rounded-xl p-6">
            <h2 className="font-semibold text-main-text mb-3">Tips for a great listing</h2>
            <ul className="space-y-2 text-sm text-secondary-text">
              <li>✓ Use clear, well-lit photos</li>
              <li>✓ Write an honest description</li>
              <li>✓ Price fairly based on condition</li>
              <li>✓ Respond quickly to messages</li>
              <li>✓ Include relevant details like brand or year</li>
            </ul>
          </div>
          <div className="bg-light-blue border border-blue-200 rounded-xl p-6">
            <h2 className="font-semibold text-primary mb-2">Phase 1 Note</h2>
            <p className="text-sm text-primary/80">Listings are saved in your browser session only. Supabase integration coming in Phase 2.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
