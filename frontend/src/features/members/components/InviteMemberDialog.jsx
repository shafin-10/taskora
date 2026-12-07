import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ROLE_META, UserRoleEnum } from "@/constants/enums";
import { addMemberSchema } from "@/features/members/schemas";

const ROLE_HINTS = {
  [UserRoleEnum.ADMIN]:
    "Full control over project settings, members, notes, tasks, and subtasks.",
  [UserRoleEnum.PROJECT_ADMIN]:
    "Can create, update, and delete tasks and subtasks within this project.",
  [UserRoleEnum.MEMBER]:
    "Can view project content and update subtask completion status.",
};

export function InviteMemberDialog({
  open,
  onOpenChange,
  onSubmit,
  isSubmitting = false,
}) {
  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(addMemberSchema),
    defaultValues: {
      email: "",
      role: UserRoleEnum.MEMBER,
    },
  });

  const selectedRole = watch("role");

  useEffect(() => {
    if (open) {
      reset({ email: "", role: UserRoleEnum.MEMBER });
    }
  }, [open, reset]);

  const handleFormSubmit = async (values) => {
    try {
      await onSubmit(values);
      onOpenChange(false);
    } catch {
      // Handled by mutation onError
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Invite project member</DialogTitle>
          <DialogDescription>
            Add an existing Taskora user to this project by their registered
            email address.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="invite-email">Email address</Label>
            <Input
              id="invite-email"
              type="email"
              placeholder="teammate@example.com"
              aria-invalid={Boolean(errors.email)}
              {...register("email")}
            />
            {errors.email ? (
              <p className="text-xs text-destructive">{errors.email.message}</p>
            ) : null}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="invite-role">Project role</Label>
            <select
              id="invite-role"
              {...register("role")}
              className="flex h-9 w-full rounded-md border border-input bg-background px-3 py-1 text-sm text-foreground shadow-xs outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/25"
            >
              {Object.values(UserRoleEnum).map((roleKey) => (
                <option key={roleKey} value={roleKey}>
                  {ROLE_META[roleKey].label}
                </option>
              ))}
            </select>
            <p className="text-xs text-muted-foreground">
              {ROLE_HINTS[selectedRole]}
            </p>
          </div>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Adding...
                </>
              ) : (
                "Add member"
              )}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
