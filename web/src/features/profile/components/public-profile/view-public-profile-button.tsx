import { buttonVariants } from "@/components/ui/button";
import { ArrowUpRight } from "lucide-react";
import Link from "next/link";

interface Props {
  profileHandle: string;
}

export default function ViewPublicProfileButton({ profileHandle }: Props) {
  return (
    <Link
      href={`/${profileHandle}`}
      className={buttonVariants({
        variant: "secondary",
        size: "lg",
      })}
    >
      <span>View Profile</span>
      <ArrowUpRight />
    </Link>
  );
}
