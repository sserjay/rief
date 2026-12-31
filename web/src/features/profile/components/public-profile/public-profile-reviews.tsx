import { MessageSquareQuote, Star } from "lucide-react";

import Heading from "@/components/shared/heading";

export default function PublicProfileReviews() {
  return (
    <section className="min-w-0 lg:col-span-2">
      <div className="rounded-2xl border bg-card p-6 shadow-sm sm:p-8">
        <div className="flex items-center justify-between gap-4">
          <div>
            <Heading title="Reviews" size="sm" />
            <p className="mt-1 text-sm text-muted-foreground">
              See what people say about working with this professional.
            </p>
          </div>

          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Star className="size-5" />
          </div>
        </div>

        {/* Empty state */}
        <div className="mt-8 flex flex-col items-center rounded-xl border border-dashed bg-muted/20 px-5 py-12 text-center">
          <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
            <MessageSquareQuote className="size-6" />
          </div>

          <h3 className="font-semibold">No reviews yet</h3>

          <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
            There are no reviews for this professional yet. Reviews from
            previous clients will appear here.
          </p>
        </div>
      </div>
    </section>
  );
}
