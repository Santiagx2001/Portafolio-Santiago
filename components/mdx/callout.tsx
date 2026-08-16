"use client";

import type { ReactNode } from "react";
import { AlertCircle, CheckCircle, Info, Lightbulb } from "lucide-react";

interface CalloutProps {
  type?: "info" | "warning" | "success" | "tip";
  children: ReactNode;
}

const icons = {
  info: Info,
  warning: AlertCircle,
  success: CheckCircle,
  tip: Lightbulb,
};

const styles = {
  info: "border-blue-500/30 bg-blue-500/5 text-blue-400",
  warning: "border-amber-500/30 bg-amber-500/5 text-amber-400",
  success: "border-green-500/30 bg-green-500/5 text-green-400",
  tip: "border-accent/30 bg-accent/5 text-accent",
};

export function Callout({ type = "info", children }: CalloutProps): ReactNode {
  const Icon = icons[type];
  const style = styles[type];

  return (
    <div className={`my-6 rounded-lg border-l-4 p-4 ${style}`}>
      <div className="flex gap-3">
        <Icon className="h-5 w-5 shrink-0 mt-0.5" />
        <div className="flex-1 text-sm leading-relaxed text-foreground/80">
          {children}
        </div>
      </div>
    </div>
  );
}
