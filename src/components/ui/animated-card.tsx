"use client";

import type { ReactNode } from "react";
import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";

const useMouse = () => {
  const [mouse, setMouse] = useState<{
    elementX: number | null;
    elementY: number | null;
  }>({
    elementX: null,
    elementY: null,
  });

  const parentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (event: MouseEvent) => {
      if (parentRef.current) {
        const { left, top } = parentRef.current.getBoundingClientRect();
        setMouse({
          elementX: event.clientX - left,
          elementY: event.clientY - top,
        });
      }
    };

    const handleMouseLeave = () => {
      setMouse({
        elementX: null,
        elementY: null,
      });
    };

    const currentRef = parentRef.current;
    if (currentRef) {
      currentRef.addEventListener("mousemove", handleMouseMove);
      currentRef.addEventListener("mouseleave", handleMouseLeave);
    }

    return () => {
      if (currentRef) {
        currentRef.removeEventListener("mousemove", handleMouseMove);
        currentRef.removeEventListener("mouseleave", handleMouseLeave);
      }
    };
  }, []);

  return [mouse, parentRef] as const;
};

export const AnimatedCard = ({
  circleSize = 400,
  className,
  children,
}: {
  circleSize?: number;
  children?: ReactNode;
  className?: string;
}) => {
  const [mouse, parentRef] = useMouse();

  return (
    <div
      className={cn(
        "group relative transform-gpu overflow-hidden rounded-2xl transition-transform hover:scale-[1.02] active:scale-95",
        className
      )}
      ref={parentRef}
    >
      <div
        className={cn(
          "absolute -translate-x-1/2 -translate-y-1/2 transform-gpu rounded-full transition-transform duration-500 group-hover:scale-[3]",
          mouse.elementX === null || mouse.elementY === null
            ? "opacity-0"
            : "opacity-100"
        )}
        style={{
          maskImage: `radial-gradient(${circleSize / 2}px circle at center, white, transparent)`,
          width: `${circleSize}px`,
          height: `${circleSize}px`,
          left: `${mouse.elementX}px`,
          top: `${mouse.elementY}px`,
          background: "linear-gradient(135deg, #3BC4F2, #7A69F9, #F26378, #F5833F)",
        }}
      />
      {children}
    </div>
  );
};