import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { PasswordInput } from "@/features/auth/components/PasswordInput";
import { PasswordRequirements } from "@/features/auth/components/PasswordRequirements";
import { resetPasswordSchema } from "@/features/auth/schemas";

export function ResetPasswordForm({
  resetToken,
  onSubmit,
  isSubmitting: externalSubmitting,
}) {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting: formSubmitting },
  } = useForm({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      newPassword: "",
      confirmPassword: "",
    },
  });

  const newPasswordValue = watch("newPassword");
  const isLoading = Boolean(externalSubmitting || formSubmitting);

  const handleFormSubmit = async (values) => {
    if (onSubmit) {
      await onSubmit({ resetToken, newPassword: values.newPassword });
      return;
    }

    toast.info(
      "Form validated. Backend password reset will be connected in Milestone 12.",
    );
  };

  return (
    <form
      onSubmit={handleSubmit(handleFormSubmit)}
      noValidate
      className="space-y-4"
    >
      <div className="space-y-1.5">
        <Label htmlFor="reset-newPassword">New password</Label>
        <PasswordInput
          id="reset-newPassword"
          autoComplete="new-password"
          placeholder="Create a strong new password"
          aria-invalid={Boolean(errors.newPassword)}
          {...register("newPassword")}
        />
        <PasswordRequirements value={newPasswordValue} />
        {errors.newPassword ? (
          <p className="text-xs text-destructive">
            {errors.newPassword.message}
          </p>
        ) : null}
      </div>

      <div className="space-y-1.5">
        <Label htmlFor="reset-confirmPassword">Confirm new password</Label>
        <PasswordInput
          id="reset-confirmPassword"
          autoComplete="new-password"
          placeholder="Re-enter your new password"
          aria-invalid={Boolean(errors.confirmPassword)}
          {...register("confirmPassword")}
        />
        {errors.confirmPassword ? (
          <p className="text-xs text-destructive">
            {errors.confirmPassword.message}
          </p>
        ) : null}
      </div>

      <Button type="submit" className="w-full" disabled={isLoading}>
        {isLoading ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            Resetting password...
          </>
        ) : (
          "Reset password"
        )}
      </Button>
    </form>
  );
}
