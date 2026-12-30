import Heading from "@/components/shared/heading";
import { Button } from "@/components/ui/button";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export default function UpdatePasswordForm() {
  return (
    <>
      <Heading
        title="Password & Security"
        description="Update your password to keep your account secure."
        size="xs"
      />
      <form className="space-y-4">
        <div className="grid lg:grid-cols-2 gap-4 border-b pb-4">
          <Field>
            <FieldLabel htmlFor="newPassword">New Password</FieldLabel>
            <Input type="password" id="newPassword" placeholder="••••••••" />
          </Field>
          <Field>
            <FieldLabel htmlFor="currentPassword">Current Password</FieldLabel>
            <Input
              type="password"
              id="currentPassword"
              placeholder="••••••••"
            />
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
