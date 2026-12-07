import { useMemo, useState } from "react";
import { formatDistanceToNow } from "date-fns";
import {
  AlertCircle,
  RefreshCw,
  Search,
  Trash2,
  UserPlus,
  Users,
} from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { EmptyState } from "@/components/shared/EmptyState";
import { InviteMemberDialog } from "@/features/members/components/InviteMemberDialog";
import { RemoveMemberDialog } from "@/features/members/components/RemoveMemberDialog";
import {
  useAddProjectMember,
  useProjectMembers,
  useRemoveProjectMember,
  useUpdateMemberRole,
} from "@/features/members/hooks";
import { ROLE_META, UserRoleEnum } from "@/constants/enums";
import { useAuthStore } from "@/stores/auth.store";
import { getApiErrorMessage } from "@/utils/api-error";
import { cn } from "@/lib/utils";

function getInitials(user) {
  const source = user?.fullName || user?.username || "?";
  return source
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

const ROLE_FILTERS = [
  { key: "all", label: "All" },
  { key: UserRoleEnum.ADMIN, label: "Admin" },
  { key: UserRoleEnum.PROJECT_ADMIN, label: "Project Admin" },
  { key: UserRoleEnum.MEMBER, label: "Member" },
];

export function ProjectMembersPanel({ projectId, role }) {
  const isAdmin = role === UserRoleEnum.ADMIN;
  const currentUser = useAuthStore((state) => state.user);

  const {
    data: members = [],
    isLoading,
    isError,
    error,
    refetch,
  } = useProjectMembers(projectId);

  const addMember = useAddProjectMember(projectId);
  const updateRole = useUpdateMemberRole(projectId);
  const removeMember = useRemoveProjectMember(projectId);

  const [searchQuery, setSearchQuery] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [inviteOpen, setInviteOpen] = useState(false);
  const [removingMember, setRemovingMember] = useState(null);

  const roleCounts = useMemo(() => {
    return members.reduce(
      (acc, m) => {
        if (m.role === UserRoleEnum.ADMIN) acc.admin += 1;
        else if (m.role === UserRoleEnum.PROJECT_ADMIN) acc.projectAdmin += 1;
        else acc.member += 1;
        return acc;
      },
      { admin: 0, projectAdmin: 0, member: 0 },
    );
  }, [members]);

  const filteredMembers = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return members.filter((member) => {
      if (roleFilter !== "all" && member.role !== roleFilter) {
        return false;
      }

      if (!query) return true;
      const fullName = member.user?.fullName?.toLowerCase() || "";
      const username = member.user?.username?.toLowerCase() || "";
      return fullName.includes(query) || username.includes(query);
    });
  }, [members, searchQuery, roleFilter]);

  if (isLoading) {
    return (
      <div className="space-y-3">
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-16 w-full" />
        <Skeleton className="h-16 w-full" />
        <Skeleton className="h-16 w-full" />
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-border bg-card px-6 py-12 text-center">
        <div className="mb-3 flex size-10 items-center justify-center rounded-full bg-destructive/10 text-destructive">
          <AlertCircle className="size-5" />
        </div>
        <h3 className="text-base font-semibold text-foreground">
          Failed to load team members
        </h3>
        <p className="mt-1 max-w-md text-sm text-muted-foreground">
          {getApiErrorMessage(error, "Could not fetch members for this project.")}
        </p>
        <Button
          variant="outline"
          size="sm"
          onClick={() => refetch()}
          className="mt-4"
        >
          <RefreshCw className="size-4" />
          Try again
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Role count summary */}
      <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
        <span className="rounded-md border border-border bg-card px-2.5 py-1 tabular-nums">
          Total: <strong className="text-foreground">{members.length}</strong>
        </span>
        <span className="rounded-md border border-border bg-card px-2.5 py-1 tabular-nums">
          Admin: <strong className="text-foreground">{roleCounts.admin}</strong>
        </span>
        <span className="rounded-md border border-border bg-card px-2.5 py-1 tabular-nums">
          Project Admin:{" "}
          <strong className="text-foreground">{roleCounts.projectAdmin}</strong>
        </span>
        <span className="rounded-md border border-border bg-card px-2.5 py-1 tabular-nums">
          Member:{" "}
          <strong className="text-foreground">{roleCounts.member}</strong>
        </span>
      </div>

      {/* Search, role filter & Invite button */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-1 flex-wrap items-center gap-2">
          <div className="relative w-full sm:max-w-xs">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search members..."
              className="pl-9"
            />
          </div>

          <div className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-border bg-card p-1">
            {ROLE_FILTERS.map((filter) => {
              const active = roleFilter === filter.key;
              return (
                <button
                  key={filter.key}
                  type="button"
                  onClick={() => setRoleFilter(filter.key)}
                  className={cn(
                    "rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
                    active
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        {isAdmin ? (
          <Button size="sm" onClick={() => setInviteOpen(true)}>
            <UserPlus className="size-4" />
            Invite Member
          </Button>
        ) : null}
      </div>

      {/* Member list */}
      {filteredMembers.length === 0 ? (
        <EmptyState
          icon={Users}
          title="No matching members"
          description="Try clearing your search or role filter."
          action={
            searchQuery || roleFilter !== "all" ? (
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  setSearchQuery("");
                  setRoleFilter("all");
                }}
              >
                Reset filters
              </Button>
            ) : null
          }
        />
      ) : (
        <div className="overflow-hidden rounded-xl border border-border bg-card">
          <ul className="divide-y divide-border">
            {filteredMembers.map((member) => {
              const user = member.user;
              const memberId = user?._id;
              const isSelf = Boolean(currentUser?._id && memberId === currentUser._id);
              const displayName = user?.fullName || user?.username || "Unknown";
              const roleInfo = ROLE_META[member.role] || {
                label: member.role,
                badgeVariant: "outline",
              };

              return (
                <li
                  key={memberId || member.createdAt}
                  className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <Avatar className="size-9">
                      {user?.avatar?.url ? (
                        <AvatarImage src={user.avatar.url} alt={displayName} />
                      ) : null}
                      <AvatarFallback className="text-xs font-medium">
                        {getInitials(user)}
                      </AvatarFallback>
                    </Avatar>

                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="truncate text-sm font-medium text-foreground">
                          {displayName}
                        </p>
                        {isSelf ? (
                          <Badge variant="outline" className="text-[10px]">
                            You
                          </Badge>
                        ) : null}
                      </div>
                      <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
                        {user?.username ? <span>@{user.username}</span> : null}
                        {member.createdAt ? (
                          <>
                            <span>&middot;</span>
                            <span>
                              Joined{" "}
                              {formatDistanceToNow(new Date(member.createdAt), {
                                addSuffix: true,
                              })}
                            </span>
                          </>
                        ) : null}
                      </div>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    {isAdmin && !isSelf && memberId ? (
                      <>
                        <select
                          aria-label={`Change role for ${displayName}`}
                          value={member.role}
                          disabled={updateRole.isPending}
                          onChange={(e) =>
                            updateRole.mutate({
                              userId: memberId,
                              newRole: e.target.value,
                            })
                          }
                          className="h-8 rounded-md border border-input bg-background px-2.5 text-xs text-foreground shadow-xs outline-none focus-visible:border-ring"
                        >
                          {Object.values(UserRoleEnum).map((roleKey) => (
                            <option key={roleKey} value={roleKey}>
                              {ROLE_META[roleKey].label}
                            </option>
                          ))}
                        </select>

                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => setRemovingMember(member)}
                          aria-label={`Remove ${displayName}`}
                          className="size-8 text-muted-foreground hover:text-destructive"
                        >
                          <Trash2 className="size-4" />
                        </Button>
                      </>
                    ) : (
                      <Badge variant={roleInfo.badgeVariant}>
                        {roleInfo.label}
                      </Badge>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* Invite & Remove dialogs */}
      <InviteMemberDialog
        open={inviteOpen}
        onOpenChange={setInviteOpen}
        onSubmit={(values) => addMember.mutateAsync(values)}
        isSubmitting={addMember.isPending}
      />

      <RemoveMemberDialog
        open={Boolean(removingMember)}
        onOpenChange={(open) => {
          if (!open) setRemovingMember(null);
        }}
        member={removingMember}
        onConfirm={() => removeMember.mutateAsync(removingMember.user._id)}
        isRemoving={removeMember.isPending}
      />
    </div>
  );
}
