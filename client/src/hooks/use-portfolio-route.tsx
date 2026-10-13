import { createContext, useContext, useLayoutEffect, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { navigate } from "wouter/use-browser-location";

export const routePresentation = { active: false, keyboard: false, history: false };
const LocationContext = createContext<[string, typeof navigate]>([location.pathname, navigate]);
export const usePortfolioRoute = () => useContext(LocationContext);
const supported = (path: string) => path === "/" || /^\/project\/[^/]+$/.test(path);
const pagePositions = new Map<string, { y: number; rail: number }>();
const readingRail = "[data-project-scroll], [data-about-scroll]";

export function restorePagePosition(path: string) {
  const position = routePresentation.history ? pagePositions.get(path) : undefined;
  window.scrollTo({ top: position?.y ?? 0, behavior: "instant" });
  const rail = document.querySelector<HTMLElement>(readingRail);
  if (rail) rail.scrollTop = position?.rail ?? 0;
}

/** Observe Wouter's ordinary history events, never intercept links or retain route trees. */
export function PortfolioRoutes({ children }: { children: ReactNode }) {
  const [path, setPath] = useState(location.pathname);
  useLayoutEffect(() => {
    let currentPath = location.pathname;
    let keyboard = false;
    const key = () => { keyboard = true; };
    const pointer = () => { keyboard = false; };
    const change = (event: Event) => {
      const destination = location.pathname;
      if (destination === currentPath) return;
      const source = currentPath;
      currentPath = destination;
      window.dispatchEvent(new Event("portfolio-save-position"));
      pagePositions.set(source, {
        y: scrollY,
        rail: document.querySelector<HTMLElement>(readingRail)?.scrollTop ?? 0,
      });
      routePresentation.active = supported(source) && supported(destination);
      routePresentation.keyboard = keyboard;
      routePresentation.history = event.type === "popstate";
      // Incoming-only presentation: source snapshots overlap unrelated columns
      // and delay the commit. Keep the handoff immediate and the header clear.
      flushSync(() => setPath(destination));
      const focused = document.activeElement;
      if (keyboard && (focused === document.body || !focused?.isConnected)) {
        document.querySelector<HTMLElement>("#project-top, #portfolio-top")?.focus({ preventScroll: true });
      }
    };
    window.addEventListener("keydown", key, true);
    window.addEventListener("pointerdown", pointer, true);
    for (const event of ["pushState", "replaceState", "popstate"]) window.addEventListener(event, change);
    return () => {
      window.removeEventListener("keydown", key, true);
      window.removeEventListener("pointerdown", pointer, true);
      for (const event of ["pushState", "replaceState", "popstate"]) window.removeEventListener(event, change);
    };
  }, []);
  return <LocationContext.Provider value={[path, navigate]}>{children}</LocationContext.Provider>;
}
