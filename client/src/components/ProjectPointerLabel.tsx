import { useEffect, useRef, type RefObject } from "react";

export default function ProjectPointerLabel({ rootRef }: { rootRef: RefObject<HTMLElement | null> }) {
  const labelRef = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const root = rootRef.current;
    const label = labelRef.current;
    if (!root || !label) return;
    const fine = matchMedia("(hover: hover) and (pointer: fine)");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let active: Element | null = null;
    let x = 0, y = 0, targetX = 0, targetY = 0;
    let maxX = 0, maxY = 0;
    let lastFrameTime = 0;
    const stop = () => {
      active = null;
      cancelAnimationFrame(frame);
      frame = 0;
      lastFrameTime = 0;
      delete label.dataset.visible;
    };
    const tick = (timestamp = performance.now()) => {
      frame = 0;
      const elapsed = Math.max(0, timestamp - lastFrameTime);
      const progress = 1 - Math.pow(0.9, elapsed / (1000 / 60));
      lastFrameTime = timestamp;
      x += (targetX - x) * progress;
      y += (targetY - y) * progress;
      const settled = Math.abs(targetX - x) < 0.1 && Math.abs(targetY - y) < 0.1;
      if (settled) {
        x = targetX; y = targetY;
      }
      // Re-measure each frame: the web font can load after activation and widen the label.
      const bounds = label.getBoundingClientRect();
      maxX = innerWidth - bounds.width - 8;
      maxY = innerHeight - bounds.height - 8;
      label.style.transform = `translate3d(${Math.max(8, Math.min(x, maxX))}px, ${Math.max(8, Math.min(y, maxY))}px, 0)`;
      if (!settled) frame = requestAnimationFrame(tick);
    };
    const move = (event: PointerEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      const link = target?.closest(".portfolio-project-card") ?? null;
      const thumbnail = target?.closest(".portfolio-project-thumbnail");
      if (!fine.matches || reduced.matches || event.pointerType !== "mouse" || !link || !thumbnail || link.matches(":focus-visible")) {
        stop(); return;
      }
      targetX = event.clientX + 16;
      targetY = event.clientY + 16;
      if (active === link) {
        if (!frame) frame = requestAnimationFrame(tick);
        return;
      }
      stop();
      active = link;
      x = targetX; y = targetY;
      lastFrameTime = event.timeStamp;
      label.dataset.visible = "";
      tick(event.timeStamp);
    };
    const leave = (event: PointerEvent) => {
      if (!(event.relatedTarget instanceof Node) || !active?.contains(event.relatedTarget)) stop();
    };
    root.addEventListener("pointermove", move);
    root.addEventListener("pointerout", leave);
    root.addEventListener("pointerdown", stop);
    root.addEventListener("focusin", stop);
    window.addEventListener("blur", stop);
    window.addEventListener("keydown", stop, true);
    window.addEventListener("portfolio-save-position", stop);
    window.addEventListener("resize", stop);
    window.addEventListener("scroll", stop, true);
    fine.addEventListener("change", stop);
    reduced.addEventListener("change", stop);
    return () => {
      stop();
      root.removeEventListener("pointermove", move);
      root.removeEventListener("pointerout", leave);
      root.removeEventListener("pointerdown", stop);
      root.removeEventListener("focusin", stop);
      window.removeEventListener("blur", stop);
      window.removeEventListener("keydown", stop, true);
      window.removeEventListener("portfolio-save-position", stop);
      window.removeEventListener("resize", stop);
      window.removeEventListener("scroll", stop, true);
      fine.removeEventListener("change", stop);
      reduced.removeEventListener("change", stop);
    };
  }, [rootRef]);
  return <span ref={labelRef} className="portfolio-pointer-label type-label" aria-hidden="true">View Details</span>;
}
