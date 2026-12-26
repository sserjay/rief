import LoginForm from "@/features/auth/components/login-form";
import Link from "next/link";

export const instant = false;

export default function LoginPage() {
  return (
    <div className="flex flex-col w-full max-w-lg justify-center gap-4 bg-card p-4 md:p-6 xl:p-8 rounded-xl border shadow">
      <div className="space-y-2">
        <h1 className="text-3xl font-semibold tracking-tight">Welcome back.</h1>
        <p className="text-muted-foreground">
          Sign in to manage your profile, services and bookings.
        </p>
      </div>

      <LoginForm />

      <p className="text-center text-sm text-muted-foreground">
        Don&apos;t have an account?{" "}
        <Link
          href="/register"
          className="font-medium text-foreground underline-offset-4 hover:underline"
        >
          Create account
        </Link>
      </p>
    </div>
  );
}
