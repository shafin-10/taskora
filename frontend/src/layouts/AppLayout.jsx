import { useState } from "react";
import { Outlet } from "react-router";
import { AppSidebar } from "@/components/layout/AppSidebar";
import { MobileSidebar } from "@/components/layout/MobileSidebar";
import { AppHeader } from "@/components/layout/AppHeader";

export function AppLayout() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-surface text-foreground">
      {/* Desktop collapsible sidebar */}
      <AppSidebar />

      {/* Mobile slide-over drawer */}
      <MobileSidebar
        open={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
      />

      {/* Main content area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <AppHeader onOpenMobileMenu={() => setMobileMenuOpen(true)} />

        <main className="flex-1 overflow-y-auto">
          <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
