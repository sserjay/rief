import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { ArrowRight, CalendarDays } from "lucide-react";

export default function CreateEnquiryModal() {
  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button size="lg" className="mt-6">
            Send an enquiry
            <ArrowRight className="size-4" />
          </Button>
        }
      />

      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Send an enquiry</DialogTitle>
          <DialogDescription>
            Tell us what you need and we&apos;ll get back to you.
          </DialogDescription>
        </DialogHeader>

        {/* Enquiry / booking form goes here */}
        <div className="flex flex-col items-center rounded-xl border border-dashed bg-muted/30 px-5 py-10 text-center">
          <CalendarDays className="mb-3 size-8 text-muted-foreground" />

          <h3 className="font-medium">Enquiry form</h3>

          <p className="mt-1 text-sm text-muted-foreground">
            Your enquiry form will go here.
          </p>
        </div>
      </DialogContent>
    </Dialog>
  );
}
