import { useRef } from "react";
import { Link } from "wouter";
import project1 from "@/assets/images/project-1.png";
import project3 from "@/assets/images/project-3.png";
import ProfileSidebar, { CONTACT_HREF } from "@/components/ProfileSidebar";
import PortfolioFooter from "@/components/PortfolioFooter";
import PortfolioImage from "@/components/PortfolioImage";
import { usePortfolioPosition } from "@/hooks/use-portfolio-position";
import { usePortfolioIntro } from "@/hooks/use-portfolio-intro";
import { usePortfolioReveals } from "@/hooks/use-portfolio-reveals";
import ProjectPointerLabel from "@/components/ProjectPointerLabel";

const projectCardImageClassName = "portfolio-project-image w-full h-full object-cover grayscale brightness-[.7]";

export default function Home() {
  const rootRef = useRef<HTMLDivElement>(null);
  const { activeTab, selectTab } = usePortfolioPosition(rootRef);
  usePortfolioIntro(rootRef);
  usePortfolioReveals(rootRef);

  return (
    <div ref={rootRef} id="portfolio-top" tabIndex={-1} className="min-h-screen flex flex-col md:flex-row text-[11px] md:text-[12px] leading-[1.6]">
      <ProjectPointerLabel rootRef={rootRef} />
      {/* Mobile Navigation (Sticky Bottom) */}
      <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border z-50 flex md:hidden justify-between p-4 px-4 text-[11px]">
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
        >
          CONTACT
        </a>
      </div>
      {/* Left Column: Profile & Contact */}
      <ProfileSidebar className={`${activeTab === 'info' ? 'mobile-tab-active flex' : 'hidden'} md:flex`} />
      {/* Middle Column: Material (Projects) */}
      <div className={`w-full md:w-[50%] md:border-r border-border flex-col min-h-screen ${activeTab === 'work' ? 'mobile-tab-active flex' : 'hidden'} md:flex`}>
        <div className="p-4 inset-divider h-[60px] md:h-[88px] flex items-center sticky top-0 bg-background z-10">
          <span data-intro-step="0" className="uppercase tracking-wide">Work</span>
        </div>
        
        <div className="p-4 flex flex-col gap-12 md:gap-16 pb-8 md:pb-12">
          {/* Project 1 */}
          <Link
            href="/project/1"
            aria-labelledby="project-1-title"
            aria-describedby="project-1-description"
            className="portfolio-project-card block group cursor-pointer focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-foreground"
          >
            <div className="portfolio-project-thumbnail bg-media w-full aspect-[3/2] mb-4 relative overflow-hidden">
                {/* Binder Holes */}
                <div className="absolute left-4 top-1/3 w-3 h-3 bg-background rounded-full z-10 shadow-inner"></div>
                <div className="absolute left-4 bottom-1/3 w-3 h-3 bg-background rounded-full z-10 shadow-inner"></div>
                
                <PortfolioImage
                  src={project1} 
                  alt="" 
                  className={projectCardImageClassName}
                  priority
                />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-b border-border pb-[40px]">
              <div data-scroll-text data-intro-step="3" className="mb-2 md:mb-0">
                <span id="project-1-title" className="uppercase">1. Sony Ci Workflow</span>
              </div>
              <div id="project-1-description" data-scroll-text data-intro-step="3">
                <p className="mb-4">
                  <em>Designing a Seamless VFX Workflow for Film Production</em>
                </p>
                <p>
                  Sony Pictures needed to transform a successful but rough internal proof-of-concept into a production-ready feature within their existing SaaS platform, Ci Media Cloud.
                </p>
              </div>
            </div>
          </Link>
          
          {/* Project 2 */}
          <Link
            href="/project/2"
            aria-labelledby="project-2-title"
            aria-describedby="project-2-description"
            className="portfolio-project-card block group cursor-pointer focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-foreground"
          >
            <div className="portfolio-project-thumbnail bg-media w-full aspect-[3/2] mb-4 relative overflow-hidden">
                {/* Binder Holes */}
                <div className="absolute left-4 top-1/3 w-3 h-3 bg-background rounded-full z-10 shadow-inner"></div>
                <div className="absolute left-4 bottom-1/3 w-3 h-3 bg-background rounded-full z-10 shadow-inner"></div>
                
                <PortfolioImage
                  src={project1} 
                  alt="" 
                  className={projectCardImageClassName}
                />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-b border-border pb-12">
              <div data-scroll-text data-route-step="1" className="mb-2 md:mb-0">
                <span id="project-2-title">2. Second Project</span>
              </div>
              <div id="project-2-description" data-scroll-text data-route-step="2">
                <p className="mb-4">
                  <em>Vestibulum Euismod Ultrices, Congue
                  Suspendisse Aenean Lectus (2024)
                  Aliquam Faucibus</em>
                </p>
                <p>
                  Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nunc euismod faucibus, porta libero. Curabitur fringilla ornare, duis quis.
                </p>
              </div>
            </div>
          </Link>

          {/* Project 3 */}
          <Link
            href="/project/3"
            aria-labelledby="project-3-title"
            aria-describedby="project-3-description"
            className="portfolio-project-card block group cursor-pointer focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-foreground"
          >
            <div className="portfolio-project-thumbnail bg-media w-full aspect-[3/2] mb-4 relative overflow-hidden">
              <div className="absolute left-4 top-1/3 w-3 h-3 bg-background rounded-full z-10 shadow-inner"></div>
              <div className="absolute left-4 bottom-1/3 w-3 h-3 bg-background rounded-full z-10 shadow-inner"></div>

              <PortfolioImage
                src={project3}
                alt=""
                className={projectCardImageClassName}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-12">
              <div data-scroll-text data-route-step="1" className="mb-2 md:mb-0">
                <span id="project-3-title">3. New Project</span>
              </div>
              <div id="project-3-description" data-scroll-text data-route-step="2">
                <p className="mb-4">
                  <em>Case study in progress</em>
                </p>
                <p>
                  A new project will be added here soon. The placeholder page is ready for the story, process, and outcomes.
                </p>
              </div>
            </div>
          </Link>
        </div>
        <PortfolioFooter topId="portfolio-top" />
      </div>
      {/* Right Column: CV */}
      <div className={`w-full md:w-[25%] flex-col h-screen sticky top-0 bg-background z-10 ${activeTab === 'cv' ? 'mobile-tab-active flex' : 'hidden'} md:flex`}>
        <div className="p-4 inset-divider h-[60px] md:h-[88px] flex items-center shrink-0">
          <span data-intro-step="0" className="uppercase tracking-wide">CV</span>
        </div>
        
        <div data-portfolio-scroll="cv" className="p-4 overflow-y-auto flex-grow pb-20 md:pb-8">
          {/* Education */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-b border-border pb-8 mb-8">
            <div data-intro-step="1" className="col-span-1 mb-2 md:mb-0 uppercase md:normal-case">Education</div>
            <div data-intro-step="1" className="col-span-2 flex flex-col gap-6">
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
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pb-8">
            <div data-intro-step="1" className="col-span-1 mb-2 md:mb-0 uppercase md:normal-case">Employment</div>
            <div data-intro-step="1" className="col-span-2 flex flex-col gap-6">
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
    </div>
  );
}
