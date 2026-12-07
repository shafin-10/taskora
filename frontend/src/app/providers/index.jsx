import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "sonner";
import { queryClient } from "@/lib/queryClient";
import { ThemeProvider } from "@/app/providers/ThemeProvider";
import { AuthProvider } from "@/app/providers/AuthProvider";
import { useUIStore } from "@/stores/ui.store";

export function AppProviders({ children }) {
  const theme = useUIStore((state) => state.theme);

  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <AuthProvider>
          {children}
          <Toaster
            theme={theme}
            position="bottom-right"
            richColors
            closeButton
          />
        </AuthProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}
