import { useLayoutEffect, type RefObject } from "react";

const sessionKey = "portfolio-intro-seen";
let seenInThisDocument = false;

function claimFirstVisit(): boolean {
  if (seenInThisDocument) return false;
  seenInThisDocument = true;
  try {
    if (sessionStorage.getItem(sessionKey)) return false;
    sessionStorage.setItem(sessionKey, "true");
  } catch {
    // Storage can be disabled. The document flag still prevents route replays;
    // a decorative entrance must never make the portfolio fail to render.
  }
  return true;
}

/**
 * Decorates only content visible on the first visit. CSS owns the sequence;
 * navigation, decoding, and scrolling never wait for it to finish.
 */
export function usePortfolioIntro(
  rootRef: RefObject<HTMLDivElement | null>,
  visitKey = "home",
) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || !claimFirstVisit()) return;

    // Replace the initial whole-pane/story entrance rather than layering a
    // second opacity animation over every item. Later tabs/routes keep theirs.
    for (const panel of Array.from(root.querySelectorAll(".mobile-tab-active, .case-study-story-enter"))) {
      for (const animation of panel.getAnimations()) animation.cancel();
    }

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = Array.from(root.querySelectorAll<HTMLElement>("[data-intro-step]"))
      .filter((element) => {
        if (reduced && element.dataset.introKind === "image") return false;
        const rect = element.getBoundingClientRect();
        return rect.width > 0 && rect.height > 0
          && rect.bottom > 0 && rect.top < window.innerHeight
          && rect.right > 0 && rect.left < window.innerWidth;
      });
    if (!targets.length) return;

    const pending = new Set(targets);
    const finish = (element: HTMLElement) => {
      pending.delete(element);
      element.removeEventListener("animationend", onEnd);
      element.removeEventListener("animationcancel", onEnd);
      element.removeAttribute("data-intro-playing");
      if (!pending.size) removeListeners();
    };
    const onEnd = (event: AnimationEvent) => {
      // Ignore descendant loading/hover animations.
      if (event.target === event.currentTarget) finish(event.currentTarget as HTMLElement);
    };
    const finishAll = () => {
      for (const element of Array.from(pending)) finish(element);
    };
    const removeListeners = () => {
      root.removeEventListener("pointerdown", finishAll, true);
      root.removeEventListener("click", finishAll, true);
      root.removeEventListener("focusin", finishAll, true);
      root.removeEventListener("scroll", finishAll, true);
      window.removeEventListener("keydown", finishAll, true);
      window.removeEventListener("scroll", finishAll);
    };

    for (const element of targets) {
      element.addEventListener("animationend", onEnd);
      element.addEventListener("animationcancel", onEnd);
      element.setAttribute("data-intro-playing", "");
    }
    // Reading or interacting takes priority, even during a delayed group.
    root.addEventListener("pointerdown", finishAll, true);
    root.addEventListener("click", finishAll, true);
    root.addEventListener("focusin", finishAll, true);
    root.addEventListener("scroll", finishAll, true);
    window.addEventListener("keydown", finishAll, true);
    window.addEventListener("scroll", finishAll, { passive: true });
    return finishAll;
  }, [rootRef, visitKey]);
}
