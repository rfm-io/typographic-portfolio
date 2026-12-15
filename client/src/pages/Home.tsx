import { useRef } from "react";
import ProfileSidebar, { CONTACT_HREF } from "@/components/ProfileSidebar";
import PortfolioFooter from "@/components/PortfolioFooter";
import ProjectCard from "@/components/ProjectCard";
import { portfolioProjects } from "@/data/portfolio-projects";
import { usePortfolioPosition } from "@/hooks/use-portfolio-position";
import { usePortfolioReveals } from "@/hooks/use-portfolio-reveals";
import ProjectPointerLabel from "@/components/ProjectPointerLabel";

export default function Home() {
  const rootRef = useRef<HTMLElement>(null);
  const { activeTab, selectTab } = usePortfolioPosition(rootRef);
  usePortfolioReveals(rootRef);

  return (
    <main ref={rootRef} id="portfolio-top" aria-label="Portfolio" tabIndex={-1} className="min-h-screen flex flex-col md:flex-row">
      <ProjectPointerLabel rootRef={rootRef} />
      {/* Mobile Navigation (Sticky Bottom) */}
      <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border z-50 flex flex-wrap gap-x-4 gap-y-2 md:hidden justify-between p-4 px-4">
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
          <h2 className="type-label">Work</h2>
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
          <h2 className="type-label">CV</h2>
        </div>
        
        <div data-portfolio-scroll="cv" role="region" aria-label="CV" tabIndex={0} className="@container min-h-0 p-4 overflow-y-auto flex-grow pb-20 md:pb-8 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-foreground">
          {/* Education */}
          <div data-scroll-text className="grid grid-cols-1 md:@min-[18rem]:grid-cols-3 gap-4 border-b border-border pb-8 mb-8">
            <h3 className="col-span-1 mb-2 md:@min-[18rem]:mb-0 type-label">Education</h3>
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
            <h3 className="col-span-1 mb-2 md:@min-[18rem]:mb-0 type-label">Employment</h3>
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
