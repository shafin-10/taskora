"use client";

import { useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "motion/react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

function getInitials(name = "?") {
  return name
    .split(" ")
    .map((p) => p[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
}

export function AnimatedTooltip({ items = [], avatarClassName = "size-8" }) {
  const [hoveredId, setHoveredId] = useState(null);
  const reduceMotion = useReducedMotion();

  const springConfig = { stiffness: 100, damping: 15 };
  const x = useMotionValue(0);

  const rotate = useSpring(
    useTransform(x, [-100, 100], [-45, 45]),
    springConfig,
  );
  const translateX = useSpring(
    useTransform(x, [-100, 100], [-50, 50]),
    springConfig,
  );

  const handleMouseMove = (event) => {
    if (reduceMotion) return;
    const halfWidth = event.currentTarget.offsetWidth / 2;
    x.set(event.nativeEvent.offsetX - halfWidth);
  };

  return (
    <div className="inline-flex items-center">
      {items.map((item, idx) => (
        <div
          key={item.id ?? item.name}
          className={cn(
            "group relative",
            items.length > 1 && idx > 0 && "-ml-2",
          )}
          onMouseEnter={() => setHoveredId(item.id ?? item.name)}
          onMouseLeave={() => setHoveredId(null)}
        >
          <AnimatePresence>
            {hoveredId === (item.id ?? item.name) ? (
              <motion.div
                initial={
                  reduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 14, scale: 0.7 }
                }
                animate={
                  reduceMotion
                    ? { opacity: 1 }
                    : {
                        opacity: 1,
                        y: 0,
                        scale: 1,
                        transition: {
                          type: "spring",
                          stiffness: 260,
                          damping: 14,
                        },
                      }
                }
                exit={
                  reduceMotion
                    ? { opacity: 0 }
                    : { opacity: 0, y: 12, scale: 0.7 }
                }
                style={
                  reduceMotion
                    ? { whiteSpace: "nowrap" }
                    : {
                        translateX,
                        rotate,
                        whiteSpace: "nowrap",
                      }
                }
                className="pointer-events-none absolute -top-14 left-1/2 z-50 flex -translate-x-1/2 flex-col items-center justify-center rounded-md bg-neutral-950 px-3.5 py-1.5 text-xs shadow-xl ring-1 ring-white/10"
              >
                <div className="absolute inset-x-6 -bottom-px z-30 h-px w-[35%] bg-gradient-to-r from-transparent via-primary to-transparent" />
                <div className="absolute -bottom-px left-6 z-30 h-px w-[45%] bg-gradient-to-r from-transparent via-amber-500 to-transparent" />
                <div className="relative z-30 text-xs font-semibold text-white">
                  {item.name}
                </div>
                {item.designation ? (
                  <div className="text-[11px] text-neutral-300">
                    {item.designation}
                  </div>
                ) : null}
              </motion.div>
            ) : null}
          </AnimatePresence>

          <div
            onMouseMove={handleMouseMove}
            className="transition-transform duration-200 group-hover:z-30 group-hover:scale-105"
          >
            <Avatar
              className={cn(
                "border-2 border-card transition-colors group-hover:border-primary/50",
                avatarClassName,
              )}
            >
              {item.image ? (
                <AvatarImage src={item.image} alt={item.name} />
              ) : null}
              <AvatarFallback className="bg-primary/10 text-[10px] font-semibold text-primary">
                {getInitials(item.name)}
              </AvatarFallback>
            </Avatar>
          </div>
        </div>
      ))}
    </div>
  );
}
