import { cn } from "@/lib/utils";
import { Link, useLocation, useNavigate } from "@tanstack/react-router";
import {
  BarChart3,
  BookOpen,
  ChevronRight,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  Shield,
  X,
  Zap,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const navLinks = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { to: "/admin/editor", label: "Questions", icon: BookOpen },
  { to: "/admin/analytics", label: "Analytics", icon: BarChart3 },
];

interface AdminLayoutProps {
  children: React.ReactNode;
}

export function AdminLayout({ children }: AdminLayoutProps) {
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);

  const isActive = (to: string) => {
    if (to === "/admin") return location.pathname === "/admin";
    return location.pathname.startsWith(to);
  };

  const handleSettings = () => {
    toast.info("Settings coming soon — stay tuned!");
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Admin Navbar */}
      <header
        className="fixed top-0 left-0 right-0 z-40 glass-nav"
        data-ocid="admin-nav"
      >
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="h-8 w-8 rounded-lg gradient-primary flex items-center justify-center shadow-glow-sm group-hover:shadow-glow-lg transition-smooth">
                <Zap className="h-4 w-4 text-white" />
              </div>
              <span className="font-display font-bold text-lg gradient-text">
                JEE Prep
              </span>
            </Link>
            <ChevronRight className="h-4 w-4 text-muted-foreground/40" />
            <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-red-500/15 border border-red-500/25 text-red-300 text-xs font-display font-semibold">
              <Shield className="h-3.5 w-3.5" />
              Admin Panel
            </span>
          </div>

          {/* Desktop nav */}
          <nav
            className="hidden md:flex items-center gap-1"
            aria-label="Admin navigation"
          >
            {navLinks.map(({ to, label, icon: Icon }) => {
              const active = isActive(to);
              return (
                <Link
                  key={`${to}-${label}`}
                  to={to}
                  className={cn(
                    "flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-display font-medium transition-smooth",
                    active
                      ? "gradient-primary text-white shadow-glow-sm"
                      : "text-muted-foreground hover:text-foreground hover:bg-muted/30",
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </Link>
              );
            })}
            <button
              type="button"
              onClick={handleSettings}
              className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-display font-medium text-muted-foreground hover:text-foreground hover:bg-muted/30 transition-smooth"
            >
              <Settings className="h-4 w-4" />
              Settings
            </button>
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 glass px-3 py-1.5 rounded-lg">
              <div className="h-7 w-7 rounded-full bg-red-500/20 border border-red-500/30 flex items-center justify-center text-xs font-bold text-red-300">
                AD
              </div>
              <span className="text-sm font-display text-foreground">
                Admin
              </span>
            </div>

            <button
              type="button"
              onClick={() => navigate({ to: "/dashboard" })}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-lg glass text-xs font-display text-muted-foreground hover:text-foreground hover:border-primary/30 transition-smooth"
            >
              Student View
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden p-2 rounded-lg glass hover:border-primary/30 transition-smooth"
              aria-label="Toggle mobile menu"
            >
              {mobileOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        {mobileOpen && (
          <div className="md:hidden border-t border-border/20 bg-background/95 backdrop-blur-xl animate-slide-down">
            <nav className="px-4 py-3 space-y-1">
              {navLinks.map(({ to, label, icon: Icon }) => {
                const active = isActive(to);
                return (
                  <Link
                    key={`mobile-${to}-${label}`}
                    to={to}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-display font-medium transition-smooth",
                      active
                        ? "gradient-primary text-white shadow-glow-sm"
                        : "text-muted-foreground hover:text-foreground hover:bg-muted/30",
                    )}
                  >
                    <Icon className="h-4 w-4" />
                    {label}
                  </Link>
                );
              })}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  handleSettings();
                }}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-muted-foreground hover:text-foreground hover:bg-muted/30 transition-smooth"
              >
                <Settings className="h-4 w-4" />
                Settings
              </button>
              <button
                type="button"
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-smooth"
              >
                <LogOut className="h-4 w-4" />
                Sign out
              </button>
            </nav>
          </div>
        )}
      </header>

      {/* Main content */}
      <main className="flex-1 pt-16">{children}</main>

      {/* Footer */}
      <footer className="glass-nav border-t border-border/10 py-4">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()}. Built with love using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-primary/80 transition-colors"
            >
              caffeine.ai
            </a>
          </p>
        </div>
      </footer>
    </div>
  );
}
