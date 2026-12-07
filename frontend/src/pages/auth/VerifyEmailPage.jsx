import { useEffect, useRef } from "react";
import { Link, useParams } from "react-router";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useVerifyEmail } from "@/features/auth/hooks";
import { getApiErrorMessage } from "@/utils/api-error";

export function VerifyEmailPage() {
  const { verificationToken } = useParams();
  const { mutate, isPending, isSuccess, isError, error } = useVerifyEmail();
  const triggeredRef = useRef(false);

  useEffect(() => {
    if (!verificationToken || triggeredRef.current) return;
    triggeredRef.current = true;
    mutate(verificationToken);
  }, [verificationToken, mutate]);

  if (!verificationToken) {
    return (
      <div className="space-y-5 text-center">
        <div className="mx-auto flex size-11 items-center justify-center rounded-full bg-destructive/10 text-destructive">
          <AlertCircle className="size-5" />
        </div>
        <div className="space-y-1">
          <h1 className="text-xl font-semibold tracking-tight text-foreground">
            Verification link invalid
          </h1>
          <p className="text-sm text-muted-foreground">
            No verification token was found in this URL.
          </p>
        </div>
        <Button asChild className="w-full">
          <Link to="/login">Go to sign in</Link>
        </Button>
      </div>
    );
  }

  if (isPending || (!isSuccess && !isError)) {
    return (
      <div className="space-y-4 py-4 text-center">
        <Loader2 className="mx-auto size-8 animate-spin text-primary" />
        <div className="space-y-1">
          <h1 className="text-lg font-semibold tracking-tight text-foreground">
            Verifying your email...
          </h1>
          <p className="text-sm text-muted-foreground">
            Please wait while we confirm your verification token.
          </p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="space-y-5 text-center">
        <div className="mx-auto flex size-11 items-center justify-center rounded-full bg-destructive/10 text-destructive">
          <AlertCircle className="size-5" />
        </div>
        <div className="space-y-1">
          <h1 className="text-xl font-semibold tracking-tight text-foreground">
            Verification failed
          </h1>
          <p className="text-sm text-muted-foreground">
            {getApiErrorMessage(
              error,
              "This verification link is invalid or has expired.",
            )}
          </p>
        </div>
        <div className="flex flex-col gap-2">
          <Button asChild className="w-full">
            <Link to="/login">Go to sign in</Link>
          </Button>
          <Button variant="outline" asChild className="w-full">
            <Link to="/">Back to home</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-5 text-center">
      <div className="mx-auto flex size-11 items-center justify-center rounded-full bg-success/10 text-success">
        <CheckCircle2 className="size-5" />
      </div>
      <div className="space-y-1">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Email verified
        </h1>
        <p className="text-sm text-muted-foreground">
          Your email address has been confirmed. You can now sign in to your
          Taskora workspace.
        </p>
      </div>
      <Button asChild className="w-full">
        <Link to="/login">Continue to sign in</Link>
      </Button>
    </div>
  );
}
