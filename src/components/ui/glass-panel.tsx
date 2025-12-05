import { cn } from "@/lib/utils";
import type { HTMLAttributes } from "react";

type GlassPanelProps = HTMLAttributes<HTMLDivElement>;

export function GlassPanel({ className, children, ...props }: GlassPanelProps) {
  return (
    <div
      className={cn(
        "bg-black/20 backdrop-blur-md border border-white/10 rounded-xl shadow-lg",
        className
      )}
      {...props}
    >
      {children}
    </div>
  );
}
