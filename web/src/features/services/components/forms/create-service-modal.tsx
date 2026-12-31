import { Plus } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import CreateServiceForm from "./create-service-form";

export default function CreateServiceModal() {
  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button className="w-full md:w-fit" size="lg">
            <Plus className="size-4" />
            Create service
          </Button>
        }
      />

      <DialogContent className="sm:max-w-3xl">
        <DialogHeader>
          <DialogTitle>Create service</DialogTitle>
          <DialogDescription>
            Add the details of what you offer.
          </DialogDescription>
        </DialogHeader>

        <CreateServiceForm />
      </DialogContent>
    </Dialog>
  );
}
