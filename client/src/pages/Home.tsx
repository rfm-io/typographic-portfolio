import { useRef } from "react";
import { Link } from "wouter";
import project1 from "@/assets/images/project-1.png";
import project3 from "@/assets/images/project-3.png";
import ProfileSidebar, { CONTACT_HREF } from "@/components/ProfileSidebar";
import PortfolioFooter from "@/components/PortfolioFooter";
import PortfolioImage from "@/components/PortfolioImage";
import { usePortfolioPosition } from "@/hooks/use-portfolio-position";
import { usePortfolioIntro } from "@/hooks/use-portfolio-intro";

const projectCardImageClassName = "portfolio-project-image w-full h-full object-cover grayscale brightness-[.7] opacity-75 group-hover:brightness-100 group-hover:opacity-100";

export default function Home() {
  const rootRef = useRef<HTMLDivElement>(null);
  const { activeTab, selectTab } = usePortfolioPosition(rootRef);
  usePortfolioIntro(rootRef);

  return (
    <div ref={rootRef} id="portfolio-top" className="min-h-screen flex flex-col md:flex-row text-[11px] md:text-[12px] leading-[1.6]">
      {/* Mobile Navigation (Sticky Bottom) */}
      <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border z-50 flex md:hidden justify-between p-4 px-4 text-[11px]">
        <div className="flex gap-4">
          <button 
            onClick={() => selectTab('info')} 
            className={`transition-opacity duration-200 ease-out motion-reduce:transition-none ${activeTab === 'info' ? 'underline underline-offset-4' : 'hover:opacity-50'}`}
          >
            INFO
          </button>
          <button 
            onClick={() => selectTab('work')} 
            className={`transition-opacity duration-200 ease-out motion-reduce:transition-none ${activeTab === 'work' ? 'underline underline-offset-4' : 'hover:opacity-50'}`}
          >
            WORK
          </button>
          <button 
            onClick={() => selectTab('cv')} 
            className={`transition-opacity duration-200 ease-out motion-reduce:transition-none ${activeTab === 'cv' ? 'underline underline-offset-4' : 'hover:opacity-50'}`}
          >
            CV
          </button>
        </div>
        <a
          href={CONTACT_HREF}
          aria-label="Contact Roque Montez by email"
          className="hover:opacity-50"
        >
          CONTACT
        </a>
      </div>
      {/* Left Column: Profile & Contact */}
      <ProfileSidebar className={`${activeTab === 'info' ? 'mobile-tab-active flex' : 'hidden'} md:flex`} />
      {/* Middle Column: Material (Projects) */}
      <div className={`w-full md:w-[50%] md:border-r border-border flex-col min-h-screen ${activeTab === 'work' ? 'mobile-tab-active flex' : 'hidden'} md:flex`}>
        <div className="p-4 inset-divider h-[60px] md:h-[88px] flex items-center sticky top-0 bg-background z-10">
          <span data-intro-step="0" className="uppercase tracking-wide">Portfolio </span>
        </div>
        
        <div className="p-4 flex flex-col gap-12 md:gap-16 pb-8 md:pb-12">
          {/* Project 1 */}
          <div>
            <Link href="/project/1" className="portfolio-project-card block bg-media w-full aspect-[3/2] mb-4 relative overflow-hidden group cursor-pointer focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-foreground">
                {/* Binder Holes */}
                <div className="absolute left-4 top-1/3 w-3 h-3 bg-background rounded-full z-10 shadow-inner"></div>
                <div className="absolute left-4 bottom-1/3 w-3 h-3 bg-background rounded-full z-10 shadow-inner"></div>
                
                <PortfolioImage
                  src={project1} 
                  alt="Sony Ci Workflow" 
                  className={projectCardImageClassName}
                  priority
                />
            </Link>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-b border-border pb-12">
              <div data-intro-step="3" className="mb-2 md:mb-0">
                <Link href="/project/1" className="uppercase transition-opacity duration-200 ease-out hover:underline hover:opacity-50 motion-reduce:transition-none">1. Sony Ci Workflow</Link>
              </div>
              <div data-intro-step="3">
                <p className="mb-4">
                  <em>Designing a Seamless VFX Workflow for Film Production</em>
                </p>
                <p>
                  Sony Pictures needed to transform a successful but rough internal proof-of-concept into a production-ready feature within their existing SaaS platform, Ci Media Cloud.
                </p>
              </div>
            </div>
          </div>
          
          {/* Project 2 */}
          <div>
            <Link href="/project/2" className="portfolio-project-card block bg-media w-full aspect-[3/2] mb-4 relative overflow-hidden group cursor-pointer focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-foreground">
                {/* Binder Holes */}
                <div className="absolute left-4 top-1/3 w-3 h-3 bg-background rounded-full z-10 shadow-inner"></div>
                <div className="absolute left-4 bottom-1/3 w-3 h-3 bg-background rounded-full z-10 shadow-inner"></div>
                
                <PortfolioImage
                  src={project1} 
                  alt="Second Project" 
                  className={projectCardImageClassName}
                  reveal
                />
            </Link>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-b border-border pb-12">
              <div className="mb-2 md:mb-0">
                <Link href="/project/2" className="transition-opacity duration-200 ease-out hover:underline hover:opacity-50 motion-reduce:transition-none">2. Second Project</Link>
              </div>
              <div>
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
          </div>

          {/* Project 3 */}
          <div>
            <Link href="/project/3" className="portfolio-project-card block bg-media w-full aspect-[3/2] mb-4 relative overflow-hidden group cursor-pointer focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-foreground">
              <div className="absolute left-4 top-1/3 w-3 h-3 bg-background rounded-full z-10 shadow-inner"></div>
              <div className="absolute left-4 bottom-1/3 w-3 h-3 bg-background rounded-full z-10 shadow-inner"></div>

              <PortfolioImage
                src={project3}
                alt="Third project placeholder"
                className={projectCardImageClassName}
                reveal
              />
            </Link>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pb-12">
              <div className="mb-2 md:mb-0">
                <Link href="/project/3" className="transition-opacity duration-200 ease-out hover:underline hover:opacity-50 motion-reduce:transition-none">
                  3. New Project
                </Link>
              </div>
              <div>
                <p className="mb-4">
                  <em>Case study in progress</em>
                </p>
                <p>
                  A new project will be added here soon. The placeholder page is ready for the story, process, and outcomes.
                </p>
              </div>
            </div>
          </div>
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
