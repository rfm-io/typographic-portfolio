import { useRef } from "react";
import { Link } from "wouter";
import ProfileSidebar, { CONTACT_HREF } from "@/components/ProfileSidebar";
import PortfolioFooter from "@/components/PortfolioFooter";
import PortfolioImage from "@/components/PortfolioImage";
import { portfolioProjects } from "@/data/portfolio-projects";
import { usePortfolioPosition } from "@/hooks/use-portfolio-position";
import { usePortfolioReveals } from "@/hooks/use-portfolio-reveals";
import ProjectPointerLabel from "@/components/ProjectPointerLabel";

const projectCardImageClassName = "portfolio-project-image w-full h-full object-cover grayscale brightness-[.7]";

function ProjectCard({ project, index }: {
  project: (typeof portfolioProjects)[number];
  index: number;
}) {
  const titleId = `project-${project.id}-title`;
  const descriptionId = `project-${project.id}-description`;

  return (
    <Link
      href={`/project/${project.id}`}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      className="portfolio-project-card block group cursor-pointer focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-foreground"
    >
      <div className="portfolio-project-thumbnail w-full aspect-[3/2] mb-4 relative overflow-hidden">
        <div className="absolute left-4 top-1/3 w-3 h-3 bg-background rounded-full z-10 shadow-inner"></div>
        <div className="absolute left-4 bottom-1/3 w-3 h-3 bg-background rounded-full z-10 shadow-inner"></div>

        <PortfolioImage
          src={project.card.image}
          alt=""
          className={projectCardImageClassName}
          priority={project.card.priority}
          reveal
        />
      </div>

      <div className={`grid grid-cols-1 md:grid-cols-2 gap-4 ${project.card.hasDivider ? "border-b border-border" : ""} ${project.card.roomyDivider ? "pb-[40px]" : "pb-12"}`}>
        <div data-scroll-text className="mb-2 md:mb-0">
          <span id={titleId} className={project.card.uppercaseTitle ? "uppercase" : undefined}>
            {index + 1}. {project.label}
          </span>
        </div>
        <div id={descriptionId} data-scroll-text>
          <p className="mb-4"><em>{project.card.lead}</em></p>
          <p>{project.card.summary}</p>
        </div>
      </div>
    </Link>
  );
}

export default function Home() {
  const rootRef = useRef<HTMLElement>(null);
  const { activeTab, selectTab } = usePortfolioPosition(rootRef);
  usePortfolioReveals(rootRef);

  return (
    <main ref={rootRef} id="portfolio-top" aria-label="Portfolio" tabIndex={-1} className="min-h-screen flex flex-col md:flex-row text-[0.6875rem] md:text-[0.75rem] leading-[1.6]">
      <ProjectPointerLabel rootRef={rootRef} />
      {/* Mobile Navigation (Sticky Bottom) */}
      <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border z-50 flex flex-wrap gap-x-4 gap-y-2 md:hidden justify-between p-4 px-4 text-[0.6875rem]">
        <div className="flex gap-4">
          <button 
            onClick={() => selectTab('info')} 
            className={activeTab === 'info' ? 'underline underline-offset-4' : 'portfolio-tab'}
          >
            INFO
          </button>
          <button 
            onClick={() => selectTab('work')} 
            className={activeTab === 'work' ? 'underline underline-offset-4' : 'portfolio-tab'}
          >
            WORK
          </button>
          <button 
            onClick={() => selectTab('cv')} 
            className={activeTab === 'cv' ? 'underline underline-offset-4' : 'portfolio-tab'}
          >
            CV
          </button>
        </div>
        <a
          href={CONTACT_HREF}
          aria-label="Contact Roque Montez by email"
          className="ml-auto"
        >
          CONTACT
        </a>
      </div>
      {/* Left Column: Profile & Contact */}
      <ProfileSidebar className={`${activeTab === 'info' ? 'flex' : 'hidden'} md:flex`} />
      {/* Middle Column: Material (Projects) */}
      <div className={`w-full md:w-[50%] md:border-r border-border flex-col min-h-screen ${activeTab === 'work' ? 'flex' : 'hidden'} md:flex`}>
        <div className="p-4 inset-divider min-h-[60px] md:min-h-[88px] flex items-center sticky top-0 bg-background z-10">
          <h2 className="uppercase tracking-wide">Work</h2>
        </div>
        
        <div className="p-4 flex flex-col gap-12 md:gap-16 pb-8 md:pb-12">
          {portfolioProjects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
        <PortfolioFooter topId="portfolio-top" />
      </div>
      {/* Right Column: CV */}
      <div className={`w-full md:w-[25%] min-w-0 flex-col h-dvh sticky top-0 bg-background z-10 ${activeTab === 'cv' ? 'flex' : 'hidden'} md:flex`}>
        <div className="p-4 inset-divider min-h-[60px] md:min-h-[88px] flex items-center shrink-0">
          <h2 className="uppercase tracking-wide">CV</h2>
        </div>
        
        <div data-portfolio-scroll="cv" role="region" aria-label="CV" tabIndex={0} className="@container min-h-0 p-4 overflow-y-auto flex-grow pb-20 md:pb-8 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-foreground">
          {/* Education */}
          <div data-scroll-text className="grid grid-cols-1 md:@min-[18rem]:grid-cols-3 gap-4 border-b border-border pb-8 mb-8">
            <h3 className="col-span-1 mb-2 md:@min-[18rem]:mb-0 uppercase md:normal-case">Education</h3>
            <div className="col-span-1 md:@min-[18rem]:col-span-2 min-w-0 flex flex-col gap-6">
              <div>
                Vestibulum Euismod Ultrices<br/>
                (Congue)<br/>
                Suspendisse Aenean Lectus<br/>
                2023
              </div>
              <div>
                Vestibulum Euismod Ultrices<br/>
                (Tincidunt)
              </div>
              <div>
                Aliquam Faucibus Tellus<br/>
                (3 years)
              </div>
            </div>
          </div>
          
          {/* Employment */}
          <div data-scroll-text className="grid grid-cols-1 md:@min-[18rem]:grid-cols-3 gap-4 pb-8">
            <h3 className="col-span-1 mb-2 md:@min-[18rem]:mb-0 uppercase md:normal-case">Employment</h3>
            <div className="col-span-1 md:@min-[18rem]:col-span-2 min-w-0 flex flex-col gap-6">
              <div>
                Vestibulum Ultricies<br/>
                Suspendisse Aenean<br/>
                Vestibulum<br/>
                2023 - 2024
              </div>
              <div>
                Pellentesque Habitant<br/>
                'Morbi Tristique Senectus'<br/>
                Nunc Euismod Faucibus,<br/>
                Porta Libero<br/>
                2024
              </div>
              <div>
                Volutpat Ultricies<br/>
                Curabitur Fringilla Ornare,<br/>
                Duis Quis<br/>
                (since 2020)
              </div>
              <div>
                Aliquam Convallis<br/>
                TEMPUS, TEMPUS, TEMPUS<br/>
                Molestie Vulputate<br/>
                Lacus Venenatis<br/>
                2023
              </div>
              <div>
                Nunc Consequat<br/>
                Donec Euismod Imperdiet,<br/>
                Pharetra Massa<br/>
                2023
              </div>
              <div>
                Volutpat Ultricies<br/>
                Mauris Tristique Congue,<br/>
                Tellus,<br/>
                Suspendisse Aenean, Porta<br/>
                Libero,<br/>
                Gravida Faucibus<br/>
                2023
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
