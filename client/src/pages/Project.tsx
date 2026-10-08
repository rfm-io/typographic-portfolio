import { useLayoutEffect, useRef } from "react";
import { Link, useRoute } from "wouter";
import project1 from "@/assets/images/project-1.png";
import project2 from "@/assets/images/project-2.png";
import project3 from "@/assets/images/project-3.png";
import { CONTACT_HREF } from "@/components/ProfileSidebar";
import PortfolioFooter, { footerRowClassName, footerTypeClassName } from "@/components/PortfolioFooter";
import PortfolioImage from "@/components/PortfolioImage";
import { usePortfolioIntro } from "@/hooks/use-portfolio-intro";
import { restorePagePosition } from "@/hooks/use-portfolio-route";
import { usePortfolioReveals } from "@/hooks/use-portfolio-reveals";

const caseStudies = {
  "1": {
    label: "Sony Ci Workflow",
    title: "Designing a Seamless VFX Workflow for Film Production",
    subtitle: "Sony Ci Media Cloud",
    image: project1,
    imageAlt: "Ci Workflow project illustration",
    details: [
      { label: "Client", value: "Sony Pictures" },
      { label: "Role", value: "Product Designer (Consultant)" },
      { label: "Scope", value: "UX/UI, UX Writing, Email Design" },
      { label: "Outcome", value: "Shipped as a commercially available feature announced at NAB 2022; deployed across multiple Screen Gems productions." },
    ],
  },
  "2": {
    label: "Second Project",
    title: "Second Project",
    subtitle: "Case study in progress",
    image: project2,
    imageAlt: "Second project placeholder",
    details: [
      { label: "Client", value: "To be added" },
      { label: "Role", value: "To be added" },
      { label: "Year", value: "—" },
      { label: "Status", value: "Draft" },
    ],
  },
  "3": {
    label: "New Project",
    title: "New Project",
    subtitle: "Case study in progress",
    image: project3,
    imageAlt: "New project placeholder",
    details: [
      { label: "Client", value: "To be added" },
      { label: "Role", value: "Product Designer" },
      { label: "Year", value: "—" },
      { label: "Status", value: "Draft" },
    ],
  },
};

const projectIds = Object.keys(caseStudies);

function ProjectNavigation({ previousId, nextId }: { previousId?: string; nextId?: string }) {
  if (!previousId && !nextId) return null;

  return (
    <nav aria-label="Project navigation" className={`${footerRowClassName} ${footerTypeClassName}`}>
      {previousId && (
        <Link href={`/project/${previousId}`} className="group inline-flex items-center justify-self-start text-foreground hover:opacity-50">
          <span className="motion-arrow motion-arrow-left">←</span>{" Previous"}
        </Link>
      )}
      {nextId && (
        <Link href={`/project/${nextId}`} className="group inline-flex items-center col-start-2 justify-self-end text-foreground hover:opacity-50">
          {"Next "}<span className="motion-arrow motion-arrow-right">→</span>
        </Link>
      )}
    </nav>
  );
}

function PlaceholderCaseStudy() {
  return (
    <div className="border-t border-border pt-4">
      <div className="space-y-12">
           <div data-scroll-text>
             <h3 data-route-step="1" className="uppercase tracking-wide mb-6">OVERVIEW</h3>
             <p data-route-step="2">
              <em>This case study is a placeholder for a future project.</em>
            </p>
             <p data-route-step="2" className="mt-6">
              Add the project context, your role, the problem you addressed, and the outcome here. The page structure is ready for the full story.
            </p>
          </div>

           <div data-scroll-text>
            <h3 className="uppercase tracking-wide mb-6">THE CHALLENGE</h3>
            <p className="text-muted">
              Describe the product, business, or user challenge that shaped the work.
            </p>
          </div>

           <div data-scroll-text>
            <h3 className="uppercase tracking-wide mb-6">APPROACH & OUTCOME</h3>
            <p className="text-muted">
              Document the process, decisions, collaboration, and measurable result when this project is ready to publish.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-media aspect-square flex items-center justify-center text-muted uppercase">
              Image placeholder
            </div>
            <div className="bg-media aspect-square flex items-center justify-center text-muted uppercase">
              Image placeholder
            </div>
          </div>
      </div>
    </div>
  );
}

export default function Project() {
  const rootRef = useRef<HTMLDivElement>(null);
  const [, params] = useRoute("/project/:id");
  const projectId = params?.id ?? "1";
  const project = caseStudies[projectId as keyof typeof caseStudies] ?? caseStudies["1"];
  useLayoutEffect(() => {
    restorePagePosition(`/project/${projectId}`);
  }, [projectId]);
  usePortfolioIntro(rootRef, projectId);
  usePortfolioReveals(rootRef, projectId);
  const isSony = projectId === "1";
  const projectIndex = projectIds.indexOf(projectId);
  const previousId = projectIndex > 0 ? projectIds[projectIndex - 1] : undefined;
  const nextId = projectIndex >= 0 ? projectIds[projectIndex + 1] : undefined;

  return (
    <div ref={rootRef} id="project-top" tabIndex={-1} className="min-h-screen flex flex-col md:flex-row text-[11px] md:text-[12px] leading-[1.6]">
      <div className="md:hidden p-4 border-b border-border h-[60px] flex items-center bg-background">
        <span className="uppercase tracking-wide">
          <Link href="/" className="hover:opacity-50">Portfolio</Link>
          {" / CASE STUDY: "}{project.label}
        </span>
      </div>
      {/* Mobile Navigation (Sticky Bottom) */}
      <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border z-50 flex md:hidden justify-between p-4 px-4 text-[11px]">
        <Link href="/" className="hover:opacity-50">← BACK</Link>
        <Link href="/about" className="uppercase hover:opacity-50">About</Link>
        <a
          href={CONTACT_HREF}
          aria-label="Contact Roque Montez by email"
          className="hover:opacity-50"
        >
          CONTACT
        </a>
      </div>
      {/* Project context stays in view while the story scrolls. */}
      <aside className="w-full md:w-[25%] md:shrink-0 md:border-r border-border md:sticky md:top-0 md:h-screen md:flex md:flex-col md:overflow-hidden bg-background">
        <div className="hidden md:flex p-4 inset-divider h-[88px] items-center justify-between gap-4 shrink-0">
          <Link href="/" className="uppercase tracking-wide hover:opacity-50">Roque Montez</Link>
          <Link href="/about" className="uppercase tracking-wide hover:opacity-50">About</Link>
        </div>
        <div data-project-scroll className="p-4 md:flex-1 md:min-h-0 md:overflow-y-auto">
          <p className="uppercase tracking-wide text-muted mb-4">Case study / 0{projectId}</p>
          <h1 data-intro-step="0" className="text-lg lg:text-xl leading-snug tracking-tight uppercase break-words">
            {project.title}
          </h1>
          <p data-intro-step="1" className="mt-3 text-muted">{project.subtitle}</p>

          <div className="border-t border-border mt-8 pt-4">
            <h2 data-intro-step="1" className="uppercase tracking-wide mb-4">Project details</h2>
            <dl>
              {project.details.map(({ label, value }) => (
                <div key={label} className="grid grid-cols-[72px_minmax(0,1fr)] gap-4 border-b border-border py-3 first:pt-0">
                  <dt data-intro-step="1" className="text-muted">{label}</dt>
                  <dd data-intro-step="1" className="min-w-0">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div className="hidden md:block mt-auto shrink-0 px-4 pb-4">
          <ProjectNavigation previousId={previousId} nextId={nextId} />
        </div>
      </aside>
      {/* Story, images and navigation scroll in the wider column. */}
      <main className="w-full md:w-[75%] min-w-0 flex flex-col min-h-screen">
        <div className="hidden md:flex p-4 inset-divider h-[88px] items-center sticky top-0 bg-background z-10">
          <span className="uppercase tracking-wide">
            <Link href="/" className="hover:opacity-50">Portfolio</Link>
            {" / CASE STUDY: "}{project.label}
          </span>
        </div>
        
        <div key={projectId} className="case-study-story p-4 pb-8 md:pb-12 flex flex-col gap-8 md:gap-12">
          {/* Header Image */}
          <div className="bg-media w-full aspect-[4/3] md:aspect-[16/9] relative overflow-hidden">
            <PortfolioImage
              src={project.image}
              alt={project.imageAlt}
              className="w-full h-full object-cover grayscale brightness-[.75] opacity-90"
              priority
            />
          </div>
          
          {isSony ? (
          <>
          {/* Content */}
          <div className="border-t border-border pt-4 text-left">
              <div className="space-y-12">
                {/* Introduction */}
                <div data-scroll-text>
                  <h3 data-intro-step="3" className="uppercase tracking-wide mb-6">OVERVIEW</h3>
                  <div data-intro-step="3" className="space-y-6">
                    <p>
                      <em>Sony Pictures needed to transform a successful but rough internal proof-of-concept — a system for automating VFX "pulls" and "pushes" — into a production-ready feature within their existing SaaS platform, Ci Media Cloud.</em>
                    </p>
                    <p>
                      I joined as a product design consultant to lead the design integration, translating a complex, multi-stakeholder VFX workflow into an intuitive experience that felt like a natural extension of the product.
                    </p>
                    <p>
                      The feature, branded <strong>Ci Workflow</strong>, went on to process over 1,750 VFX pulls across 975 shots on its first two productions, and was subsequently rolled out to four additional titles.
                    </p>
                  </div>
                </div>

                {/* The Problem */}
                <div data-scroll-text>
                  <h3 className="uppercase tracking-wide mb-6">THE PROBLEM</h3>
                  <div className="space-y-6">
                    <p>
                      Major film productions rely on dozens of coordinated file transfers between editorial teams, VFX vendors, and studios — a process called a "VFX pull." Traditionally, this involved a tangle of manual coordination: emails, spreadsheets, multiple file transfer tools, and several people acting as human traffic controllers for critical unreleased assets.
                    </p>
                    <p>The pain points were clear:</p>
                    <ul className="list-disc pl-4 space-y-2 mt-4 text-muted">
                      <li><strong className="text-foreground font-normal">Fragmented communication</strong> across editorial, VFX vendors, studios, and data teams.</li>
                      <li><strong className="text-foreground font-normal">No single source of truth</strong> for original camera files (OCFs), leading to duplicated assets.</li>
                      <li><strong className="text-foreground font-normal">High error potential</strong> when hundreds of pulls run concurrently across a production.</li>
                      <li><strong className="text-foreground font-normal">Wasted creative time</strong> with VFX editors and vendors managing infrastructure instead of doing creative work.</li>
                    </ul>
                  </div>
                </div>

                {/* Full Width Image Mid-case study */}
                <div className="bg-media w-full aspect-[21/9] relative overflow-hidden my-8">
                  <PortfolioImage src={project1} alt="Ci Workflow visual study" className="w-full h-full object-cover brightness-[.75] opacity-80 grayscale" reveal />
                </div>

                {/* My Role */}
                <div data-scroll-text>
                  <h3 className="uppercase tracking-wide mb-6">MY ROLE & ENGAGEMENT</h3>
                  <div className="space-y-6">
                    <p>
                      An internal Sony team had built the initial proof-of-concept, codenamed <strong>Tiburon</strong>, and validated it against a real production. The system worked — but its interface was minimal and utilitarian, built to prove technical feasibility rather than to serve as a scalable product experience.
                    </p>
                    <p>
                      I was brought in as a product design consultant to take Tiburon from POC to a fully integrated feature within Ci Media Cloud. My responsibilities spanned:
                    </p>
                    <ul className="list-disc pl-4 space-y-2 mt-4 text-muted">
                      <li><span className="text-foreground">End-to-end UX/UI design for the workflow configuration, file ingest, and jobs dashboard views.</span></li>
                      <li><span className="text-foreground">UX writing across the product — making VFX-specific terminology accessible without dumbing it down.</span></li>
                      <li><span className="text-foreground">Email notification design — a critical touchpoint for automated delivery.</span></li>
                      <li><span className="text-foreground">Close collaboration with product and engineering throughout implementation.</span></li>
                    </ul>
                  </div>
                </div>

                {/* Design Challenges */}
                <div data-scroll-text>
                  <h3 className="uppercase tracking-wide mb-6">DESIGN CHALLENGES</h3>
                  <div className="space-y-6">
                    <p>
                      <strong>Fitting a Complex Workflow into an Existing Product</strong><br/>
                      Ci Media Cloud is a broad SaaS platform. Ci Workflow had to feel like it belonged — not like a bolted-on tool with its own design language. This meant working within Ci's existing design system while introducing significant new functionality for complex VFX pulls.
                    </p>
                    <p>
                      <strong>Hiding Technical Complexity</strong><br/>
                      Under the hood, a single VFX pull involves ingesting EDLs, matching them against transcoded master files, generating DPX frames, packaging assets with correct metadata, and delivering them to permissioned vendor accounts. The design goal was to compress this into something that felt effortless: upload your EDL and reference file, configure settings, and let the system handle the rest.
                    </p>
                    <p>
                      <strong>Designing for Multiple User Types</strong><br/>
                      A VFX editor initiating a pull has different needs than a studio executive monitoring asset security, and both differ from a VFX vendor receiving a delivery notification. Each touchpoint had to serve its specific audience clearly.
                    </p>
                  </div>
                </div>

                {/* Understanding the Domain */}
                <div data-scroll-text>
                  <h3 className="uppercase tracking-wide mb-6">UNDERSTANDING THE DOMAIN</h3>
                  <div className="space-y-6">
                    <p>
                      VFX workflows are deeply specialized. Before designing anything, I needed to understand the mental models of every user in the chain — VFX editors, VFX supervisors, editorial teams, studio executives, and vendor data teams. Each group had different priorities, different vocabularies, and different expectations for what "done" looked like.
                    </p>
                    <p>
                      Our client partners led the formal research, but I participated in feedback sessions with a core group of users as we built out each stage of the workflow. These conversations were essential for validating that the design decisions we were making matched how people actually thought about their work — not just how the system processed it technically.
                    </p>
                    <p>Key things I learned:</p>
                    <ul className="list-disc pl-4 space-y-2 mt-4 text-muted">
                      <li><strong className="text-foreground font-normal">VFX editors think in shots and sequences, not files and folders.</strong> The system needed to reflect their creative frame of reference, even though it was fundamentally a file management tool.</li>
                      <li><strong className="text-foreground font-normal">Trust is everything.</strong> When you're handling unreleased film assets worth millions, users need absolute confidence that the right files are going to the right people. Ambiguity in the interface wasn't just a UX problem — it was a security concern.</li>
                      <li><strong className="text-foreground font-normal">Speed matters, but so does visibility.</strong> Users wanted automation that ran around the clock, but they also needed to see exactly where every pull stood at any moment.</li>
                    </ul>
                  </div>
                </div>

                {/* What I Designed */}
                <div data-scroll-text>
                  <h3 className="uppercase tracking-wide mb-6">WHAT I DESIGNED</h3>
                  <div className="space-y-6">
                    <p>
                      <strong>Workflow Configuration & File Ingest</strong><br/>
                      The entry point for creating a VFX pull. Users upload EDLs and reference QuickTime files, configure delivery parameters, and add metadata to provide context for the receiving vendor. I focused on making this flow feel lightweight and sequential — guiding users through what is technically a multi-step process without it feeling like a form. All screens were designed in Figma and iterated on closely with engineering to ensure feasibility within Ci's existing front-end architecture.
                    </p>
                    <p>
                      <strong>Jobs Dashboard</strong><br/>
                      The central monitoring view where production teams track the status of every active workflow. This was the "air traffic control" replacement — giving everyone from editors to studio supervisors a shared, real-time view of what's processing, what's complete, and what needs attention. I designed this to surface the most critical information at a glance while keeping detailed status accessible on demand. I worked with product to define which statuses and data points mattered most, and with engineering on how real-time updates would be surfaced.
                    </p>
                    <p>
                      <strong>Email Notifications</strong><br/>
                      Automated emails were a key interaction layer — often the first way a VFX vendor learned that assets were ready. I designed these notifications to be clear, actionable, and consistent with the Ci brand. Each email needed to communicate what was delivered, provide a direct path to access the files, and reinforce trust that the system was working correctly.
                    </p>
                    <p>
                      <strong>UX Writing</strong><br/>
                      Across every surface, I worked to establish language that was precise enough for VFX professionals but accessible enough for anyone in the production who might interact with the system. This meant defining consistent terminology for workflow states, error messages, and instructional copy — bridging the gap between technical system language and the vocabulary production teams actually use.
                    </p>
                  </div>
                </div>

                {/* Design Principles I Followed */}
                <div data-scroll-text>
                  <h3 className="uppercase tracking-wide mb-6">DESIGN PRINCIPLES I FOLLOWED</h3>
                  <div className="space-y-6">
                    <ul className="list-disc pl-4 space-y-2 text-muted">
                      <li><strong className="text-foreground font-normal">Seamless over flashy.</strong> The best outcome was for Ci Workflow to feel like it had always been part of the product. No jarring transitions, no new paradigms to learn. Existing Ci users should be able to walk up to it and understand it.</li>
                      <li><strong className="text-foreground font-normal">Automate the tedious, surface the meaningful.</strong> The system should handle the mechanical work silently, and only interrupt users when there's something that requires their judgment or attention.</li>
                      <li><strong className="text-foreground font-normal">Clarity builds trust.</strong> Every status indicator, every notification, every label needed to be unambiguous. When you're working with assets for an unreleased film, "probably fine" isn't good enough.</li>
                    </ul>
                  </div>
                </div>

                {/* Outcome & Impact */}
                <div data-scroll-text>
                  <h3 className="uppercase tracking-wide mb-6">OUTCOME & IMPACT</h3>
                  <div className="space-y-6">
                    <p>
                      Ci Workflow shipped as a commercially available feature within Ci Media Cloud, announced at NAB 2022. On its first two productions alone:
                    </p>
                    <ul className="list-disc pl-4 space-y-2 text-muted">
                      <li><span className="text-foreground"><strong>1,750+ VFX pulls</strong> were processed automatically</span></li>
                      <li><span className="text-foreground"><strong>975 shots</strong> were turned over across three months</span></li>
                      <li><span className="text-foreground"><strong>30 TB</strong> of master files were managed in the cloud</span></li>
                    </ul>
                    <p>
                      The system replaced what had previously required multiple people coordinating across email, file transfer tools, and manual tracking. VFX editors described the experience as having "the flexibility of self-pulling with the automation of a lab," and praised the system for processing thousands of frames with reliability, whether handling large batch turnovers or quick one-off requests.
                    </p>
                    <p>
                      The feature was subsequently deployed on four additional productions, and MovieLabs recognized the project as a case study in their 2030 Vision initiative — highlighting its alignment with industry principles around cloud-native workflows, single source of truth, and software-defined automation.
                    </p>
                  </div>
                </div>

                {/* Reflection */}
                <div data-scroll-text>
                  <h3 className="uppercase tracking-wide mb-6">REFLECTION</h3>
                  <div className="space-y-6">
                    <p>
                      This project reinforced something I come back to often: the best design work in enterprise and B2B products is frequently invisible. The goal wasn't to make something that looked impressive in a portfolio screenshot — it was to make a genuinely complex process feel simple enough that VFX editors could focus on their creative work instead of managing file logistics.
                    </p>
                    <p>
                      Working as a consultant on a specialized domain like VFX also sharpened my approach to domain immersion. You can't design well for workflows you don't understand. The time spent learning how VFX editors think, what their real frustrations are, and what "good" looks like in their world was just as important as the pixels I pushed.
                    </p>
                    <p>
                      I'm proud that the result felt like a natural part of Ci rather than an afterthought — and that it's still in production, helping real teams ship real movies.
                    </p>
                  </div>
                </div>
              </div>
          </div>
          
          {/* Additional Images Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
             <div className="bg-media w-full aspect-square relative overflow-hidden">
               <PortfolioImage src={project1} alt="Ci Workflow additional visual" className="w-full h-full object-cover brightness-[.75] opacity-80 grayscale" reveal />
             </div>
             <div className="bg-media w-full aspect-[4/3] md:aspect-square relative overflow-hidden">
               <PortfolioImage src={project1} alt="Ci Workflow additional visual" className="w-full h-full object-cover brightness-[.75] opacity-80 grayscale" reveal />
             </div>
          </div>
          </>
          ) : <PlaceholderCaseStudy />}
          
          {/* Keep navigation after the story when the details rail stacks above it. */}
          <div className="md:hidden">
            <ProjectNavigation previousId={previousId} nextId={nextId} />
          </div>
          
        </div>
        <PortfolioFooter topId="project-top" />
      </main>
    </div>
  );
}
