import { Link } from "react-router";
import { Separator } from "@/components/ui/separator";
import { ForgotPasswordForm } from "@/features/auth/components/ForgotPasswordForm";
import { useForgotPassword } from "@/features/auth/hooks";

export function ForgotPasswordPage() {
  const forgotPasswordMutation = useForgotPassword();

  return (
    <div className="space-y-6">
      <div className="space-y-1.5 text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Reset your password
        </h1>
        <p className="text-sm text-muted-foreground">
          Enter your email and we&apos;ll send you a reset link
        </p>
      </div>

      <ForgotPasswordForm
        onSubmit={(values) => forgotPasswordMutation.mutateAsync(values)}
        isSubmitting={forgotPasswordMutation.isPending}
      />

      <Separator />

      <p className="text-center text-sm text-muted-foreground">
        Remembered your password?{" "}
        <Link to="/login" className="font-medium text-primary hover:underline">
          Back to sign in
        </Link>
      </p>
    </div>
  );
}
