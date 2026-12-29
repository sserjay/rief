import Heading from "@/components/shared/heading";
import ThemeSwitcher from "@/components/shared/theme-switcher";

export default function AppearanceSettings() {
  return (
    <>
      <Heading title="Appearance" size="sm" />
      <ThemeSwitcher />
    </>
  );
}
