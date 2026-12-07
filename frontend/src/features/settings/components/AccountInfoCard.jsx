import { useRef } from "react";
import { format } from "date-fns";
import { toast } from "sonner";
import {
  Camera,
  CheckCircle2,
  Loader2,
  Mail,
  ShieldAlert,
} from "lucide-react";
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
import {
  useResendVerification,
  useUpdateAvatar,
} from "@/features/auth/hooks";
import { useAuthStore } from "@/stores/auth.store";

const MAX_AVATAR_BYTES = 1 * 1000 * 1000; // 1 MB (matches backend Multer limit)
const ALLOWED_TYPES = ["image/jpeg", "image/jpg", "image/png", "image/webp", "image/gif"];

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
  const updateAvatar = useUpdateAvatar();
  const fileInputRef = useRef(null);

  const displayName = user?.fullName || user?.username || "Workspace User";
  const isVerified = Boolean(user?.isEmailVerified);

  const handleAvatarFileChange = (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    if (!ALLOWED_TYPES.includes(file.type)) {
      toast.error("Please select a JPG, PNG, WEBP, or GIF image.");
      return;
    }

    if (file.size > MAX_AVATAR_BYTES) {
      toast.error("Image must be 1 MB or smaller.");
      return;
    }

    updateAvatar.mutate(file);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Profile Information</CardTitle>
        <CardDescription>
          Your Taskora account details synced from the server.
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-4">
            <div className="relative">
              <Avatar className="size-16 border border-border">
                {user?.avatar?.url ? (
                  <AvatarImage src={user.avatar.url} alt={displayName} />
                ) : null}
                <AvatarFallback className="bg-primary/10 text-base font-semibold text-primary">
                  {getInitials(user)}
                </AvatarFallback>
              </Avatar>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={updateAvatar.isPending}
                aria-label="Upload profile picture"
                className="absolute -right-1 -bottom-1 flex size-7 items-center justify-center rounded-full border border-border bg-card text-foreground shadow-xs transition-colors hover:bg-accent disabled:opacity-50"
              >
                {updateAvatar.isPending ? (
                  <Loader2 className="size-3.5 animate-spin" />
                ) : (
                  <Camera className="size-3.5" />
                )}
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/png,image/jpeg,image/webp,image/gif"
                onChange={handleAvatarFileChange}
                className="hidden"
              />
            </div>

            <div className="min-w-0">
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

          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={updateAvatar.isPending}
            onClick={() => fileInputRef.current?.click()}
          >
            {updateAvatar.isPending ? (
              <>
                <Loader2 className="size-3.5 animate-spin" />
                Uploading...
              </>
            ) : (
              <>
                <Camera className="size-3.5" />
                Change photo
              </>
            )}
          </Button>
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
