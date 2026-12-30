import Heading from "@/components/shared/heading";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

interface Props {
  name: string;
  email: string;
}

export default function UpdateUserDetailsForm({ name, email }: Props) {
  return (
    <>
      <Heading
        title="Personal Information"
        description="Manage your account name and email address."
        size="xs"
      />
      <form className="space-y-4">
        <div className="grid lg:grid-cols-2 gap-4 border-b pb-4">
          <Field>
            <FieldLabel htmlFor="name">Full Name</FieldLabel>
            <Input type="text" id="name" placeholder="John Doe" />
          </Field>
          <Field>
            <FieldLabel htmlFor="email">Email Address</FieldLabel>
            <Input type="email" id="email" placeholder="johndoe@example.com" />
          </Field>
        </div>
        <div className="flex w-full justify-end gap-2">
          <Button type="submit" variant="outline" size="lg">
            Cancel
          </Button>
          <Button type="submit" size="lg">
            Save Changes
          </Button>
        </div>
      </form>
    </>
  );
}
