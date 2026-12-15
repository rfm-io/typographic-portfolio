import { lazy, Suspense, useEffect, useLayoutEffect } from "react";
import { Switch, Route, Router as WouterRouter } from "wouter";
import { PortfolioRoutes, usePortfolioRoute } from "@/hooks/use-portfolio-route";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";

import Home from "@/pages/Home";
import Project from "@/pages/Project";
import NotFound from "@/pages/not-found";
import { portfolioProjects } from "@/data/portfolio-projects";

// Dev-only UI inventory; dropped from production builds.
const UiKit = import.meta.env.DEV ? lazy(() => import("@/pages/UiKit")) : null;

function RetiredAboutRoute() {
  useEffect(() => {
    window.location.replace("/");
  }, []);
  return null;
}

function Router() {
  const [path] = usePortfolioRoute();
  useLayoutEffect(() => {
    const project = portfolioProjects.find(({ id }) => path === `/project/${id}`);
    document.title = project
      ? `${project.label} — Roque Montez`
      : "Roque Montez — Portfolio";
  }, [path]);

  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/project/:id" component={Project} />
      <Route path="/about" component={RetiredAboutRoute} />
      {UiKit && (
        <Route path="/ui">
          <Suspense fallback={null}><UiKit /></Suspense>
        </Route>
      )}
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  useLayoutEffect(() => {
    // The portfolio restores its own position, including its mobile panes.
    // Prevent the browser's delayed history restoration from overwriting it.
    const previous = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    return () => {
      window.history.scrollRestoration = previous;
    };
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <PortfolioRoutes>
          <WouterRouter hook={usePortfolioRoute}>
            <Router />
          </WouterRouter>
        </PortfolioRoutes>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
