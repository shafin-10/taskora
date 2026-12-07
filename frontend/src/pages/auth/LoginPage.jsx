import { Link, useLocation } from "react-router";
import { Separator } from "@/components/ui/separator";
import { LoginForm } from "@/features/auth/components/LoginForm";
import { useLogin } from "@/features/auth/hooks";

export function LoginPage() {
  const location = useLocation();
  const fromPath = location.state?.from?.pathname;
  const loginMutation = useLogin();

  return (
    <div className="space-y-6">
      <div className="space-y-1.5 text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Welcome back
        </h1>
        <p className="text-sm text-muted-foreground">
          Sign in to your Taskora workspace
        </p>
      </div>

      {fromPath ? (
        <div className="rounded-md border border-border bg-surface px-3 py-2 text-xs text-muted-foreground">
          Sign in to continue to{" "}
          <span className="font-medium text-foreground">{fromPath}</span>.
        </div>
      ) : null}

      <LoginForm
        onSubmit={(values) => loginMutation.mutate(values)}
        isSubmitting={loginMutation.isPending}
      />

      <Separator />

      <p className="text-center text-sm text-muted-foreground">
        Don&apos;t have an account?{" "}
        <Link
          to="/register"
          className="font-medium text-primary hover:underline"
        >
          Get started
        </Link>
      </p>
    </div>
  );
}
