import { r as reactExports, j as jsxRuntimeExports } from "./index-C6iiAZEo.js";
import { a as cn } from "./zap-BDUlQSAU.js";
const GlassButton = reactExports.forwardRef(
  ({
    className,
    variant = "primary",
    size = "md",
    loading = false,
    children,
    disabled,
    ...props
  }, ref) => {
    const baseClass = "inline-flex items-center justify-center gap-2 font-display font-medium rounded-lg transition-smooth focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/60 disabled:opacity-50 disabled:cursor-not-allowed select-none";
    const variantClass = {
      primary: "gradient-primary text-white shadow-glass hover:shadow-glass-hover hover:opacity-90 glow-purple",
      secondary: "glass border-primary/20 text-foreground hover:border-primary/40 hover:bg-primary/10",
      ghost: "text-muted-foreground hover:text-foreground hover:bg-primary/10",
      danger: "bg-destructive/20 border border-destructive/30 text-destructive hover:bg-destructive/30",
      cyan: "bg-accent/20 border border-accent/30 text-accent hover:bg-accent/30 glow-cyan"
    }[variant];
    const sizeClass = {
      sm: "h-8 px-3 text-sm",
      md: "h-10 px-4 text-sm",
      lg: "h-12 px-6 text-base"
    }[size];
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "button",
      {
        ref,
        type: "button",
        className: cn(baseClass, variantClass, sizeClass, className),
        disabled: disabled || loading,
        ...props,
        children: [
          loading && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-4 w-4 rounded-full border-2 border-current border-t-transparent animate-spin" }),
          children
        ]
      }
    );
  }
);
GlassButton.displayName = "GlassButton";
export {
  GlassButton as G
};
