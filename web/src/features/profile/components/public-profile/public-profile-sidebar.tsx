import Link from "next/link";
import { Mail, Phone } from "lucide-react";

interface Props {
  email: string;
  phone?: string | null;
}

export default function PublicProfileSidebar({ email, phone }: Props) {
  return (
    <aside className="space-y-4">
      {/* Contact */}
      <div className="rounded-2xl border bg-card p-4 shadow-sm">
        <h3 className="text-xl font-semibold tracking-tight">Get in touch</h3>
        <p className="mt-1 mb-5 text-sm leading-6 text-muted-foreground">
          Interested in working together? Reach out directly.
        </p>

        {email && (
          <Link
            href={`mailto:${email}`}
            className="group flex items-center gap-3 rounded-xl border p-3 transition-colors hover:border-primary/40 hover:bg-primary/5"
          >
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Mail className="size-5" />
            </div>

            <div className="min-w-0 flex-1">
              <p className="text-xs text-muted-foreground">Email</p>
              <p className="break-all text-sm font-medium">{email}</p>
            </div>
          </Link>
        )}

        {phone && (
          <Link
            href={`tel:${phone}`}
            className="mt-3 flex items-center gap-3 rounded-xl border p-3 transition-colors hover:border-primary/40 hover:bg-primary/5"
          >
            <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
              <Phone className="size-5" />
            </div>

            <div className="min-w-0">
              <p className="text-xs text-muted-foreground">Phone</p>
              <p className="text-sm font-medium">{phone}</p>
            </div>
          </Link>
        )}
      </div>

      {/* Booking & Payment */}
      <div className="rounded-2xl border bg-card p-4 shadow-sm">
        <h3 className="text-xl font-semibold tracking-tight">
          Booking & payment
        </h3>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">
          Payments are arranged directly with the service provider. Rief does
          not currently process payments.
        </p>
      </div>

      {/* Branding */}
      <Link
        href="/"
        className="block w-fit mx-auto text-sm text-muted-foreground"
      >
        Powered by{" "}
        <span className="font-semibold font-serif text-foreground">Rief</span>
      </Link>
    </aside>
  );
}
