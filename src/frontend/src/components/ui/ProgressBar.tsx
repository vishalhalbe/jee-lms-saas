import { cn } from "@/lib/utils";

interface ProgressBarProps {
  value: number;
  max?: number;
  variant?: "purple" | "cyan" | "gradient" | "thin";
  showLabel?: boolean;
  label?: string;
  className?: string;
  trackClassName?: string;
}

export function ProgressBar({
  value,
  max = 100,
  variant = "gradient",
  showLabel = false,
  label,
  className,
  trackClassName,
}: ProgressBarProps) {
  const percentage = Math.min(Math.max((value / max) * 100, 0), 100);

  const fillClass = {
    purple: "bg-primary",
    cyan: "bg-accent",
    gradient: "gradient-primary",
    thin: "gradient-primary",
  }[variant];

  const heightClass = variant === "thin" ? "h-1" : "h-2";

  return (
    <div className={cn("w-full", className)}>
      {(showLabel || label) && (
        <div className="flex justify-between items-center mb-1.5">
          {label && (
            <span className="text-xs text-muted-foreground">{label}</span>
          )}
          {showLabel && (
            <span className="text-xs font-medium text-foreground ml-auto">
              {Math.round(percentage)}%
            </span>
          )}
        </div>
      )}
      <div
        className={cn(
          "w-full rounded-full overflow-hidden",
          heightClass,
          "bg-muted/50",
          trackClassName,
        )}
        role="progressbar"
        aria-valuenow={percentage}
        aria-valuemin={0}
        aria-valuemax={100}
        tabIndex={0}
      >
        <div
          className={cn(
            "h-full rounded-full transition-all duration-700 ease-out",
            fillClass,
          )}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
