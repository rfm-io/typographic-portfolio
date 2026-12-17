import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { Link } from "wouter";
import PortfolioName from "@/components/PortfolioName";
import PortfolioFooter, { footerRowClassName, footerTypeClassName } from "@/components/PortfolioFooter";
import PortfolioImage from "@/components/PortfolioImage";
import ProjectCard, { projectCardImageClassName } from "@/components/ProjectCard";
import CaseSection from "@/components/CaseSection";
import RollingText, { type RollDirection } from "@/components/RollingText";
import ProjectDetails from "@/components/ProjectDetails";
import ProjectNavigation from "@/components/ProjectNavigation";
import ProjectPointerLabel from "@/components/ProjectPointerLabel";
import { portfolioProjects } from "@/data/portfolio-projects";
import { usePortfolioReveals } from "@/hooks/use-portfolio-reveals";
import project1 from "@/assets/images/project-1.png";

/**
 * Dev-only inventory of every UI element on the portfolio (route: /ui).
 * Real components are imported where they exist, so tightening them here
 * tightens the live pages. Markup that still lives inline in a page is
 * mirrored and marked "inline" in its spec.
 */

const sections = [
  { id: "color", label: "Color" },
  { id: "type", label: "Type" },
  { id: "layout", label: "Layout & spacing" },
  { id: "rules", label: "Rules" },
  { id: "links", label: "Links & controls" },
  { id: "components", label: "Components" },
  { id: "images", label: "Images" },
  { id: "motion", label: "Motion" },
] as const;

const specType = "text-[0.625rem] leading-[1.5]";

/* ---------- helpers ---------- */

function cssVar(name: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

function luminance(hex: string) {
  const value = hex.replace("#", "");
  const channels = [0, 2, 4].map((i) => parseInt(value.slice(i, i + 2), 16) / 255)
    .map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function contrast(a: string, b: string) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

/* ---------- layout primitives for this page ---------- */

function Section({ id, index, title, children }: { id: string; index: number; title: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-[88px]">
      <div className="p-4 inset-divider min-h-[60px] md:min-h-[72px] flex items-end gap-4">
        <span className="text-muted tabular-nums">{String(index + 1).padStart(2, "0")}</span>
        <h2 id={`${id}-title`} className="type-label">{title}</h2>
      </div>
      <div className="px-4">{children}</div>
    </section>
  );
}

type SpecItem = [string, ReactNode];

function Specimen({ name, spec = [], note, measure = false, children }: {
  name: string;
  spec?: SpecItem[];
  note?: ReactNode;
  measure?: boolean;
  children: ReactNode;
}) {
  const contentRef = useRef<HTMLDivElement>(null);
  const [measured, setMeasured] = useState<SpecItem[]>([]);

  useLayoutEffect(() => {
    if (!measure) {
      setMeasured([]);
      return;
    }
    const read = () => {
      const target = contentRef.current?.querySelector<HTMLElement>("[data-measure]") ?? contentRef.current?.firstElementChild as HTMLElement | null;
      if (!target) return;
      const style = getComputedStyle(target);
      const tracking = style.letterSpacing === "normal" ? "0" : style.letterSpacing;
      setMeasured([
        ["Size", `${parseFloat(style.fontSize)}px / ${style.lineHeight === "normal" ? "normal" : `${Math.round(parseFloat(style.lineHeight) * 10) / 10}px`}`],
        ["Tracking", tracking],
        ["Case", style.textTransform === "none" ? "As written" : style.textTransform],
        ...(style.fontStyle !== "normal" ? [["Style", style.fontStyle] as SpecItem] : []),
      ]);
    };
    read();
    window.addEventListener("resize", read);
    return () => window.removeEventListener("resize", read);
  }, [measure]);

  const items = [...measured, ...spec];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_17rem] gap-4 lg:gap-8 py-6 border-b border-border last:border-b-0">
      <div ref={contentRef} className="min-w-0">{children}</div>
      <div className="min-w-0">
        <p className="type-label mb-3">{name}</p>
        {items.length > 0 && (
          <dl className={`${specType} grid grid-cols-[64px_minmax(0,1fr)] gap-x-3 gap-y-1`}>
            {items.map(([label, value]) => (
              <div key={label} className="contents">
                <dt className="text-muted">{label}</dt>
                <dd className="min-w-0 break-words">{value}</dd>
              </div>
            ))}
          </dl>
        )}
        {note && (
          <p className={`${specType} mt-3 border-l border-foreground pl-2`}>{note}</p>
        )}
      </div>
    </div>
  );
}

function Code({ children }: { children: ReactNode }) {
  return <code className="text-muted">{children}</code>;
}

/* ---------- 01 color ---------- */

const colorTokens = [
  { name: "--background", use: "Page, sticky headers, mobile bars, pointer-label text" },
  { name: "--foreground", use: "Body text, links, pointer-label fill" },
  { name: "--muted", use: "Secondary text, footer, CV meta, hover state" },
  { name: "--border", use: "Every rule and divider" },
  { name: "--media", use: "Image placeholders" },
];

function ColorTokens() {
  const [values, setValues] = useState<Record<string, string>>({});
  useLayoutEffect(() => {
    setValues(Object.fromEntries(colorTokens.map(({ name }) => [name, cssVar(name)])));
  }, []);
  const background = values["--background"];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-5 gap-4 py-6">
      {colorTokens.map(({ name, use }) => {
        const value = values[name];
        const ratio = value && background && name !== "--background" ? contrast(value, background) : null;
        return (
          <div key={name} className="min-w-0">
            <div className="aspect-[4/3] border border-border mb-3" style={{ background: `var(${name})` }} />
            <p>{name}</p>
            <p className="text-muted uppercase">{value || "…"}</p>
            {ratio && (
              <p className={`${specType} text-muted`}>
                {ratio.toFixed(2)}:1 on background{ratio < 3 ? " · decorative only" : ratio < 4.5 ? " · large text only" : ""}
              </p>
            )}
            <p className={`${specType} text-muted mt-2`}>{use}</p>
          </div>
        );
      })}
    </div>
  );
}

/* ---------- 03 layout ---------- */

function ColumnDiagram({ columns, caption }: { columns: { width: string; label: string }[]; caption: string }) {
  return (
    <figure>
      <div className={`flex h-36 border border-border ${specType} text-muted`}>
        {columns.map(({ width, label }) => (
          <div key={label} className="flex flex-col border-r border-border last:border-r-0" style={{ width }}>
            <div className="h-8 border-b border-border px-2 flex items-center uppercase">{label}</div>
            <div className="flex-1 px-2 py-2">{width}</div>
          </div>
        ))}
      </div>
      <figcaption className={`${specType} text-muted mt-2`}>{caption}</figcaption>
    </figure>
  );
}

const spacingScale = [
  { px: 8, use: "Error badge inset, pointer-label offset clamp" },
  { px: 12, use: "Detail-list row padding (py-3)" },
  { px: 16, use: "Column padding p-4, grid gap-4, inset-divider inset" },
  { px: 24, use: "Section heading → body (mb-6), paragraph rhythm (space-y-6)" },
  { px: 32, use: "CV group spacing (pb-8 mb-8), story gap mobile" },
  { px: 40, use: "Card bottom padding, every card (pb-10)" },
  { px: 48, use: "Story gap desktop, card gap mobile, case-study section gap" },
  { px: 64, use: "Card gap desktop (md:gap-16)" },
  { px: 88, use: "Column header height desktop (60 mobile)" },
];

/* ---------- 07 images ---------- */

const imageTreatments = [
  { name: "Card thumbnail", file: "ProjectCard.tsx", className: projectCardImageClassName, values: "grayscale · brightness .70 · opacity .75" },
  { name: "Case study hero", file: "Project.tsx", className: "w-full h-full object-cover grayscale brightness-[.75] opacity-90", values: "grayscale · brightness .75 · opacity .90" },
  { name: "Inline story image", file: "Project.tsx", className: "w-full h-full object-cover brightness-[.75] opacity-80 grayscale", values: "grayscale · brightness .75 · opacity .80" },
];

function RevealReplay() {
  const [revealed, setRevealed] = useState(true);
  const replay = () => {
    setRevealed(false);
    requestAnimationFrame(() => requestAnimationFrame(() => setRevealed(true)));
  };
  return (
    <div>
      <div className="w-full aspect-[3/2] relative overflow-hidden">
        <span className="portfolio-image-root" data-image-state="loaded" data-revealed={revealed ? "true" : "false"} data-scroll-reveal="true">
          <span className="portfolio-image-reveal">
            <span className="portfolio-image-crop">
              <span className="portfolio-image-zoom">
                <span className="portfolio-image-frame">
                  <img src={project1} alt="" className={projectCardImageClassName} />
                </span>
              </span>
            </span>
          </span>
        </span>
      </div>
      <button type="button" onClick={replay} className="mt-3 type-label">Replay reveal ↻</button>
    </div>
  );
}

/* ---------- 08 motion ---------- */

const easingTokens = ["--portfolio-ease-out", "--portfolio-ease-focus", "--portfolio-ease-image-reveal"];
const durationTokens = [
  "--portfolio-press-duration",
  "--portfolio-release-duration",
  "--portfolio-hover-duration",
  "--portfolio-image-reveal-duration",
];

function EasingCurve({ value }: { value: string }) {
  const match = value.match(/cubic-bezier\(([^)]+)\)/);
  if (!match) return null;
  const [x1, y1, x2, y2] = match[1].split(",").map(Number);
  const s = 64;
  return (
    <svg viewBox={`-4 -4 ${s + 8} ${s + 8}`} className="w-20 h-20 overflow-visible" aria-hidden="true">
      <rect x="0" y="0" width={s} height={s} fill="none" stroke="var(--border)" />
      <path d={`M0 ${s} C ${x1 * s} ${s - y1 * s} ${x2 * s} ${s - y2 * s} ${s} 0`} fill="none" stroke="var(--foreground)" />
    </svg>
  );
}

function MotionTokens() {
  const [values, setValues] = useState<Record<string, string>>({});
  useLayoutEffect(() => {
    setValues(Object.fromEntries([...easingTokens, ...durationTokens].map((name) => [name, cssVar(name)])));
  }, []);
  return (
    <>
      <Specimen name="Easing" spec={[["Source", "index.css :root"]]}>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {easingTokens.map((name) => (
            <div key={name} className="min-w-0">
              <EasingCurve value={values[name] ?? ""} />
              <p className="mt-2 break-words">{name.replace("--portfolio-", "")}</p>
              <p className={`${specType} text-muted break-words`}>{values[name]}</p>
            </div>
          ))}
        </div>
      </Specimen>
      <Specimen name="Durations" spec={[["Source", "index.css :root"]]} note="Pointer label (150ms), arrow nudge (180ms) and text enter (650ms) are hard-coded rather than tokens.">
        <div className="flex flex-col gap-2">
          {durationTokens.map((name) => {
            const ms = parseFloat(values[name] ?? "0");
            return (
              <div key={name} className="grid grid-cols-[minmax(0,12rem)_minmax(0,1fr)] items-center gap-4">
                <span className="break-words">{name.replace("--portfolio-", "")}</span>
                <span className="flex items-center gap-3">
                  <span className="h-px bg-foreground" style={{ width: `${Math.max(2, ms / 6)}px` }} />
                  <span className="text-muted tabular-nums">{values[name]}</span>
                </span>
              </div>
            );
          })}
        </div>
      </Specimen>
    </>
  );
}

function TextEnterReplay() {
  const [run, setRun] = useState(0);
  return (
    <div>
      <p key={run} data-scroll-playing="" className="max-w-[42ch]">
        Text enters with a 10px rise and 6px blur as it scrolls into view.
      </p>
      <button type="button" onClick={() => setRun((n) => n + 1)} className="mt-3 type-label">Replay ↻</button>
    </div>
  );
}

function HeaderDemo() {
  const titles = ["Overview", "The problem", "My role & engagement", "Design challenges"];
  const [state, setState] = useState<{ index: number; direction: RollDirection }>({ index: -1, direction: 1 });
  const go = (step: 1 | -1) => setState(({ index }) => ({
    index: Math.min(titles.length - 1, Math.max(-1, index + step)),
    direction: step,
  }));
  const hasSection = state.index >= 0;
  return (
    <div>
      <div className="border border-border p-4 flex items-center">
        <p className="type-label flex min-w-0 items-center gap-[1ch] whitespace-nowrap">
          <span>WORK</span>
          <span aria-hidden="true">/</span>
          <span className="shrink-0">Sony Ci Workflow</span>
          <span aria-hidden="true" className={`transition-opacity duration-200 ${hasSection ? "opacity-100" : "opacity-0"}`}>/</span>
          <RollingText rollKey={state.index} direction={state.direction}>
            {hasSection ? titles[state.index] : null}
          </RollingText>
        </p>
      </div>
      <div className="flex gap-6 mt-3">
        <button type="button" onClick={() => go(-1)} className="type-label">↑ Previous section</button>
        <button type="button" onClick={() => go(1)} className="type-label">↓ Next section</button>
      </div>
    </div>
  );
}

/* ---------- page ---------- */

export default function UiKit() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [tab, setTab] = useState<"info" | "work" | "cv">("work");
  usePortfolioReveals(rootRef, "ui");

  useEffect(() => {
    document.title = "UI Elements — Roque Montez";
  });

  const sony = portfolioProjects[0];

  return (
    <div ref={rootRef} id="ui-top" tabIndex={-1} className="min-h-screen flex flex-col md:flex-row">
      <ProjectPointerLabel rootRef={rootRef} />

      {/* Index rail */}
      <aside className="w-full md:w-[25%] md:shrink-0 md:border-r border-border md:sticky md:top-0 md:h-screen flex flex-col bg-background z-20">
        <div className="p-4 inset-divider min-h-[60px] md:min-h-[88px] flex items-center shrink-0">
          <Link href="/"><PortfolioName /></Link>
        </div>
        <div className="p-4 flex-1 flex flex-col min-h-0 overflow-y-auto">
          <h1 className="type-label">UI Elements</h1>
          <p className="text-muted mt-2 max-w-[32ch]">
            Every element on the portfolio in one place. Shared components render live, so edits here show up on the real pages.
          </p>
          <nav aria-label="UI sections" className="mt-8">
            <ol className="flex flex-col">
              {sections.map(({ id, label }, index) => (
                <li key={id} className="border-b border-border first:border-t">
                  <a href={`#${id}`} className="flex gap-4 py-2">
                    <span className="text-muted tabular-nums">{String(index + 1).padStart(2, "0")}</span>
                    <span className="type-label">{label}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <p className={`${specType} text-muted mt-auto pt-8`}>
            Dev only — this route isn't in the production build.
          </p>
        </div>
      </aside>

      <main className="w-full md:w-[75%] min-w-0 flex flex-col min-h-screen">
        <div className="hidden md:flex p-4 inset-divider min-h-[88px] items-center sticky top-0 bg-background z-10">
          <span className="type-label"><Link href="/">WORK</Link>{" / "}UI Elements</span>
        </div>

        <div className="pb-16 flex flex-col gap-12">
          {/* 01 COLOR */}
          <Section id="color" index={0} title="Color">
            <ColorTokens />
          </Section>

          {/* 02 TYPE */}
          <Section id="type" index={1} title="Type">
            <Specimen name="Typeface" spec={[["Family", "DM Mono 400 / 400 italic / 500"], ["Source", "index.html (Google Fonts), --font-mono"]]}>
              <p className="text-xl leading-snug">Aa Bb Cc 0123456789</p>
              <p className="text-muted mt-2">ABCDEFGHIJKLMNOPQRSTUVWXYZ abcdefghijklmnopqrstuvwxyz — ← → ↑ • &amp; ( ) “ ”</p>
            </Specimen>
            <Specimen name="Scale" spec={[["Source", "index.css — Type system"]]} note="Four styles. Use the class, never raw sizes or tracking.">
              <div className="flex flex-col">
                {[
                  ["type-display", "Display", "18 / 20 / 22px · 1.35 · caps · 0"],
                  ["type-prose", "Prose", "12 / 13px · 1.65 · as written"],
                  ["", "Body", "11 / 12px · 1.6 · as written (body default)"],
                  ["type-label", "Label", "body size · caps · +0.025em"],
                  ["type-meta", "Meta", "10px · 1.6 · caps · +0.025em"],
                ].map(([cls, label, values]) => (
                  <div key={label} className="grid grid-cols-[minmax(0,1fr)_minmax(0,14rem)] items-baseline gap-4 border-b border-border py-3 first:pt-0 last:border-b-0">
                    <span className={cls}>{label === "Body" || label === "Prose" ? `${label} — Designing a seamless workflow` : `${label} — Designing a workflow`}</span>
                    <span className={`${specType} text-muted`}>{cls ? `.${cls}` : "body"} · {values}</span>
                  </div>
                ))}
              </div>
            </Specimen>
            <Specimen name="Display" measure spec={[["Class", <Code>type-display</Code>], ["Used in", "Case-study title, 404"]]} note="Balanced wrapping keeps the last line from being a single word.">
              <h3 className="type-display">{sony.title}</h3>
            </Specimen>
            <Specimen name="Label" measure spec={[["Class", <Code>type-label</Code>], ["Used in", "Name, column and section heads, CV heads, card titles, nav, breadcrumb, pointer label"]]}>
              <p className="type-label">Design challenges</p>
            </Specimen>
            <Specimen name="Body" measure spec={[["Class", "none — set on body"], ["Measure", "75ch max in case studies"], ["Wrap", "pretty (no orphans)"]]}>
              <p className="max-w-[75ch]">
                Major film productions rely on dozens of coordinated file transfers between editorial teams, VFX vendors, and studios — a process called a "VFX pull."
              </p>
            </Specimen>
            <Specimen name="Prose" measure spec={[["Class", <Code>type-prose</Code>], ["Used in", "Case-study section text (CaseSection)"]]} note="One step up from body so long reads are easier, while interface text stays at 12px.">
              <p className="type-prose max-w-[75ch]">
                VFX editors think in shots and sequences, not files and folders. The system needed to reflect their creative frame of reference.
              </p>
            </Specimen>
            <Specimen name="Meta" measure spec={[["Class", <Code>type-meta</Code>], ["Used in", "Footer, project navigation"]]}>
              <p className="type-meta text-muted">© {new Date().getFullYear()} Roque Montez. All rights reserved.</p>
            </Specimen>
            <Specimen name="Lead (italic)" measure spec={[["Markup", <Code>&lt;em&gt;</Code>], ["Used in", "Card lead, Overview opener"]]}>
              <p><em>{sony.card.lead}</em></p>
            </Specimen>
            <Specimen name="Emphasis" spec={[["Markup", <Code>&lt;strong&gt;</Code>], ["Style", "weight 500, foreground — also inside muted text"]]}>
              <p>The feature, branded <strong>Ci Workflow</strong>, went on to process over 1,750 VFX pulls.</p>
              <p className="text-muted mt-2"><strong>Trust is everything.</strong> Users need absolute confidence.</p>
            </Specimen>
            <Specimen name="Secondary" measure spec={[["Class", <Code>text-muted</Code>], ["Used in", "Subtitles, detail labels, CV meta, clock"]]}>
              <p className="text-muted">Sony Ci Media Cloud</p>
            </Specimen>
          </Section>

          {/* 03 LAYOUT */}
          <Section id="layout" index={2} title="Layout & spacing">
            <Specimen name="Home grid" spec={[["Desktop", "25 / 50 / 25, 1px column rules"], ["Mobile", "One column, INFO / WORK / CV tabs"], ["Header", "88px desktop, 60px mobile"]]}>
              <ColumnDiagram
                columns={[{ width: "25%", label: "Name" }, { width: "50%", label: "Work" }, { width: "25%", label: "CV" }]}
                caption="Side columns are sticky at full viewport height; the middle column scrolls the page."
              />
            </Specimen>
            <Specimen name="Project grid" spec={[["Desktop", "25 / 75"], ["Mobile", "Breadcrumb bar, details, story, BACK / CONTACT bar"]]}>
              <ColumnDiagram
                columns={[{ width: "25%", label: "Details" }, { width: "75%", label: "Story" }]}
                caption="Details rail is sticky with its own scroll; story column scrolls the page."
              />
            </Specimen>
            <Specimen name="Spacing in use" spec={[["Base", "16px (p-4)"]]} note="CV groups use 32px between groups; case-study sections use 48px (space-y-12).">
              <div className="flex flex-col gap-2">
                {spacingScale.map(({ px, use }) => (
                  <div key={px} className="grid grid-cols-[2.5rem_6rem_minmax(0,1fr)] items-center gap-4">
                    <span className="tabular-nums">{px}</span>
                    <span className="h-3 bg-media" style={{ width: `${px}px` }} />
                    <span className={`${specType} text-muted`}>{use}</span>
                  </div>
                ))}
              </div>
            </Specimen>
          </Section>

          {/* 04 RULES */}
          <Section id="rules" index={3} title="Rules">
            <Specimen name="Inset divider" spec={[["Class", <Code>.inset-divider</Code>], ["Inset", "16px each side"], ["Used in", "Column headers"]]}>
              <div className="p-4 inset-divider min-h-[60px] flex items-center border border-dashed border-border/40">
                <span className="type-label">Work</span>
              </div>
            </Specimen>
            <Specimen name="Full-bleed rule" spec={[["Class", <Code>border-t border-border</Code>], ["Used in", "Footer row, mobile bars, details block"]]}>
              <div className="border-t border-border pt-4">Rule runs edge to edge of its container.</div>
            </Specimen>
            <Specimen name="Row list" spec={[["Class", <Code>border-b border-border py-3</Code>], ["Used in", "Project details, CV groups"]]}>
              <div className="flex flex-col">
                {["Client", "Role", "Scope"].map((label) => (
                  <div key={label} className="border-b border-border py-3 first:pt-0">{label}</div>
                ))}
              </div>
            </Specimen>
          </Section>

          {/* 05 LINKS & CONTROLS */}
          <Section id="links" index={4} title="Links & controls">
            <Specimen name="Text link" spec={[["Hover", "colour → muted, 200ms"], ["Press", "opacity .82, 120ms"], ["Underline", "None"]]}>
              <a href="mailto:hello@studio.com" onClick={(e) => e.preventDefault()}>CONTACT</a>
            </Specimen>
            <Specimen name="Arrow links" spec={[["Hover", "Arrow nudges 2px, 180ms"], ["Type", <Code>type-meta</Code>]]}>
              <div className={`flex gap-8 ${footerTypeClassName}`}>
                <a href="#ui-top" className="group inline-flex items-center text-foreground"><span className="motion-arrow motion-arrow-left">←</span>{" Previous"}</a>
                <a href="#ui-top" className="group inline-flex items-center text-foreground">{"Next "}<span className="motion-arrow motion-arrow-right">→</span></a>
                <a href="#ui-top" className="group inline-flex items-center text-foreground">{"Back to top "}<span className="motion-arrow motion-arrow-up">↑</span></a>
              </div>
            </Specimen>
            <Specimen name="Breadcrumb" spec={[["Class", <Code>type-label</Code>], ["Source", "Project.tsx (inline)"]]}>
              <span className="type-label"><Link href="/">WORK</Link>{" / "}{sony.label}</span>
            </Specimen>
            <Specimen name="Mobile tab bar" spec={[["Active", "underline, offset 4px"], ["Size", "11px"], ["Source", "Home.tsx (inline)"]]}>
              <div className="border-t border-border flex flex-wrap gap-x-4 gap-y-2 justify-between p-4 bg-background">
                <div className="flex gap-4">
                  {(["info", "work", "cv"] as const).map((name) => (
                    <button key={name} type="button" onClick={() => setTab(name)} className={tab === name ? "underline underline-offset-4" : "portfolio-tab"}>
                      {name.toUpperCase()}
                    </button>
                  ))}
                </div>
                <a href="mailto:hello@studio.com" onClick={(e) => e.preventDefault()} className="ml-auto">CONTACT</a>
              </div>
            </Specimen>
            <Specimen name="Pointer label" spec={[["Classes", <Code>.portfolio-pointer-label</Code>], ["Padding", "6px 10px"], ["Behaviour", "Follows mouse over card images; hidden for touch and reduced motion"]]} note="Inverted colours make it the only filled element on the site. Hover the project card below to see it live.">
              <span className="portfolio-pointer-label type-label" data-visible="" style={{ position: "static", display: "inline-block", transform: "none" }}>View Details</span>
            </Specimen>
          </Section>

          {/* 06 COMPONENTS */}
          <Section id="components" index={5} title="Components">
            <Specimen name="Project card" spec={[["Source", "components/ProjectCard.tsx"], ["Image", "3:2, two punched dots on the left"], ["Index", "01, muted, hidden from screen readers"], ["Meta", "Role line; status tag when details has Status"]]} note="The punch-hole dots are the only rounded shapes on the site.">
              <ProjectCard project={sony} index={0} />
            </Specimen>
            <Specimen name="Project details" spec={[["Source", "components/ProjectDetails.tsx"], ["Label column", "72px"]]}>
              <div className="max-w-sm"><ProjectDetails details={sony.details} /></div>
            </Specimen>
            <Specimen name="Case-study section" spec={[["Source", "components/CaseSection.tsx"], ["Layout", "10rem label | prose from lg, stacked below"], ["Label", "Plain type-label, no number"]]} note="Same label | content pattern as the CV and project details.">
              <div className="case-study-story">
                <CaseSection title="The problem">
                  <p>Traditionally, this involved a tangle of manual coordination: emails, spreadsheets, and several people acting as human traffic controllers.</p>
                  <ul className="list-disc pl-4 space-y-2 text-muted">
                    <li><strong>Fragmented communication</strong> across editorial, VFX vendors, and studios.</li>
                    <li><strong>No single source of truth</strong> for original camera files.</li>
                  </ul>
                </CaseSection>
              </div>
            </Specimen>
            <Specimen name="Case-study header" spec={[["Source", "components/CaseStudyHeader.tsx, RollingText.tsx"], ["Current", "Last section whose top reached the header’s bottom edge (112px)"], ["Roll", "Section name only: 320ms, ease-out; forward rolls up, back rolls down"], ["Slash", "Fixed; fades in (200ms) when the first section becomes current"], ["Reduced motion", "120ms fade, no movement"]]} note="Keeps the sidebar a pure summary; “where am I” lives in the breadcrumb.">
              <HeaderDemo />
            </Specimen>
            <Specimen name="CV group" spec={[["Layout", "1 col, 3 cols when column ≥ 18rem"], ["Source", "Home.tsx (inline)"]]}>
              <div className="@container max-w-sm">
                <div className="grid grid-cols-1 @min-[18rem]:grid-cols-3 gap-4 border-b border-border pb-8">
                  <h3 className="col-span-1 type-label">Employment</h3>
                  <div className="col-span-1 @min-[18rem]:col-span-2 min-w-0 flex flex-col gap-6">
                    <div>Vestibulum Ultricies<br />Suspendisse Aenean<br />2023 – 2024</div>
                    <div>Volutpat Ultricies<br />Duis Quis<br />(since 2020)</div>
                  </div>
                </div>
              </div>
            </Specimen>
            <Specimen name="Clock" spec={[["Classes", <Code>text-muted tabular-nums</Code>], ["Source", "ProfileSidebar.tsx"]]}>
              <time className="text-muted tabular-nums">Los Angeles • 2:30 PM</time>
            </Specimen>
            <Specimen name="Project navigation" spec={[["Source", "components/ProjectNavigation.tsx"], ["Shown", "Mobile only, after the story"]]}>
              <ProjectNavigation previousId="1" nextId="3" />
            </Specimen>
            <Specimen name="Footer" spec={[["Source", "components/PortfolioFooter.tsx"], ["Row", <Code>{footerRowClassName}</Code>]]}>
              <div className="-mx-4"><PortfolioFooter topId="ui-top" /></div>
            </Specimen>
          </Section>

          {/* 07 IMAGES */}
          <Section id="images" index={6} title="Images">
            <Specimen name="Treatments" spec={[["Shared", "object-cover, grayscale"]]} note="Three slightly different brightness and opacity pairs. Worth collapsing to one or two.">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {imageTreatments.map(({ name, file, className, values }) => (
                  <figure key={name} className="min-w-0">
                    <div className="w-full aspect-[3/2] relative overflow-hidden">
                      <PortfolioImage src={project1} alt="" className={className} />
                    </div>
                    <figcaption className="mt-2">
                      <p>{name}</p>
                      <p className={`${specType} text-muted`}>{values}</p>
                      <p className={`${specType} text-muted`}>{file}</p>
                    </figcaption>
                  </figure>
                ))}
              </div>
            </Specimen>
            <Specimen name="Aspect ratios" spec={[["Card", "3:2"], ["Hero", "16:9 (4:3 mobile)"], ["Inline", "21:9"], ["Pair", "1:1"]]}>
              <div className={`flex flex-wrap items-end gap-4 ${specType} text-muted`}>
                {[["3:2", "3/2"], ["16:9", "16/9"], ["21:9", "21/9"], ["4:3", "4/3"], ["1:1", "1/1"]].map(([label, ratio]) => (
                  <div key={label} className="h-16 bg-media flex items-end p-1" style={{ aspectRatio: ratio }}>{label}</div>
                ))}
              </div>
            </Specimen>
            <Specimen name="Scroll reveal" spec={[["Crop", "clip-path from bottom"], ["Zoom", "1.06 → 1"], ["Timing", "900ms, ease-image-reveal"]]}>
              <div className="max-w-md"><RevealReplay /></div>
            </Specimen>
            <Specimen name="Placeholder" spec={[["Classes", <Code>bg-media text-muted type-label</Code>], ["Used in", "Draft case studies"]]}>
              <div className="bg-media aspect-[3/2] max-w-md flex items-center justify-center text-muted type-label">Image placeholder</div>
            </Specimen>
            <Specimen name="Load error" spec={[["Class", <Code>.portfolio-image-error</Code>], ["Size", "10px"]]}>
              <div className="w-full max-w-md aspect-[3/2] relative overflow-hidden bg-media">
                <PortfolioImage src="/__missing-image__.png" alt="" className="w-full h-full object-cover" />
              </div>
            </Specimen>
          </Section>

          {/* 08 MOTION */}
          <Section id="motion" index={7} title="Motion">
            <MotionTokens />
            <Specimen name="Text enter" spec={[["Duration", "650ms, ease-focus"], ["From", "y +10px, blur 6px, opacity 0"]]}>
              <TextEnterReplay />
            </Specimen>
            <Specimen name="Press feedback" spec={[["Buttons", "scale .98"], ["Links", "opacity .82"], ["Reduced motion", "buttons fade to .78 instead"]]}>
              <div className="flex gap-6">
                <button type="button" className="border border-border px-3 py-2 type-label">Press me</button>
                <a href="#motion" className="py-2 type-label">Press link</a>
              </div>
            </Specimen>
          </Section>
        </div>

        <PortfolioFooter topId="ui-top" />
      </main>
    </div>
  );
}
