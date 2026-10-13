// Step zero is page identity/wayfinding: it stays clear during route changes,
// while the first-visit introduction can still present it.
export const routeTargetSelector = '[data-intro-step]:not([data-intro-step="0"]), [data-route-step], [data-scroll-text]:not([data-intro-step], [data-route-step]):not(:has([data-intro-step], [data-route-step]))';

export function visibleTarget(element: HTMLElement) {
  const rect = element.getBoundingClientRect();
  return element.isConnected && rect.width > 0 && rect.height > 0
    && rect.bottom > 0 && rect.top < innerHeight
    && rect.right > 0 && rect.left < innerWidth;
}

/** CSS owns entrances; WAAPI only captures an interrupted, currently painted frame. */
export function decorate(
  root: HTMLElement,
  targets: HTMLElement[],
  attribute: "data-intro-playing" | "data-route-playing",
) {
  const preference = matchMedia("(prefers-reduced-motion: reduce)");
  const pending = new Set(targets);
  const settlements = new Set<Animation>();
  let interrupted = false;

  const finish = (element: HTMLElement) => {
    pending.delete(element);
    element.removeEventListener("animationend", onEnd);
    element.removeAttribute(attribute);
  };
  const onEnd = (event: AnimationEvent) => {
    if (event.target !== event.currentTarget) return;
    const element = event.currentTarget as HTMLElement;
    // A queued end event from the old route must not clear the newest entrance
    // when React reuses a heading between two case studies.
    if (element.getAnimations().some((animation) =>
      animation instanceof CSSAnimation && animation.animationName.startsWith("portfolio-intro")
        && animation.playState === "running",
    )) return;
    finish(element);
    if (!pending.size && !settlements.size) removeListeners();
  };
  const cancelSettlements = () => {
    for (const animation of Array.from(settlements)) animation.cancel();
    settlements.clear();
  };
  const interrupt = (immediate = false) => {
    if (immediate) cancelSettlements();
    if (interrupted) {
      if (immediate) removeListeners();
      return;
    }
    interrupted = true;
    for (const element of Array.from(pending)) {
      const current = getComputedStyle(element);
      const from = { opacity: current.opacity, filter: current.filter };
      const settle = !immediate && visibleTarget(element);
      finish(element);
      if (!settle) continue;
      const final = getComputedStyle(element);
      const frames = preference.matches
        ? [{ opacity: from.opacity }, { opacity: final.opacity }]
        : [from, { opacity: final.opacity, filter: final.filter }];
      const animation = element.animate(frames, {
        duration: 120,
        easing: getComputedStyle(root).getPropertyValue("--portfolio-ease-out").trim(),
      });
      settlements.add(animation);
      const clear = () => {
        settlements.delete(animation);
        animation.cancel();
        if (!pending.size && !settlements.size) removeListeners();
      };
      animation.onfinish = clear;
      animation.oncancel = () => { settlements.delete(animation); };
    }
    if (!settlements.size) removeListeners();
  };
  // Restoration can emit a queued scroll event after layout effects. Ignore
  // that unchanged position, not an actual reading scroll.
  const initialY = scrollY;
  const decoratedAt = performance.now();
  const scrollPositions = new Map<Element, number>();
  root.querySelectorAll("*").forEach((element) => {
    if (element.scrollHeight > element.clientHeight) scrollPositions.set(element, element.scrollTop);
  });
  const reading = (event: Event) => {
    // In the immediate fallback, Wouter commits inside the initiating click.
    // React can reuse the root; that same bubbling click isn't a *new* input
    // against the destination's just-mounted decoration.
    if (event.type === "click" && event.timeStamp < decoratedAt) return;
    if (event.type === "scroll" && event.isTrusted) {
      if (event.target === document && scrollY === initialY) return;
      if (event.target instanceof Element
        && event.target.scrollTop === scrollPositions.get(event.target)) return;
    }
    interrupt();
  };
  const keyboard = () => interrupt(true);
  const focus = () => {
    // Pointer focus follows pointerdown; don't cancel its short settlement.
    if (!interrupted || root.matches(":focus-visible") || root.querySelector(":focus-visible")) interrupt(true);
  };
  const changed = () => interrupt(true);
  const removeListeners = () => {
    root.removeEventListener("pointerdown", reading, true);
    root.removeEventListener("click", reading, true);
    root.removeEventListener("focusin", focus, true);
    root.removeEventListener("scroll", reading, true);
    window.removeEventListener("keydown", keyboard, true);
    window.removeEventListener("scroll", reading);
    preference.removeEventListener("change", changed);
  };
  for (const element of targets) {
    element.addEventListener("animationend", onEnd);
    element.setAttribute(attribute, "");
  }
  root.addEventListener("pointerdown", reading, true);
  root.addEventListener("click", reading, true);
  root.addEventListener("focusin", focus, true);
  root.addEventListener("scroll", reading, true);
  window.addEventListener("keydown", keyboard, true);
  window.addEventListener("scroll", reading, { passive: true });
  preference.addEventListener("change", changed);
  return () => {
    interrupt(true);
    removeListeners();
  };
}
