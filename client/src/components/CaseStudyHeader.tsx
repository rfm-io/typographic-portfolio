import { useEffect, useRef, useState } from "react";
import { Link } from "wouter";
import { caseSectionId } from "@/components/CaseSection";
import RollingText, { type RollDirection } from "@/components/RollingText";

/**
 * A section becomes current once its top reaches the bottom of the 88px
 * sticky header, i.e. the moment the previous section has scrolled out of
 * view. 112 sits just below CaseSection's 104px scroll margin, so jumping to
 * a section by link counts it as current too.
 */
const activeLine = () => 112;

function useCurrentSection(titles: string[]) {
  const key = titles.join("|");
  const [state, setState] = useState<{ index: number; direction: RollDirection }>({ index: -1, direction: 1 });
  const indexRef = useRef(-1);

  useEffect(() => {
    const ids = titles.map(caseSectionId);
    if (import.meta.env.DEV) {
      const missing = ids.filter((id) => !document.getElementById(id));
      if (missing.length) console.warn("[CaseStudyHeader] no CaseSection for:", missing);
    }
    indexRef.current = -1;
    setState({ index: -1, direction: 1 });
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = activeLine();
      let index = -1;
      ids.forEach((id, i) => {
        const element = document.getElementById(id);
        if (element && element.getBoundingClientRect().top <= line) index = i;
      });
      // At the very bottom, the last section is current even if it never reaches the line.
      if (index >= 0 && innerHeight + scrollY >= document.documentElement.scrollHeight - 2) index = ids.length - 1;
      if (index !== indexRef.current) {
        const direction: RollDirection = index > indexRef.current ? 1 : -1;
        indexRef.current = index;
        setState({ index, direction });
      }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return state;
}

/**
 * Sticky case-study header: WORK / PROJECT / CURRENT SECTION.
 * Only the section name rolls with the reading direction; its slash
 * fades in once a section is current. Every part sits in a one-line box
 * of fixed height, so the row never shifts when the section appears.
 * Not a live region: screen-reader users navigate by the section headings.
 */
export default function CaseStudyHeader({ label, titles }: { label: string; titles: string[] }) {
  const { index, direction } = useCurrentSection(titles);
  const hasSection = index >= 0;

  return (
    <div className="hidden md:flex p-4 inset-divider min-h-[88px] items-center sticky top-0 bg-background z-10">
      <nav aria-label="Breadcrumb" data-breadcrumb className="type-label flex min-w-0 items-center gap-[1ch] whitespace-nowrap">
        <Link href="/">WORK</Link>
        <span aria-hidden="true">/</span>
        <span className="shrink-0">{label}</span>
        <span
          aria-hidden="true"
          className={`transition-opacity duration-200 ${hasSection ? "opacity-100" : "opacity-0"}`}
        >
          /
        </span>
        <RollingText rollKey={index} direction={direction}>
          {hasSection ? titles[index] : null}
        </RollingText>
      </nav>
    </div>
  );
}
