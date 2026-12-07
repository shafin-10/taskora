import { format } from "date-fns";
import { CheckCircle2, Loader2, Mail, ShieldAlert } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useResendVerification } from "@/features/auth/hooks";
import { useAuthStore } from "@/stores/auth.store";

function getInitials(user) {
  const source = user?.fullName || user?.username || "U";
  return source
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function AccountInfoCard() {
  const user = useAuthStore((state) => state.user);
  const resendVerification = useResendVerification();

  const displayName = user?.fullName || user?.username || "Workspace User";
  const isVerified = Boolean(user?.isEmailVerified);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Profile Information</CardTitle>
        <CardDescription>
          Your Taskora account details synced from the server.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-5">
        <div className="flex flex-wrap items-center gap-4">
          <Avatar className="size-14">
            {user?.avatar?.url ? (
              <AvatarImage src={user.avatar.url} alt={displayName} />
            ) : null}
            <AvatarFallback className="bg-primary/10 text-base font-semibold text-primary">
              {getInitials(user)}
            </AvatarFallback>
          </Avatar>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <p className="truncate text-base font-semibold text-foreground">
                {displayName}
              </p>
              {isVerified ? (
                <Badge variant="success" className="gap-1">
                  <CheckCircle2 className="size-3" />
                  Verified
                </Badge>
              ) : (
                <Badge variant="warning" className="gap-1">
                  <ShieldAlert className="size-3" />
                  Email unverified
                </Badge>
              )}
            </div>
            <p className="mt-0.5 text-sm text-muted-foreground">
              {user?.email || "—"}
            </p>
          </div>
        </div>

        <dl className="grid grid-cols-1 gap-4 border-t border-border pt-4 text-sm sm:grid-cols-3">
          <div>
            <dt className="text-xs font-medium text-muted-foreground">
              Full name
            </dt>
            <dd className="mt-1 font-medium text-foreground">
              {user?.fullName || "Not set"}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-muted-foreground">
              Username
            </dt>
            <dd className="mt-1 font-medium text-foreground">
              {user?.username ? `@${user.username}` : "—"}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-muted-foreground">
              Member since
            </dt>
            <dd className="mt-1 font-medium text-foreground">
              {user?.createdAt
                ? format(new Date(user.createdAt), "MMM d, yyyy")
                : "—"}
            </dd>
          </div>
        </dl>

        {!isVerified ? (
          <div className="flex flex-col justify-between gap-3 rounded-lg border border-warning/30 bg-warning/5 p-3.5 sm:flex-row sm:items-center">
            <p className="text-xs text-muted-foreground">
              Your email address is not verified yet. Verify your email to
              secure your account.
            </p>
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={resendVerification.isPending}
              onClick={() => resendVerification.mutate()}
              className="shrink-0"
            >
              {resendVerification.isPending ? (
                <>
                  <Loader2 className="size-3.5 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Mail className="size-3.5" />
                  Resend verification
                </>
              )}
            </Button>
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}
