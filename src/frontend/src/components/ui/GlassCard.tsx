import { cn } from "@/lib/utils";
import { type HTMLAttributes, forwardRef } from "react";

interface GlassCardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "sm" | "lg" | "elevated";
  hover?: boolean;
  glow?: boolean;
}

const GlassCard = forwardRef<HTMLDivElement, GlassCardProps>(
  (
    {
      className,
      variant = "default",
      hover = false,
      glow = false,
      children,
      ...props
    },
    ref,
  ) => {
    const variantClass = {
      default: "glass",
      sm: "glass-sm",
      lg: "glass-lg",
      elevated: "glass-lg shadow-glass-elevated",
    }[variant];

    return (
      <div
        ref={ref}
        className={cn(
          variantClass,
          "rounded-xl",
          hover &&
            "transition-smooth cursor-pointer hover:shadow-glass-hover hover:-translate-y-0.5",
          glow && "shadow-glow-sm",
          className,
        )}
        {...props}
      >
        {children}
      </div>
    );
  },
);

GlassCard.displayName = "GlassCard";

export { GlassCard };
