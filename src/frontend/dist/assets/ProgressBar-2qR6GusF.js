import { j as jsxRuntimeExports } from "./index-C6iiAZEo.js";
import { a as cn } from "./zap-BDUlQSAU.js";
function ProgressBar({
  value,
  max = 100,
  variant = "gradient",
  showLabel = false,
  label,
  className,
  trackClassName
}) {
  const percentage = Math.min(Math.max(value / max * 100, 0), 100);
  const fillClass = {
    purple: "bg-primary",
    cyan: "bg-accent",
    gradient: "gradient-primary",
    thin: "gradient-primary"
  }[variant];
  const heightClass = variant === "thin" ? "h-1" : "h-2";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: cn("w-full", className), children: [
    (showLabel || label) && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between items-center mb-1.5", children: [
      label && /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: label }),
      showLabel && /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs font-medium text-foreground ml-auto", children: [
        Math.round(percentage),
        "%"
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      "div",
      {
        className: cn(
          "w-full rounded-full overflow-hidden",
          heightClass,
          "bg-muted/50",
          trackClassName
        ),
        role: "progressbar",
        "aria-valuenow": percentage,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        tabIndex: 0,
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: cn(
              "h-full rounded-full transition-all duration-700 ease-out",
              fillClass
            ),
            style: { width: `${percentage}%` }
          }
        )
      }
    )
  ] });
}
export {
  ProgressBar as P
};
