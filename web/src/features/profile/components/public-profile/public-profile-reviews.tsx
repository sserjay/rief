import { MessageSquareQuote } from "lucide-react";

export default function PublicProfileReviews() {
  return (
    <section className="min-w-0 lg:col-span-2">
      <div className="flex flex-col items-center rounded-2xl border border-dashed bg-muted/20 px-5 py-12 text-center">
        <div className="mb-4 flex size-14 items-center justify-center rounded-2xl bg-primary/10 text-primary">
          <MessageSquareQuote className="size-6" />
        </div>

        <h3 className="font-semibold">No reviews yet</h3>

        <p className="mt-2 max-w-sm text-sm leading-6 text-muted-foreground">
          There are no reviews for this professional yet. Reviews from previous
          clients will appear here.
        </p>
      </div>
    </section>
  );
}
