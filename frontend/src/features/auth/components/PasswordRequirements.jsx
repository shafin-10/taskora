import { Check, Circle } from "lucide-react";
import { cn } from "@/lib/utils";

const RULES = [
  { label: "8–64 characters", test: (v) => v.length >= 8 && v.length <= 64 },
  { label: "One uppercase letter", test: (v) => /[A-Z]/.test(v) },
  { label: "One lowercase letter", test: (v) => /[a-z]/.test(v) },
  { label: "One number", test: (v) => /[0-9]/.test(v) },
  { label: "One special character", test: (v) => /[^A-Za-z0-9]/.test(v) },
];

export function PasswordRequirements({ value = "" }) {
  if (!value) return null;

  return (
    <ul className="mt-2 grid grid-cols-1 gap-1.5 rounded-md border border-border bg-surface p-2.5 text-xs sm:grid-cols-2">
      {RULES.map((rule) => {
        const met = rule.test(value);
        return (
          <li
            key={rule.label}
            className={cn(
              "flex items-center gap-1.5 transition-colors",
              met ? "text-success" : "text-muted-foreground",
            )}
          >
            {met ? (
              <Check className="size-3.5 shrink-0" />
            ) : (
              <Circle className="size-3 shrink-0 opacity-50" />
            )}
            <span>{rule.label}</span>
          </li>
        );
      })}
    </ul>
  );
}
