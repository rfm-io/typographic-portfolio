/** Classify after position restoration; never hide already-readable content. */
export function observePortfolioReveal(
  element: HTMLElement,
  story: boolean,
  encounter: () => void,
  skip: () => void,
) {
  const preference = matchMedia("(prefers-reduced-motion: reduce)");
  let classified = false;
  let complete = false;
  let observer: IntersectionObserver | undefined;
  let resizeObserver: ResizeObserver | undefined;
  const root = element.closest<HTMLElement>("[data-portfolio-scroll], [data-project-scroll], [data-about-scroll]");
  const scrollRoot = root && getComputedStyle(root).overflowY === "auto" ? root : null;
  const finish = (animate: boolean) => {
    if (complete) return;
    complete = true;
    delete element.dataset.revealPending;
    (animate ? encounter : skip)();
    observer?.disconnect();
    resizeObserver?.disconnect();
    removeListeners();
  };
  const check = () => {
    if (complete || !element.getClientRects().length) return;
    const rect = element.getBoundingClientRect();
    const bounds = scrollRoot?.getBoundingClientRect();
    const top = bounds?.top ?? 0;
    const bottom = bounds?.bottom ?? innerHeight - (matchMedia("(max-width: 767px)").matches ? 56 : 0);
    let hashTarget: HTMLElement | null = null;
    try { hashTarget = document.getElementById(decodeURIComponent(location.hash.slice(1))); } catch { /* Malformed fragment is not a motion failure. */ }
    if (preference.matches || element.contains(document.activeElement)
      || (hashTarget && element.contains(hashTarget))) {
      finish(false);
      return;
    }
    if (!classified) {
      classified = true;
      if (rect.top < bottom) { finish(false); return; }
      element.dataset.revealPending = "";
    }
    const inset = story ? Math.min(80, (bottom - top) / 4) : 0;
    const budget = Math.max(1, bottom - top - inset * 2);
    const visible = Math.max(0, Math.min(rect.bottom, bottom - inset) - Math.max(rect.top, top + inset));
    if (rect.bottom <= top || visible >= Math.min(rect.height, budget) * (story ? 0.08 : 0.1)) {
      finish(rect.bottom > top);
    }
  };
  const focus = (event: Event) => {
    if (event.target instanceof Node && element.contains(event.target)) finish(false);
  };
  const settle = () => finish(false);
  function removeListeners() {
    window.removeEventListener("scroll", check, true);
    window.removeEventListener("resize", check);
    window.removeEventListener("hashchange", check);
    element.removeEventListener("focusin", focus);
    window.removeEventListener("keydown", settle, true);
    preference.removeEventListener("change", settle);
  }
  if (typeof IntersectionObserver !== "function" || preference.matches) {
    skip();
    return () => {};
  }
  check();
  if (!complete) {
    // Scroll checks supplement IO thresholds for unusually tall sections and
    // fast jumps; ResizeObserver classifies formerly hidden mobile panes.
    observer = new IntersectionObserver(check, { root: scrollRoot, threshold: [0, 0.08, 0.1], rootMargin: story ? "-80px 0px" : "0px" });
    observer.observe(element);
    resizeObserver = typeof ResizeObserver === "function" ? new ResizeObserver(check) : undefined;
    resizeObserver?.observe(element);
    window.addEventListener("scroll", check, true);
    window.addEventListener("resize", check);
    window.addEventListener("hashchange", check);
    element.addEventListener("focusin", focus);
    window.addEventListener("keydown", settle, true);
    preference.addEventListener("change", settle);
  }
  return () => {
    observer?.disconnect();
    resizeObserver?.disconnect();
    removeListeners();
    delete element.dataset.revealPending;
  };
}
