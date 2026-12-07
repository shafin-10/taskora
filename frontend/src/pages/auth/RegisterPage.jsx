import { Link } from "react-router";
import { Separator } from "@/components/ui/separator";
import { RegisterForm } from "@/features/auth/components/RegisterForm";
import { useRegister } from "@/features/auth/hooks";

export function RegisterPage() {
  const registerMutation = useRegister();

  return (
    <div className="space-y-6">
      <div className="space-y-1.5 text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Create your account
        </h1>
        <p className="text-sm text-muted-foreground">
          Start organizing projects and tasks with your team
        </p>
      </div>

      <RegisterForm
        onSubmit={(payload) => registerMutation.mutate(payload)}
        isSubmitting={registerMutation.isPending}
      />

      <Separator />

      <p className="text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link to="/login" className="font-medium text-primary hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}
