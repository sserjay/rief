import { cn } from "cn";

interface Props {
  title: string;
  description?: string;
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
}

const headingSizes = {
  xs: "text-lg sm:text-xl lg:text-2xl",
  sm: "text-xl sm:text-2xl lg:text-3xl",
  md: "text-2xl sm:text-3xl lg:text-4xl",
  lg: "text-3xl sm:text-4xl lg:text-5xl",
};

export default function Heading({
  title,
  description,
  size = "lg",
  className,
}: Props) {
  return (
    <div className={cn("flex flex-col w-full mb-4 max-w-3xl", className)}>
      <h2
        className={cn(
          headingSizes[size],
          "font-semibold tracking-tight leading-tight",
        )}
      >
        {title}
      </h2>

      {description && (
        <p className="text-muted-foreground mt-2">{description}</p>
      )}
    </div>
  );
}
