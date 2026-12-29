import Heading from "@/components/shared/heading";
import { SettingsContent } from "@/features/settings/components/settings-content";

export default function SettingsPage() {
  return (
    <>
      <Heading title="Settings" size="md" />
      <SettingsContent />
    </>
  );
}
