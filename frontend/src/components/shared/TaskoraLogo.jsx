import { cn } from "@/lib/utils";

export function TaskoraLogo({ className, showWordmark = true }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <span className="flex size-7 items-center justify-center rounded-md bg-primary text-primary-foreground shadow-xs">
        <svg
          viewBox="0 0 24 24"
          fill="none"
          className="size-4"
          aria-hidden="true"
        >
          <rect
            x="3"
            y="3"
            width="7.5"
            height="7.5"
            rx="1.75"
            fill="currentColor"
          />
          <rect
            x="13.5"
            y="3"
            width="7.5"
            height="7.5"
            rx="1.75"
            fill="currentColor"
            fillOpacity="0.45"
          />
          <rect
            x="3"
            y="13.5"
            width="7.5"
            height="7.5"
            rx="1.75"
            fill="currentColor"
            fillOpacity="0.45"
          />
          <path
            d="M14.25 17.25L16.35 19.35L20.5 15"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </span>
      {showWordmark ? (
        <span className="text-base font-semibold tracking-tight text-foreground">
          Taskora
        </span>
      ) : null}
    </span>
  );
}
