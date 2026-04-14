import { cn } from "@/lib/utils";

interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  label?: string;
}

export function LoadingSpinner({
  size = "md",
  className,
  label,
}: LoadingSpinnerProps) {
  const sizeClass = {
    sm: "h-4 w-4 border-2",
    md: "h-8 w-8 border-2",
    lg: "h-12 w-12 border-3",
  }[size];

  return (
    <output
      className={cn(
        "flex flex-col items-center justify-center gap-3",
        className,
      )}
    >
      <div
        className={cn(
          "rounded-full border-primary/20 border-t-primary animate-spin",
          sizeClass,
        )}
      />
      {label && (
        <p className="text-sm text-muted-foreground animate-pulse">{label}</p>
      )}
      <span className="sr-only">{label ?? "Loading..."}</span>
    </output>
  );
}

export function PageLoader() {
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="flex flex-col items-center gap-6">
        <div className="relative">
          <div className="h-16 w-16 rounded-full border-2 border-primary/20 border-t-primary animate-spin" />
          <div className="absolute inset-2 rounded-full border-2 border-accent/20 border-b-accent animate-spin [animation-direction:reverse] [animation-duration:0.8s]" />
        </div>
        <p className="text-muted-foreground text-sm font-display">Loading...</p>
      </div>
    </div>
  );
}

export function SkeletonCard({ className }: { className?: string }) {
  return (
    <div
      className={cn("glass rounded-xl p-5 space-y-3 animate-pulse", className)}
    >
      <div className="h-4 bg-muted/50 rounded-full w-3/4" />
      <div className="h-3 bg-muted/30 rounded-full w-full" />
      <div className="h-3 bg-muted/30 rounded-full w-5/6" />
      <div className="h-8 bg-muted/20 rounded-lg mt-4" />
    </div>
  );
}
