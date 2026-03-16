import * as React from "react";
import { cn } from "@/lib/utils";

const Badge = ({
  className,
  variant = "default",
  ...props
}: React.HTMLAttributes<HTMLDivElement> & {
  variant?: "default" | "secondary" | "destructive" | "outline" | "success" | "blue" | "purple";
}) => {
  const variants = {
    default: "bg-slate-800 text-slate-100",
    secondary: "bg-slate-700 text-slate-300",
    destructive: "bg-red-500/10 text-red-500 border border-red-500/20",
    outline: "border border-slate-700 text-slate-400",
    success: "bg-emerald-500/10 text-emerald-500 border border-emerald-500/20",
    blue: "bg-blue-500/10 text-blue-500 border border-blue-500/20",
    purple: "bg-purple-500/10 text-purple-500 border border-purple-500/20",
  };

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-bold transition-colors uppercase tracking-wider",
        variants[variant],
        className
      )}
      {...props}
    />
  );
};

export { Badge };
