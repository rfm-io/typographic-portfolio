import { useLayoutEffect, useRef, useState, type RefObject } from "react";

type PortfolioTab = "info" | "work" | "cv";

// Kept only for this browsing session; a fresh visit still starts at the top.
const position = {
  window: { info: 0, work: 0, cv: 0 },
  panels: { info: 0, cv: 0 },
};

export function usePortfolioPosition(rootRef: RefObject<HTMLDivElement | null>) {
  const [activeTab, setActiveTab] = useState<PortfolioTab>("work");
  const currentTab = useRef<PortfolioTab>("work");

  const remember = () => {
    const root = rootRef.current;
    if (!root) return;
    const tab = window.matchMedia("(max-width: 767px)").matches
      ? currentTab.current
      : "work";
    position.window[tab] = window.scrollY;
    for (const panel of ["info", "cv"] as const) {
      const element = root.querySelector<HTMLElement>(`[data-portfolio-scroll="${panel}"]`);
      // A display:none pane reports zero; don't lose its saved position.
      if (element?.getClientRects().length) position.panels[panel] = element.scrollTop;
    }
  };

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    for (const panel of ["info", "cv"] as const) {
      const element = root.querySelector<HTMLElement>(`[data-portfolio-scroll="${panel}"]`);
      if (element) element.scrollTop = position.panels[panel];
    }
    window.scrollTo({ top: position.window.work, behavior: "instant" });

    // Scroll events also cover touch scrolling and the independent side rails.
    const onScroll = () => remember();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("portfolio-save-position", onScroll);
    root.addEventListener("scroll", onScroll, { capture: true, passive: true });
    return () => {
      // Capture before the project page's layout effect resets the window.
      remember();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("portfolio-save-position", onScroll);
      root.removeEventListener("scroll", onScroll, true);
    };
  }, []);

  useLayoutEffect(() => {
    currentTab.current = activeTab;
    if (!window.matchMedia("(max-width: 767px)").matches) return;
    const element = rootRef.current?.querySelector<HTMLElement>(
      `[data-portfolio-scroll="${activeTab}"]`,
    );
    if (element && activeTab !== "work") element.scrollTop = position.panels[activeTab];
    window.scrollTo({ top: position.window[activeTab], behavior: "instant" });
  }, [activeTab]);

  const selectTab = (tab: PortfolioTab) => {
    if (tab === activeTab) return;
    remember();
    setActiveTab(tab);
  };

  return { activeTab, selectTab };
}
