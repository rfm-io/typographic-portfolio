import { useEffect, useRef, useState } from "react";

type PortfolioImageProps = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  reveal?: boolean;
};

type ImageState = "loading" | "loaded" | "error";

function isVisibleInLayout(element: HTMLElement): boolean {
  if (element.getClientRects().length === 0) return false;

  let current: HTMLElement | null = element;
  while (current) {
    const style = window.getComputedStyle(current);
    if (style.display === "none" || style.visibility === "hidden") return false;
    current = current.parentElement;
  }

  const rect = element.getBoundingClientRect();
  return rect.width > 0 && rect.height > 0;
}

export default function PortfolioImage({
  src,
  alt,
  className,
  priority = false,
  reveal = false,
}: PortfolioImageProps) {
  const imageRef = useRef<HTMLImageElement>(null);
  const rootRef = useRef<HTMLSpanElement>(null);
  const [imageState, setImageState] = useState<ImageState>("loading");
  const [revealed, setRevealed] = useState(true);
  const [scrollReveal, setScrollReveal] = useState(false);

  useEffect(() => {
    const image = imageRef.current;
    if (!image) return;

    let cancelled = false;
    setImageState("loading");

    const markLoaded = () => {
      if (cancelled) return;
      if (typeof image.decode === "function") {
        image.decode().then(
          () => {
            if (!cancelled) setImageState("loaded");
          },
          () => {
            if (!cancelled) {
              setImageState(image.naturalWidth > 0 ? "loaded" : "error");
            }
          },
        );
      } else {
        setImageState(image.naturalWidth > 0 ? "loaded" : "error");
      }
    };
    const markError = () => {
      if (!cancelled) setImageState("error");
    };

    image.addEventListener("load", markLoaded);
    image.addEventListener("error", markError);
    if (image.complete) {
      if (image.naturalWidth > 0) markLoaded();
      else if (image.currentSrc || src) markError();
    }

    return () => {
      cancelled = true;
      image.removeEventListener("load", markLoaded);
      image.removeEventListener("error", markError);
    };
  }, [src]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !reveal) {
      setRevealed(true);
      setScrollReveal(false);
      return;
    }

    let observer: IntersectionObserver | undefined;
    let resizeObserver: ResizeObserver | undefined;
    let classified = false;
    let cancelled = false;
    let complete = false;

    const revealNow = () => {
      if (cancelled) return;
      complete = true;
      setRevealed(true);
      observer?.disconnect();
      resizeObserver?.disconnect();
      window.removeEventListener("resize", resize);
    };

    const checkVisibility = () => {
      if (cancelled || !root.isConnected || !isVisibleInLayout(root)) return;

      const rect = root.getBoundingClientRect();
      if (!classified) {
        classified = true;
        if (rect.top < window.innerHeight) {
          // Restored positions and newly shown mobile panes are already visible:
          // don't replay a scroll entrance or compete with route/intro focus.
          revealNow();
          return;
        }
        setScrollReveal(true);
        setRevealed(false);
      }
      const bottomInset = matchMedia("(max-width: 767px)").matches ? 56 : 0;
      const viewportHeight = Math.max(1, window.innerHeight - bottomInset);
      const visibleHeight = Math.max(0, Math.min(rect.bottom, viewportHeight) - Math.max(rect.top, 0));
      // Tall images use the available viewport budget so they can't wait for
      // an impossible 60% intersection. Fast scrolls past a target reveal it too.
      if (rect.bottom <= 0 || visibleHeight >= Math.min(rect.height, viewportHeight) * 0.6) {
        revealNow();
      }
    };

    const observe = () => {
      if (cancelled) return;
      observer?.disconnect();
      const height = root.getBoundingClientRect().height;
      const viewportHeight = Math.max(1, innerHeight - (matchMedia("(max-width: 767px)").matches ? 56 : 0));
      const threshold = height > 0 ? 0.6 * Math.min(height, viewportHeight) / height : 0.6;
      observer = new IntersectionObserver(checkVisibility, {
        threshold: [0, threshold, 1],
        rootMargin: `0px 0px -${innerHeight - viewportHeight}px 0px`,
      });
      observer.observe(root);
      checkVisibility();
    };

    setRevealed(true);
    setScrollReveal(false);

    if (!("IntersectionObserver" in window)) {
      // Without IntersectionObserver, keep content visible rather than hiding it.
      return;
    }
    // Recompute the adaptive threshold after viewport or image-box resizing,
    // including a Work pane becoming visible. Stop once the entrance is claimed.
    function resize() {
      if (!complete) observe();
    }
    observe();
    if (!complete) {
      resizeObserver = typeof ResizeObserver === "function" ? new ResizeObserver(resize) : undefined;
      resizeObserver?.observe(root);
      window.addEventListener("resize", resize);
    }

    return () => {
      cancelled = true;
      observer?.disconnect();
      resizeObserver?.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, [reveal]);

  return (
    <span
      ref={rootRef}
      className="portfolio-image-root"
      data-image-state={imageState}
      data-revealed={revealed ? "true" : "false"}
      data-scroll-reveal={scrollReveal ? "true" : "false"}
    >
      <span
        className="portfolio-image-reveal"
        data-intro-step={priority ? "2" : undefined}
        data-intro-kind={priority ? "image" : undefined}
        data-route-step="2"
        data-route-kind="image"
      >
        <span className="portfolio-image-crop">
          <span className="portfolio-image-zoom">
            <span className="portfolio-image-frame">
              <img
                ref={imageRef}
                src={src}
                alt={alt}
                className={className}
                loading={priority ? "eager" : "lazy"}
                fetchPriority={priority ? "high" : "auto"}
              />
            </span>
          </span>
        </span>
      </span>
      {imageState === "error" && (
        <span className="portfolio-image-error" role="status" aria-live="polite">
          Image unavailable
        </span>
      )}
    </span>
  );
}
