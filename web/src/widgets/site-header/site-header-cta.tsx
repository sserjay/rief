import Link from "next/link";
import { getSession } from "@/lib/session";
import { buttonVariants } from "@/components/ui/button";

export default async function SiteHeaderCTA() {
  const session = await getSession();
  const isAuthenticated = !!session?.user;

  return (
    <Link
      href={isAuthenticated ? "/dashboard" : "/login"}
      className={buttonVariants({
        variant: isAuthenticated ? "default" : "ghost",
        size: "lg",
      })}
    >
      {isAuthenticated ? "Dashboard" : "Sign In"}
    </Link>
  );
}
