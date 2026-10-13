import { useLayoutEffect, type RefObject } from "react";
import { decorate, routeTargetSelector, visibleTarget } from "@/lib/portfolio-motion";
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
      ? routeTargetSelector
      : "[data-intro-step]";
    const targets = Array.from(root.querySelectorAll<HTMLElement>(selector))
      .filter((element) => visibleTarget(element)
        && !(reduced && (element.dataset.introKind === "image" || element.dataset.routeKind === "image")));
    return decorate(root, targets, routed ? "data-route-playing" : "data-intro-playing");
  }, [rootRef, visitKey]);
}
