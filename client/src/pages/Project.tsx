import { Link, useRoute } from "wouter";
import project1 from "@/assets/images/project-1.png";
import project3 from "@/assets/images/project-3.png";
import ProfileSidebar, { CONTACT_HREF } from "@/components/ProfileSidebar";

function PlaceholderCaseStudy() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 pt-[16px] text-center">
      <div className="md:col-span-4 border-border pt-4 border-t-[1px] text-left">
        <h3 className="uppercase tracking-wide mb-6">PROJECT DETAILS</h3>
        <div className="flex flex-col gap-4">
          <div className="flex border-b border-border pb-4 justify-between gap-4">
            <span className="text-[#2a2a2a]">Client</span>
            <span className="text-right">To be added</span>
          </div>
          <div className="flex border-b border-border pb-4 justify-between gap-4">
            <span className="text-[#2a2a2a]">Role</span>
            <span className="text-right">Product Designer</span>
          </div>
          <div className="flex border-b border-border pb-4 justify-between gap-4">
            <span className="text-[#2a2a2a]">Year</span>
            <span className="text-right">—</span>
          </div>
          <div className="flex border-b border-border pb-4 justify-between gap-4">
            <span className="text-[#2a2a2a]">Status</span>
            <span className="text-right">Draft</span>
          </div>
        </div>
      </div>

      <div className="md:col-span-8 border-t border-border pt-4 text-left">
        <div className="space-y-12">
          <div>
            <h3 className="uppercase tracking-wide mb-6">OVERVIEW</h3>
            <p>
              <em>This case study is a placeholder for a future project.</em>
            </p>
            <p className="mt-6">
              Add the project context, your role, the problem you addressed, and the outcome here. The page structure is ready for the full story.
            </p>
          </div>

          <div>
            <h3 className="uppercase tracking-wide mb-6">THE CHALLENGE</h3>
            <p className="text-gray-500">
              Describe the product, business, or user challenge that shaped the work.
            </p>
          </div>

          <div>
            <h3 className="uppercase tracking-wide mb-6">APPROACH & OUTCOME</h3>
            <p className="text-gray-500">
              Document the process, decisions, collaboration, and measurable result when this project is ready to publish.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-[#EFEFEF] aspect-square flex items-center justify-center text-gray-400 uppercase">
              Image placeholder
            </div>
            <div className="bg-[#EFEFEF] aspect-square flex items-center justify-center text-gray-400 uppercase">
              Image placeholder
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Project() {
  const [, params] = useRoute("/project/:id");
  const projectId = params?.id ?? "1";
  const isThirdProject = projectId === "3";

  return (
    <div className="min-h-screen flex flex-col md:flex-row text-[11px] leading-[1.6]">
      {/* Mobile Navigation (Sticky Bottom) */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-border z-50 flex md:hidden justify-between p-4 px-4 text-[11px]">
        <Link href="/" className="hover:opacity-50">← BACK</Link>
        <a
          href={CONTACT_HREF}
          aria-label="Contact Roque Montez by email"
          className="hover:opacity-50"
        >
          CONTACT
        </a>
      </div>
      {/* Keep the name rail, but hide the profile content on case studies. */}
      <ProfileSidebar className="hidden md:flex" showContent={false} />
      {/* Main Content Area */}
      <div className="w-full md:w-[75%] lg:w-[80%] flex flex-col min-h-screen">
        <div className="p-4 border-b border-border h-[60px] flex items-center sticky top-0 bg-white z-10">
          <span className="uppercase tracking-wide">
            <Link href="/" className="hover:opacity-50 transition-opacity">Portfolio</Link>
            {" / CASE STUDY: "}{projectId === "2" ? "SECOND PROJECT" : isThirdProject ? "NEW PROJECT" : "SONY CI WORKFLOW"}
          </span>
        </div>
        
        <div className="p-4 flex flex-col md:gap-12 pb-24 md:pb-12 gap-[24px]">
          
          {/* Mobile Header Info (hidden on desktop) */}
          <div className="md:hidden mt-4">
            <h2 className="uppercase tracking-wide mb-2 text-lg">{isThirdProject ? "NEW PROJECT" : "SONY CI WORKFLOW"}</h2>
            <p className="mb-4 text-gray-500">
              {isThirdProject ? "Case study in progress." : "Designing a Seamless VFX Workflow for Film Production."}
            </p>
          </div>

          {/* Desktop Title Header */}
          <div className="hidden md:block mb-[0px] mt-[16px]">
            <h1 className="text-2xl tracking-tight mb-2 uppercase font-medium text-left">
              {isThirdProject ? "New Project" : "Designing a Seamless VFX Workflow for Film Production"}
            </h1>
            <p className="text-[#2d2d2d]">
              {isThirdProject ? "Case study in progress" : "Sony Ci Media Cloud"}
            </p>
          </div>

          {/* Header Image */}
          <div className="bg-[#EFEFEF] w-full aspect-[4/3] md:aspect-[16/9] mb-4 relative overflow-hidden">
            <img 
              src={isThirdProject ? project3 : project1}
              alt={isThirdProject ? "New project placeholder" : "Ci Workflow"}
              className="w-full h-full object-cover mix-blend-multiply opacity-80" 
            />
          </div>
          
          {isThirdProject ? <PlaceholderCaseStudy /> : (
          <>
          {/* Content */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 pt-[16px] text-center">
            <div className="md:col-span-4 border-border pt-4 border-t-[1px] text-left">
              <h3 className="uppercase tracking-wide mb-6">PROJECT DETAILS</h3>
              <div className="flex flex-col gap-4">
                <div className="flex border-b border-border pb-4 justify-start gap-[27px]">
                  <span className="text-[#2a2a2a]">Client</span>
                  <span className="text-right">Sony Pictures</span>
                </div>
                <div className="flex border-b border-border pb-4 justify-start items-start gap-[41px]">
                  <span className="text-[#2a2a2a]">Role</span>
                  <span className="text-left">Product Designer<br/>(Consultant)</span>
                </div>
                <div className="flex border-b border-border pb-4 justify-start gap-[35px]">
                  <span className="text-[#2a2a2a]">Scope</span>
                  <span className="text-left">UX/UI, UX Writing<br/>Email Design</span>
                </div>
                <div className="flex border-b border-border pb-4 flex-row justify-between">
                  <span className="mb-2 text-[#2a2a2a]">Outcome</span>
                  <span className="text-[#2a2a2a] ml-[20px] mr-[0px] text-left">Shipped as a commercially available feature announced at NAB 2022; deployed across multiple Screen Gems productions.</span>
                </div>
              </div>
            </div>
            
            <div className="md:col-span-8 border-t border-border pt-4 text-left">
              <div className="space-y-12">
                {/* Introduction */}
                <div>
                  <h3 className="uppercase tracking-wide mb-6">OVERVIEW</h3>
                  <div className="space-y-6">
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
                <div>
                  <h3 className="uppercase tracking-wide mb-6">THE PROBLEM</h3>
                  <div className="space-y-6">
                    <p>
                      Major film productions rely on dozens of coordinated file transfers between editorial teams, VFX vendors, and studios — a process called a "VFX pull." Traditionally, this involved a tangle of manual coordination: emails, spreadsheets, multiple file transfer tools, and several people acting as human traffic controllers for critical unreleased assets.
                    </p>
                    <p>The pain points were clear:</p>
                    <ul className="list-disc pl-4 space-y-2 mt-4 text-gray-500">
                      <li><strong className="text-foreground font-normal">Fragmented communication</strong> across editorial, VFX vendors, studios, and data teams.</li>
                      <li><strong className="text-foreground font-normal">No single source of truth</strong> for original camera files (OCFs), leading to duplicated assets.</li>
                      <li><strong className="text-foreground font-normal">High error potential</strong> when hundreds of pulls run concurrently across a production.</li>
                      <li><strong className="text-foreground font-normal">Wasted creative time</strong> with VFX editors and vendors managing infrastructure instead of doing creative work.</li>
                    </ul>
                  </div>
                </div>

                {/* Full Width Image Mid-case study */}
                <div className="bg-[#EFEFEF] w-full aspect-[21/9] relative overflow-hidden my-8">
                  <img src={project1} className="w-full h-full object-cover mix-blend-multiply opacity-60 grayscale" />
                </div>

                {/* My Role */}
                <div>
                  <h3 className="uppercase tracking-wide mb-6">MY ROLE & ENGAGEMENT</h3>
                  <div className="space-y-6">
                    <p>
                      An internal Sony team had built the initial proof-of-concept, codenamed <strong>Tiburon</strong>, and validated it against a real production. The system worked — but its interface was minimal and utilitarian, built to prove technical feasibility rather than to serve as a scalable product experience.
                    </p>
                    <p>
                      I was brought in as a product design consultant to take Tiburon from POC to a fully integrated feature within Ci Media Cloud. My responsibilities spanned:
                    </p>
                    <ul className="list-disc pl-4 space-y-2 mt-4 text-gray-500">
                      <li><span className="text-foreground">End-to-end UX/UI design for the workflow configuration, file ingest, and jobs dashboard views.</span></li>
                      <li><span className="text-foreground">UX writing across the product — making VFX-specific terminology accessible without dumbing it down.</span></li>
                      <li><span className="text-foreground">Email notification design — a critical touchpoint for automated delivery.</span></li>
                      <li><span className="text-foreground">Close collaboration with product and engineering throughout implementation.</span></li>
                    </ul>
                  </div>
                </div>

                {/* Design Challenges */}
                <div>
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
                <div>
                  <h3 className="uppercase tracking-wide mb-6">UNDERSTANDING THE DOMAIN</h3>
                  <div className="space-y-6">
                    <p>
                      VFX workflows are deeply specialized. Before designing anything, I needed to understand the mental models of every user in the chain — VFX editors, VFX supervisors, editorial teams, studio executives, and vendor data teams. Each group had different priorities, different vocabularies, and different expectations for what "done" looked like.
                    </p>
                    <p>
                      Our client partners led the formal research, but I participated in feedback sessions with a core group of users as we built out each stage of the workflow. These conversations were essential for validating that the design decisions we were making matched how people actually thought about their work — not just how the system processed it technically.
                    </p>
                    <p>Key things I learned:</p>
                    <ul className="list-disc pl-4 space-y-2 mt-4 text-gray-500">
                      <li><strong className="text-foreground font-normal">VFX editors think in shots and sequences, not files and folders.</strong> The system needed to reflect their creative frame of reference, even though it was fundamentally a file management tool.</li>
                      <li><strong className="text-foreground font-normal">Trust is everything.</strong> When you're handling unreleased film assets worth millions, users need absolute confidence that the right files are going to the right people. Ambiguity in the interface wasn't just a UX problem — it was a security concern.</li>
                      <li><strong className="text-foreground font-normal">Speed matters, but so does visibility.</strong> Users wanted automation that ran around the clock, but they also needed to see exactly where every pull stood at any moment.</li>
                    </ul>
                  </div>
                </div>

                {/* What I Designed */}
                <div>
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
                <div>
                  <h3 className="uppercase tracking-wide mb-6">DESIGN PRINCIPLES I FOLLOWED</h3>
                  <div className="space-y-6">
                    <ul className="list-disc pl-4 space-y-2 text-gray-500">
                      <li><strong className="text-foreground font-normal">Seamless over flashy.</strong> The best outcome was for Ci Workflow to feel like it had always been part of the product. No jarring transitions, no new paradigms to learn. Existing Ci users should be able to walk up to it and understand it.</li>
                      <li><strong className="text-foreground font-normal">Automate the tedious, surface the meaningful.</strong> The system should handle the mechanical work silently, and only interrupt users when there's something that requires their judgment or attention.</li>
                      <li><strong className="text-foreground font-normal">Clarity builds trust.</strong> Every status indicator, every notification, every label needed to be unambiguous. When you're working with assets for an unreleased film, "probably fine" isn't good enough.</li>
                    </ul>
                  </div>
                </div>

                {/* Outcome & Impact */}
                <div>
                  <h3 className="uppercase tracking-wide mb-6">OUTCOME & IMPACT</h3>
                  <div className="space-y-6">
                    <p>
                      Ci Workflow shipped as a commercially available feature within Ci Media Cloud, announced at NAB 2022. On its first two productions alone:
                    </p>
                    <ul className="list-disc pl-4 space-y-2 text-gray-500">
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
                <div>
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
          </div>
          
          {/* Additional Images Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
             <div className="bg-[#EFEFEF] w-full aspect-square relative overflow-hidden">
               <img src={project1} className="w-full h-full object-cover mix-blend-multiply opacity-50 grayscale" />
             </div>
             <div className="bg-[#EFEFEF] w-full aspect-[4/3] md:aspect-square relative overflow-hidden">
               <img src={project1} className="w-full h-full object-cover mix-blend-multiply opacity-30" />
             </div>
          </div>
          </>
          )}
          
          {/* Bottom Navigation */}
          <div className="border-t border-border pt-8 mt-4 md:mt-12 flex justify-between uppercase">
            {projectId === "1" ? (
              <span className="text-gray-400">Previous Project</span>
            ) : (
              <Link href={`/project/${Number(projectId) - 1}`} className="hover:opacity-50">← Previous Project</Link>
            )}
            {projectId === "3" ? (
              <span className="text-gray-400">Next Project</span>
            ) : (
              <Link href={`/project/${Number(projectId) + 1}`} className="hover:opacity-50">Next Project →</Link>
            )}
          </div>
          
        </div>
      </div>
    </div>
  );
}
