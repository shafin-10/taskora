import { Link, useParams } from "react-router";
import { AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { ResetPasswordForm } from "@/features/auth/components/ResetPasswordForm";
import { useResetPassword } from "@/features/auth/hooks";

export function ResetPasswordPage() {
  const { resetToken } = useParams();
  const resetPasswordMutation = useResetPassword();

  if (!resetToken) {
    return (
      <div className="space-y-5 text-center">
        <div className="mx-auto flex size-11 items-center justify-center rounded-full bg-destructive/10 text-destructive">
          <AlertCircle className="size-5" />
        </div>
        <div className="space-y-1">
          <h1 className="text-xl font-semibold tracking-tight text-foreground">
            Invalid reset link
          </h1>
          <p className="text-sm text-muted-foreground">
            This password reset link is missing a valid token. Please request a
            new reset link.
          </p>
        </div>
        <Button asChild className="w-full">
          <Link to="/forgot-password">Request new reset link</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-1.5 text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Choose a new password
        </h1>
        <p className="text-sm text-muted-foreground">
          Enter a strong new password for your Taskora account
        </p>
      </div>

      <ResetPasswordForm
        resetToken={resetToken}
        onSubmit={(payload) => resetPasswordMutation.mutate(payload)}
        isSubmitting={resetPasswordMutation.isPending}
      />

      <Separator />

      <p className="text-center text-sm text-muted-foreground">
        <Link to="/login" className="font-medium text-primary hover:underline">
          Back to sign in
        </Link>
      </p>
    </div>
  );
}
