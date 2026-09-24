import { useState } from "react";
import { Link } from "wouter";
import project1 from "@/assets/images/project-1.png";
import project3 from "@/assets/images/project-3.png";
import ProfileSidebar, { CONTACT_HREF } from "@/components/ProfileSidebar";

export default function Home() {
  const [activeTab, setActiveTab] = useState<'info' | 'work' | 'cv'>('work');

  return (
    <div id="portfolio-top" className="min-h-screen flex flex-col md:flex-row text-[11px] md:text-[12px] leading-[1.6]">
      {/* Mobile Navigation (Sticky Bottom) */}
      <div className="fixed bottom-0 left-0 right-0 bg-background border-t border-border z-50 flex md:hidden justify-between p-4 px-4 text-[11px]">
        <div className="flex gap-4">
          <button 
            onClick={() => setActiveTab('info')} 
            className={activeTab === 'info' ? 'underline' : 'hover:opacity-50'}
          >
            INFO
          </button>
          <button 
            onClick={() => setActiveTab('work')} 
            className={activeTab === 'work' ? 'underline' : 'hover:opacity-50'}
          >
            WORK
          </button>
          <button 
            onClick={() => setActiveTab('cv')} 
            className={activeTab === 'cv' ? 'underline' : 'hover:opacity-50'}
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
      <ProfileSidebar className={`${activeTab === 'info' ? 'flex' : 'hidden'} md:flex`} />
      {/* Middle Column: Material (Projects) */}
      <div className={`w-full md:w-[50%] md:border-r border-border flex-col min-h-screen ${activeTab === 'work' ? 'flex' : 'hidden'} md:flex`}>
        <div className="p-4 inset-divider h-[60px] md:h-[88px] flex items-center sticky top-0 bg-background z-10 pl-[32px] pr-[32px]">
          <span className="uppercase tracking-wide">Portfolio </span>
        </div>
        
        <div className="p-4 flex flex-col gap-12 md:gap-16 pb-8 md:pb-12 justify-end items-center pl-[32px] pr-[32px] pt-[32px]">
          {/* Project 1 */}
          <div>
            <Link href="/project/1" className="block bg-media w-full aspect-[3/2] mb-4 relative overflow-hidden group cursor-pointer">
                {/* Binder Holes */}
                <div className="absolute left-4 top-1/3 w-3 h-3 bg-background rounded-full z-10 shadow-inner"></div>
                <div className="absolute left-4 bottom-1/3 w-3 h-3 bg-background rounded-full z-10 shadow-inner"></div>
                
                <div className="absolute left-8 top-1/2 -translate-y-1/2 -rotate-90 text-[8px] text-muted tracking-widest origin-left z-10 hidden md:block">
                  Project Documentation
                </div>
                
                <img 
                  src={project1} 
                  alt="Sony Ci Workflow" 
                  className="w-full h-full object-cover grayscale brightness-[.7] opacity-75 group-hover:brightness-100 group-hover:opacity-100 transition-all duration-500"
                />
            </Link>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 border-b border-border pb-12">
              <div className="mb-2 md:mb-0">
                <Link href="/project/1" className="hover:underline hover:opacity-50 transition-opacity uppercase">1. Sony Ci Workflow</Link>
              </div>
              <div className="md:pr-12">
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
            <Link href="/project/2" className="block bg-media w-full aspect-[3/2] mb-4 relative overflow-hidden group cursor-pointer">
                {/* Binder Holes */}
                <div className="absolute left-4 top-1/3 w-3 h-3 bg-background rounded-full z-10 shadow-inner"></div>
                <div className="absolute left-4 bottom-1/3 w-3 h-3 bg-background rounded-full z-10 shadow-inner"></div>
                
                <div className="absolute left-8 top-1/2 -translate-y-1/2 -rotate-90 text-[8px] text-muted tracking-widest origin-left z-10 hidden md:block">
                  Project Documentation
                </div>
                
                <img 
                  src={project1} 
                  alt="Second Project" 
                  className="w-full h-full object-cover grayscale brightness-[.7] opacity-75 group-hover:brightness-100 group-hover:opacity-100 transition-all duration-500"
                />
            </Link>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 border-b border-border pb-12">
              <div className="mb-2 md:mb-0">
                <Link href="/project/2" className="hover:underline hover:opacity-50 transition-opacity">2. Second Project</Link>
              </div>
              <div className="md:pr-12">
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
            <Link href="/project/3" className="block bg-media w-full aspect-[3/2] mb-4 relative overflow-hidden group cursor-pointer">
              <div className="absolute left-4 top-1/3 w-3 h-3 bg-background rounded-full z-10 shadow-inner"></div>
              <div className="absolute left-4 bottom-1/3 w-3 h-3 bg-background rounded-full z-10 shadow-inner"></div>

              <div className="absolute left-8 top-1/2 -translate-y-1/2 -rotate-90 text-[8px] text-muted tracking-widest origin-left z-10 hidden md:block">
                Project Documentation
              </div>

              <img
                src={project3}
                alt="Third project placeholder"
                className="w-full h-full object-cover grayscale brightness-[.7] opacity-75 group-hover:brightness-100 group-hover:opacity-100 transition-all duration-500"
              />
            </Link>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 pb-12">
              <div className="mb-2 md:mb-0">
                <Link href="/project/3" className="hover:underline hover:opacity-50 transition-opacity">
                  3. New Project
                </Link>
              </div>
              <div className="md:pr-12">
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
        <footer className="mt-auto px-4 pb-24 md:pb-4 text-[10px] uppercase tracking-wide text-muted">
          <div className="border-t border-border pt-4 grid grid-cols-2 lg:grid-cols-[1fr_auto_1fr] items-start gap-x-3 gap-y-2">
            <span>© {new Date().getFullYear()} Roque Montez</span>
            <span className="order-3 col-span-2 lg:order-none lg:col-span-1 lg:text-center">• Selected work / Product design</span>
            <a href="#portfolio-top" className="order-2 lg:order-none justify-self-end text-foreground hover:underline">Back to top ↑</a>
          </div>
        </footer>
      </div>
      {/* Right Column: CV */}
      <div className={`w-full md:w-[25%] flex-col h-screen sticky top-0 bg-background z-10 ${activeTab === 'cv' ? 'flex' : 'hidden'} md:flex`}>
        <div className="p-4 inset-divider h-[60px] md:h-[88px] flex items-center shrink-0 pl-[32px] pr-[32px]">
          <span className="uppercase tracking-wide">CV</span>
        </div>
        
        <div className="p-4 overflow-y-auto flex-grow pb-20 md:pb-8 pl-[32px] pr-[32px]">
          {/* Education */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 border-b border-border pb-8 mb-8">
            <div className="col-span-1 mb-2 md:mb-0 uppercase md:normal-case">Education</div>
            <div className="col-span-2 flex flex-col gap-6">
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
            <div className="col-span-1 mb-2 md:mb-0 uppercase md:normal-case">Employment</div>
            <div className="col-span-2 flex flex-col gap-6">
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
