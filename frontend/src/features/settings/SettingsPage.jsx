import { useState } from "react";
import { LogOut, SlidersHorizontal, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PageHeader } from "@/components/shared/PageHeader";
import { AccountInfoCard } from "@/features/settings/components/AccountInfoCard";
import { ChangePasswordCard } from "@/features/settings/components/ChangePasswordCard";
import { PreferencesCard } from "@/features/settings/components/PreferencesCard";
import { useLogout } from "@/features/auth/hooks";
import { cn } from "@/lib/utils";

const SETTINGS_TABS = [
  { id: "account", label: "Profile & Security", icon: User },
  { id: "preferences", label: "Preferences", icon: SlidersHorizontal },
];

export function SettingsPage() {
  const [activeTab, setActiveTab] = useState("account");
  const logoutMutation = useLogout();

  return (
    <div>
      <PageHeader
        title="Settings"
        description="Manage your account details, password security, and workspace preferences."
      />

      {/* Tabs */}
      <div className="mb-6 border-b border-border">
        <nav aria-label="Settings sections" className="-mb-px flex gap-1">
          {SETTINGS_TABS.map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "inline-flex items-center gap-2 border-b-2 px-3.5 py-2.5 text-sm font-medium transition-colors",
                  active
                    ? "border-primary text-foreground"
                    : "border-transparent text-muted-foreground hover:border-border hover:text-foreground",
                )}
              >
                <Icon className="size-4" />
                {tab.label}
              </button>
            );
          })}
        </nav>
      </div>

      <div className="max-w-3xl space-y-6">
        {activeTab === "account" ? (
          <>
            <AccountInfoCard />
            <ChangePasswordCard />
            <Card>
              <CardHeader>
                <CardTitle>Session</CardTitle>
                <CardDescription>
                  Sign out of Taskora on this browser and clear your active
                  session cookies.
                </CardDescription>
              </CardHeader>
              <CardContent className="flex justify-end">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  disabled={logoutMutation.isPending}
                  onClick={() => logoutMutation.mutate()}
                >
                  <LogOut className="size-4" />
                  {logoutMutation.isPending ? "Signing out..." : "Sign out"}
                </Button>
              </CardContent>
            </Card>
          </>
        ) : (
          <PreferencesCard />
        )}
      </div>
    </div>
  );
}
