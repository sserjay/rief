import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export default function UpdatePasswordForm() {
  return (
    <form className="space-y-4">
      <Field>
        <FieldLabel htmlFor="newPassword">New Password</FieldLabel>
        <Input type="password" id="newPassword" placeholder="John Doe" />
      </Field>
      <Field>
        <FieldLabel htmlFor="currentPassword">Current Password</FieldLabel>
        <Input
          type="password"
          id="currentPassword"
          placeholder="johndoe@example.com"
        />
      </Field>
      <Button type="submit" size="lg">
        Save Changes
      </Button>
    </form>
  );
}
