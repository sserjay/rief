"use client";

import { MessageSquareText } from "lucide-react";

import CreateEnquiryModal from "../forms/create-enquiry-modal";

export default function PublicProfileEnquiry() {
  return (
    <section className="min-w-0">
      <div className="relative overflow-hidden rounded-2xl border bg-card p-4 shadow-sm">
        {/* Decorative background */}
        <div className="pointer-events-none absolute -right-12 -top-12 size-40 rounded-full bg-primary/10 blur-3xl" />

        <div className="relative">
          <div className="mb-5 flex size-12 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <MessageSquareText className="size-6" />
          </div>

          <h2 className="text-lg font-semibold tracking-tight">
            Interested in working together?
          </h2>

          <p className="mt-2 max-w-lg text-sm leading-6 text-muted-foreground">
            Have a project in mind or need a service? Get in touch by sending an
            enquiry. Share your requirements and find out how we can help.
          </p>

          <CreateEnquiryModal />
        </div>
      </div>
    </section>
  );
}
