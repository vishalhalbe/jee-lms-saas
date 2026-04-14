import { PageLoader } from "@/components/ui/LoadingSpinner";
import {
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";
import { useEffect } from "react";
import { Suspense, lazy } from "react";

// Lazy page imports
const Landing = lazy(() => import("@/pages/Landing"));
const Login = lazy(() => import("@/pages/Login"));
const Signup = lazy(() => import("@/pages/Signup"));
const Dashboard = lazy(() => import("@/pages/Dashboard"));
const Practice = lazy(() => import("@/pages/Practice"));
const Topics = lazy(() => import("@/pages/Topics"));
const Leaderboard = lazy(() => import("@/pages/Leaderboard"));
const Subscription = lazy(() => import("@/pages/Subscription"));
const AdminDashboard = lazy(() => import("@/pages/AdminDashboard"));
const AdminEditor = lazy(() => import("@/pages/AdminEditor"));
const AdminAnalytics = lazy(() => import("@/pages/AdminAnalytics"));

// Root route
const rootRoute = createRootRoute({
  component: () => (
    <Suspense fallback={<PageLoader />}>
      <Outlet />
    </Suspense>
  ),
});

// Route definitions
const landingRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: Landing,
});
const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  component: Login,
});
const signupRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/signup",
  component: Signup,
});
const dashboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/dashboard",
  component: Dashboard,
});
const practiceRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/practice",
  component: Practice,
});
const topicsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/topics",
  component: Topics,
});
const leaderboardRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/leaderboard",
  component: Leaderboard,
});
const subscriptionRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/subscription",
  component: Subscription,
});
const adminRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin",
  component: AdminDashboard,
});
const adminEditorRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/editor",
  component: AdminEditor,
});
const adminEditorEditRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/editor/$questionId",
  component: AdminEditor,
});
const adminAnalyticsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/admin/analytics",
  component: AdminAnalytics,
});

const routeTree = rootRoute.addChildren([
  landingRoute,
  loginRoute,
  signupRoute,
  dashboardRoute,
  practiceRoute,
  topicsRoute,
  leaderboardRoute,
  subscriptionRoute,
  adminRoute,
  adminEditorRoute,
  adminEditorEditRoute,
  adminAnalyticsRoute,
]);

const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  // Enforce dark mode
  useEffect(() => {
    document.documentElement.classList.add("dark");
  }, []);

  return <RouterProvider router={router} />;
}
