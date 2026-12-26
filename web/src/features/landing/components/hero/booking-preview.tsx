import { BOOKING_STAGES } from "@/data/booking";

export default function BookingPreview() {
  return (
    <div className="w-full">
      <div className="space-y-0">
        {BOOKING_STAGES.map((stage, index) => {
          const Icon = stage.icon;

          return (
            <div key={stage.id} className="relative flex gap-4 pb-5 last:pb-0">
              {index !== BOOKING_STAGES.length - 1 && (
                <div className="absolute left-5 top-10 bottom-0 w-px bg-border" />
              )}

              <div className="relative z-10 flex size-10 shrink-0 items-center justify-center rounded-full border bg-card shadow">
                <Icon className="size-5 shrink-0 text-primary" />
              </div>

              <div className="group relative min-w-0 flex-1 overflow-hidden rounded-xl border bg-card p-4 shadow-xs hover:shadow-md hover:-translate-y-1 transition-all duration-300">
                {/* Decorative background */}
                <div className="pointer-events-none absolute -right-24 bottom-0 size-64 rounded-full bg-primary/5 blur-2xl transition-all duration-500 group-hover:bg-primary/10" />

                {/* Card content */}
                <div className="relative">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="rounded-sm border border-accent bg-accent/15 px-2 py-0.5 text-xs">
                      {stage.status}
                    </span>

                    <span className="text-xs text-muted-foreground">
                      {String(index + 1).padStart(2, "0")} / 05
                    </span>
                  </div>

                  {stage.id === "shared" && (
                    <>
                      <p className="font-medium">{stage.title}</p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {stage.duration} · {stage.location} · {stage.sentVia}
                      </p>
                    </>
                  )}

                  {stage.id === "requested" && (
                    <>
                      <p className="font-medium">{stage.description}</p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {stage.detail}
                      </p>
                    </>
                  )}

                  {stage.id === "approved" && (
                    <>
                      <p className="font-medium">{stage.action}</p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {stage.description}
                      </p>
                    </>
                  )}

                  {stage.id === "booked" && (
                    <>
                      <p className="font-medium">
                        {stage.date} · {stage.time} · {stage.price}
                      </p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {stage.description} · {stage.detail}
                      </p>
                    </>
                  )}

                  {stage.id === "done" && (
                    <>
                      <p className="font-medium">{stage.action}</p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {stage.description} · {stage.detail}
                      </p>
                    </>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
