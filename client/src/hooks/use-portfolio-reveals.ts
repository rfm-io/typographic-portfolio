import { useLayoutEffect, type RefObject } from "react";
import { observePortfolioReveal } from "@/lib/portfolio-reveal";

export function usePortfolioReveals(rootRef: RefObject<HTMLDivElement | null>, visit = "home") {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const targets = Array.from(root.querySelectorAll<HTMLElement>("[data-scroll-text]"));
    const settle = (element: HTMLElement) => {
      delete element.dataset.scrollPlaying;
      delete element.dataset.revealPending;
    };
    const ended = (event: Event) => {
      if (event.target === event.currentTarget) settle(event.currentTarget as HTMLElement);
    };
    const cleanups = targets.map((element) => {
      element.addEventListener("animationend", ended);
      return observePortfolioReveal(element, visit !== "home", () => {
        element.dataset.scrollPlaying = "";
      }, () => settle(element));
    });
    const immediate = () => targets.forEach(settle);
    let lastY = scrollY;
    const reading = () => {
      const jump = Math.abs(scrollY - lastY) > innerHeight / 2;
      lastY = scrollY;
      for (const element of targets) {
        if (element.hasAttribute("data-scroll-playing") && (jump || element.getBoundingClientRect().bottom <= 0)) settle(element);
      }
    };
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    root.addEventListener("focusin", immediate);
    window.addEventListener("hashchange", immediate);
    window.addEventListener("keydown", immediate, true);
    window.addEventListener("scroll", reading, { passive: true });
    preference.addEventListener("change", immediate);
    return () => {
      cleanups.forEach((cleanup) => cleanup());
      targets.forEach((element) => { settle(element); element.removeEventListener("animationend", ended); });
      root.removeEventListener("focusin", immediate);
      window.removeEventListener("hashchange", immediate);
      window.removeEventListener("keydown", immediate, true);
      window.removeEventListener("scroll", reading);
      preference.removeEventListener("change", immediate);
    };
  }, [rootRef, visit]);
}
