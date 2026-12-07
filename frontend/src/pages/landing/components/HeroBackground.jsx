import { motion, useReducedMotion } from "motion/react";

export function HeroBackground() {
  const reduceMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      {/* Subtle architectural grid masked toward the center */}
      <div
        className="absolute inset-0 opacity-[0.45] dark:opacity-[0.28]"
        style={{
          backgroundImage:
            "linear-gradient(to right, var(--border) 1px, transparent 1px), linear-gradient(to bottom, var(--border) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(ellipse 75% 65% at 50% 28%, black 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 75% 65% at 50% 28%, black 35%, transparent 100%)",
        }}
      />

      {/* Primary Indigo ambient glow */}
      <motion.div
        animate={
          reduceMotion
            ? undefined
            : {
                x: [0, 36, -24, 0],
                y: [0, -20, 16, 0],
                scale: [1, 1.06, 0.96, 1],
              }
        }
        transition={{
          duration: 16,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -top-28 left-1/2 h-[28rem] w-[42rem] -translate-x-1/2 rounded-full bg-primary/14 blur-3xl dark:bg-primary/20"
      />

      {/* Secondary soft accent aura (left) */}
      <motion.div
        animate={
          reduceMotion
            ? undefined
            : {
                x: [0, -30, 20, 0],
                y: [0, 24, -14, 0],
              }
        }
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-36 -left-24 h-72 w-72 rounded-full bg-info/10 blur-3xl dark:bg-info/14"
      />

      {/* Tertiary soft accent aura (right) */}
      <motion.div
        animate={
          reduceMotion
            ? undefined
            : {
                x: [0, 28, -18, 0],
                y: [0, -18, 22, 0],
              }
        }
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute top-44 -right-24 h-80 w-80 rounded-full bg-primary/10 blur-3xl dark:bg-primary/15"
      />

      {/* Subtle animated horizontal grid beams */}
      {!reduceMotion ? (
        <>
          <motion.div
            initial={{ x: "-20%", opacity: 0 }}
            animate={{ x: "120%", opacity: [0, 0.9, 0.9, 0] }}
            transition={{
              duration: 7,
              repeat: Infinity,
              repeatDelay: 3,
              ease: "easeInOut",
            }}
            className="absolute top-[112px] left-0 h-px w-48 bg-gradient-to-r from-transparent via-primary/70 to-transparent"
          />

          <motion.div
            initial={{ x: "120%", opacity: 0 }}
            animate={{ x: "-20%", opacity: [0, 0.75, 0.75, 0] }}
            transition={{
              duration: 8.5,
              delay: 2.5,
              repeat: Infinity,
              repeatDelay: 4,
              ease: "easeInOut",
            }}
            className="absolute top-[280px] left-0 h-px w-56 bg-gradient-to-r from-transparent via-primary/55 to-transparent"
          />
        </>
      ) : null}

      {/* Smooth bottom fade into page background */}
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </div>
  );
}
