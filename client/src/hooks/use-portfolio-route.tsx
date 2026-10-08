import { createContext, useContext, useLayoutEffect, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { navigate } from "wouter/use-browser-location";
import { visibleTarget } from "@/lib/portfolio-motion";

export const routePresentation = { active: false, keyboard: false, history: false };
const LocationContext = createContext<[string, typeof navigate]>([location.pathname, navigate]);
export const usePortfolioRoute = () => useContext(LocationContext);
const supported = (path: string) => path === "/" || path === "/about" || /^\/project\/[^/]+$/.test(path);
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
    let generation = 0;
    let transition: {
      skipTransition(): void;
      ready: Promise<void>;
      updateCallbackDone: Promise<void>;
      finished: Promise<void>;
    } | undefined;
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const key = () => { keyboard = true; };
    const pointer = () => { keyboard = false; };
    const changedPreference = () => transition?.skipTransition();
    const change = (event: Event) => {
      const destination = location.pathname;
      if (destination === currentPath) return;
      const source = currentPath;
      currentPath = destination;
      const id = ++generation;
      transition?.skipTransition();
      window.dispatchEvent(new Event("portfolio-save-position"));
      pagePositions.set(source, {
        y: scrollY,
        rail: document.querySelector<HTMLElement>(readingRail)?.scrollTop ?? 0,
      });
      routePresentation.active = supported(source) && supported(destination);
      routePresentation.keyboard = keyboard;
      routePresentation.history = event.type === "popstate";
      const commit = () => {
        // A skipped transition can still invoke its update callback later.
        if (generation !== id) return;
        for (const element of outgoing) {
          if (element.style.getPropertyValue("view-transition-name").startsWith(`portfolio-${id}-`)) {
            element.style.removeProperty("view-transition-name");
          }
        }
        flushSync(() => setPath(destination));
        const focused = document.activeElement;
        if (keyboard && (focused === document.body || !focused?.isConnected)) {
          document.querySelector<HTMLElement>("#project-top, #portfolio-top, #about-top")?.focus({ preventScroll: true });
        }
      };
      const outgoing = routePresentation.active && !keyboard && !preference.matches
        ? Array.from(document.querySelectorAll<HTMLElement>("[data-intro-step], [data-route-step], [data-scroll-text]:not([data-intro-step], [data-route-step]):not(:has([data-intro-step], [data-route-step]))")).filter(visibleTarget)
        : [];
      const start = (document as Document & {
        startViewTransition?: (update: () => void) => typeof transition;
      }).startViewTransition;
      if (start && outgoing.length) {
        outgoing.forEach((element, index) => element.style.setProperty("view-transition-name", `portfolio-${id}-${index}`));
        transition = start.call(document, commit);
        // Skipping or resizing rejects ready even when navigation succeeds.
        // Handle that native lifecycle rejection separately from commit errors.
        transition?.ready.catch(() => {});
        transition?.updateCallbackDone.catch((error) => console.error("Route update failed", error));
        transition?.finished.catch(() => {}).finally(() => {
          // Cleanup only our source nodes; never alter the latest route.
          for (const element of outgoing) {
            if (element.style.getPropertyValue("view-transition-name").startsWith(`portfolio-${id}-`)) {
              element.style.removeProperty("view-transition-name");
            }
          }
        });
      } else commit();
    };
    window.addEventListener("keydown", key, true);
    window.addEventListener("pointerdown", pointer, true);
    for (const event of ["pushState", "replaceState", "popstate"]) window.addEventListener(event, change);
    preference.addEventListener("change", changedPreference);
    return () => {
      generation++;
      transition?.skipTransition();
      window.removeEventListener("keydown", key, true);
      window.removeEventListener("pointerdown", pointer, true);
      for (const event of ["pushState", "replaceState", "popstate"]) window.removeEventListener(event, change);
      preference.removeEventListener("change", changedPreference);
    };
  }, []);
  return <LocationContext.Provider value={[path, navigate]}>{children}</LocationContext.Provider>;
}
