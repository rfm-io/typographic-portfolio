import { useEffect, useRef, useState } from "react";
import { observePortfolioReveal } from "@/lib/portfolio-reveal";

type PortfolioImageProps = {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  reveal?: boolean;
};

type ImageState = "loading" | "loaded" | "error";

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

    setRevealed(true);
    setScrollReveal(false);
    const cleanup = observePortfolioReveal(root, true, () => {
      setScrollReveal(true);
      setRevealed(true);
    }, () => {
      setScrollReveal(false);
      setRevealed(true);
    });
    if (root.hasAttribute("data-reveal-pending")) {
      setScrollReveal(true);
      setRevealed(false);
    }
    const settle = () => {
      setRevealed(true);
      setScrollReveal(false);
    };
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    preference.addEventListener("change", settle);
    window.addEventListener("keydown", settle, true);
    window.addEventListener("hashchange", settle);
    const link = root.closest("a");
    link?.addEventListener("focusin", settle);
    return () => {
      cleanup();
      preference.removeEventListener("change", settle);
      window.removeEventListener("keydown", settle, true);
      window.removeEventListener("hashchange", settle);
      link?.removeEventListener("focusin", settle);
    };
  }, [reveal, src]);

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
                decoding="async"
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
