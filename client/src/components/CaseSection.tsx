import type { ReactNode } from "react";

export function caseSectionId(title: string) {
  return title.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

/**
 * One case-study section: label column + prose column from lg up,
 * stacked on smaller screens.
 */
export default function CaseSection({ title, children }: { title: string; children: ReactNode }) {
  const id = caseSectionId(title);
  return (
    <section
      id={id}
      data-scroll-text
      data-case-section={title}
      aria-labelledby={`${id}-title`}
      className="case-section grid grid-cols-1 lg:grid-cols-[10rem_minmax(0,1fr)] gap-x-6 gap-y-4 scroll-mt-[104px]"
    >
      <h3 id={`${id}-title`} className="type-label">{title}</h3>
      <div className="type-prose min-w-0 space-y-6">{children}</div>
    </section>
  );
}
