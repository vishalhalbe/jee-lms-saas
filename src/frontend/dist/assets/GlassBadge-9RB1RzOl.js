import { j as jsxRuntimeExports } from "./index-C6iiAZEo.js";
import { a as cn } from "./zap-BDUlQSAU.js";
const subjectColors = {
  physics: "bg-violet-500/15 text-violet-300 border-violet-500/25",
  chemistry: "bg-cyan-500/15 text-cyan-300 border-cyan-500/25",
  mathematics: "bg-blue-500/15 text-blue-300 border-blue-500/25"
};
const difficultyColors = {
  Easy: "bg-green-500/15 text-green-300 border-green-500/25",
  Medium: "bg-yellow-500/15 text-yellow-300 border-yellow-500/25",
  Hard: "bg-red-500/15 text-red-300 border-red-500/25"
};
function Badge({
  className,
  variant = "subject",
  subject,
  difficulty,
  children
}) {
  const base = "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium border font-display";
  const variantClass = {
    subject: subject ? subjectColors[subject] : "bg-primary/15 text-primary border-primary/25",
    difficulty: difficulty ? difficultyColors[difficulty] : "bg-muted text-muted-foreground border-border",
    "high-yield": "bg-amber-500/15 text-amber-300 border-amber-500/25",
    pro: "gradient-primary text-white border-transparent",
    free: "bg-muted text-muted-foreground border-border",
    streak: "bg-orange-500/15 text-orange-300 border-orange-500/25",
    year: "bg-muted/50 text-muted-foreground border-border"
  }[variant];
  return /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: cn(base, variantClass, className), children });
}
export {
  Badge as B
};
