import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { HeroBackground } from "@/pages/landing/components/HeroBackground";

// Plays once per page load (replays on full browser refresh, skips on SPA back-navigation)
let hasPlayedIntro = false;

export function IntroOverlay() {
  const reduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => !hasPlayedIntro);

  useEffect(() => {
    if (!visible) return undefined;

    if (reduceMotion) {
      hasPlayedIntro = true;
      setVisible(false);
      return undefined;
    }

    const dismiss = () => {
      hasPlayedIntro = true;
      setVisible(false);
    };

    const timer = setTimeout(dismiss, 1850);

    const handleKeyDown = (event) => {
      if (event.key === "Escape") dismiss();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [visible, reduceMotion]);

  const handleSkip = () => {
    hasPlayedIntro = true;
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          key="taskora-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          onClick={handleSkip}
          role="presentation"
          className="fixed inset-0 z-50 flex cursor-pointer items-center justify-center overflow-hidden bg-background"
        >
          <HeroBackground />

          <div className="relative z-10 flex flex-col items-center px-6 text-center">
            {/* Animated Taskora Icon */}
            <motion.div
              initial={{ opacity: 0, scale: 0.72, rotate: -8 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{
                type: "spring",
                stiffness: 260,
                damping: 20,
                duration: 0.6,
              }}
              className="relative flex size-16 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/25"
            >
              {/* Soft expanding Indigo ring */}
              <motion.span
                initial={{ opacity: 0.6, scale: 0.9 }}
                animate={{ opacity: 0, scale: 1.65 }}
                transition={{ duration: 1.1, delay: 0.25, ease: "easeOut" }}
                className="pointer-events-none absolute inset-0 rounded-2xl border-2 border-primary"
              />

              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="size-9"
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
                <motion.path
                  d="M14.25 17.25L16.35 19.35L20.5 15"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.55, delay: 0.35, ease: "easeOut" }}
                />
              </svg>
            </motion.div>

            {/* Wordmark & Tagline */}
            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.3, ease: "easeOut" }}
              className="mt-5 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl"
            >
              Taskora
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.48, ease: "easeOut" }}
              className="mt-1.5 text-sm text-muted-foreground"
            >
              Every project. Every task. One workspace.
            </motion.p>

            {/* Subtle Indigo loading sweep */}
            <div className="mt-6 h-1 w-32 overflow-hidden rounded-full bg-secondary">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.4, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                style={{ transformOrigin: "0% 50%" }}
                className="h-full w-full rounded-full bg-primary"
              />
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
