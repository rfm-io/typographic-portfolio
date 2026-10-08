import { useLayoutEffect, type RefObject } from "react";
import { decorate, visibleTarget } from "@/lib/portfolio-motion";
import { routePresentation } from "@/hooks/use-portfolio-route";

const sessionKey = "portfolio-intro-seen";
let seenInThisDocument = false;

function claimFirstVisit(): boolean {
  if (seenInThisDocument) return false;
  seenInThisDocument = true;
  try {
    if (sessionStorage.getItem(sessionKey)) return false;
    sessionStorage.setItem(sessionKey, "true");
  } catch {
    // A document flag still prevents route replays when storage is disabled.
  }
  return true;
}

export function usePortfolioIntro(rootRef: RefObject<HTMLDivElement | null>, visitKey = "home") {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const first = claimFirstVisit();
    const routed = routePresentation.active;
    if (!first && !routed) return;
    // One owner per entrance, including first visits and keyboard navigation.
    for (const panel of Array.from(root.querySelectorAll(".mobile-tab-active"))) {
      for (const animation of panel.getAnimations()) animation.cancel();
    }
    if (routed && routePresentation.keyboard) return;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const selector = routed
      ? "[data-intro-step], [data-route-step], [data-scroll-text]:not(:has([data-intro-step], [data-route-step]))"
      : "[data-intro-step]";
    const targets = Array.from(root.querySelectorAll<HTMLElement>(selector))
      .filter((element) => visibleTarget(element)
        && !(reduced && (element.dataset.introKind === "image" || element.dataset.routeKind === "image")));
    if (routed) {
      for (const element of targets) {
        element.dataset.routeGroup = String(Math.min(2, Number(element.dataset.routeStep ?? element.dataset.introStep ?? 2)));
      }
    }
    const cleanup = decorate(root, targets, routed ? "data-route-playing" : "data-intro-playing");
    return () => {
      cleanup();
      for (const element of targets) delete element.dataset.routeGroup;
    };
  }, [rootRef, visitKey]);
}
