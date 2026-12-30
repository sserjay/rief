import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

interface Props {
  name: string;
  email: string;
}

export default function UpdateUserDetailsForm({ name, email }: Props) {
  return (
    <form className="space-y-4">
      <Field>
        <FieldLabel htmlFor="name">Full Name</FieldLabel>
        <Input type="text" id="name" placeholder="John Doe" />
      </Field>
      <Field>
        <FieldLabel htmlFor="email">Email Address</FieldLabel>
        <Input type="email" id="email" placeholder="johndoe@example.com" />
      </Field>
      <Button type="submit" size="lg">
        Save Changes
      </Button>
    </form>
  );
}
