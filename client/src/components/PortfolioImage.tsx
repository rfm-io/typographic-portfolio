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
      return;
    }

    let observer: IntersectionObserver | undefined;
    let classified = false;
    let cancelled = false;

    const revealNow = () => {
      if (cancelled) return;
      setRevealed(true);
      observer?.disconnect();
    };

    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          const entry = entries[0];
          if (!entry || !isVisibleInLayout(root)) return;

          if (!classified) {
            classified = true;
            if (entry.boundingClientRect.top >= window.innerHeight) {
              setRevealed(false);
              if (entry.isIntersecting) revealNow();
              return;
            }
            revealNow();
          } else if (entry.isIntersecting) {
            revealNow();
          }
        },
        { threshold: 0.01 },
      );
    }

    const classifyVisibleTarget = () => {
      if (cancelled || !root.isConnected || !isVisibleInLayout(root)) return;

      const rect = root.getBoundingClientRect();
      classified = true;
      if (rect.top >= window.innerHeight && observer) {
        setRevealed(false);
        observer?.observe(root);
      } else {
        // Images already on screen (or above it) should never be held back.
        revealNow();
      }
    };

    setRevealed(true);
    classifyVisibleTarget();

    if (observer && !classified) {
      observer.observe(root);
    } else if (!observer) {
      // Without IntersectionObserver, keep content visible rather than hiding it.
      setRevealed(true);
    }

    return () => {
      cancelled = true;
      observer?.disconnect();
    };
  }, [reveal]);

  return (
    <span
      ref={rootRef}
      className="portfolio-image-root"
      data-image-state={imageState}
      data-revealed={revealed ? "true" : "false"}
    >
      <span
        className="portfolio-image-reveal"
        data-intro-step={priority ? "2" : undefined}
        data-intro-kind={priority ? "image" : undefined}
      >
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
      {imageState === "error" && (
        <span className="portfolio-image-error" role="status" aria-live="polite">
          Image unavailable
        </span>
      )}
    </span>
  );
}
