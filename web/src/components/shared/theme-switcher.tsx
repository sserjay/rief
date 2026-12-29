import { useTheme } from "next-themes";
import { Button } from "../ui/button";
import { Monitor, Moon, Sun } from "lucide-react";

const THEMES = [
  {
    value: "light",
    label: "Light",
    icon: Sun,
  },
  {
    value: "dark",
    label: "Dark",
    icon: Moon,
  },
  {
    value: "system",
    label: "System",
    icon: Monitor,
  },
] as const;

export default function ThemeSwitcher() {
  const { setTheme, theme } = useTheme();

  return (
    <div className="flex flex-col md:flex-row gap-4">
      {THEMES.map(({ value, label, icon: Icon }) => {
        const isActive = theme === value;

        return (
          <Button
            key={value}
            type="button"
            variant={isActive ? "default" : "outline"}
            onClick={() => setTheme(value)}
            className="h-auto flex-1 flex-col gap-3 py-4 sm:flex-row sm:gap-2"
            aria-pressed={isActive}
          >
            <Icon className="size-5" />
            {label}
          </Button>
        );
      })}
    </div>
  );
}
