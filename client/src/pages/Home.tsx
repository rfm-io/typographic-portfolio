import { useState, useEffect } from "react";
import { Link } from "wouter";
import project1 from "@/assets/images/project-1.png";

export default function Home() {
  const [time, setTime] = useState("");
  const [activeTab, setActiveTab] = useState<'info' | 'work' | 'cv'>('work');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-US', { hour12: false }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen flex flex-col md:flex-row text-[11px] leading-[1.6]">
      {/* Mobile Navigation (Sticky Bottom) */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-border z-50 flex md:hidden justify-between p-4 px-4 text-[11px]">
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
        <button className="hover:opacity-50">CONTACT</button>
      </div>
      {/* Left Column: Profile & Contact */}
      <div className={`w-full md:w-[25%] lg:w-[20%] md:border-r border-border flex-col h-screen sticky top-0 bg-white z-10 ${activeTab === 'info' ? 'flex' : 'hidden'} md:flex`}>
        <div className="p-4 border-b border-border h-[60px] flex items-center shrink-0">
          <span className="uppercase tracking-wide">Roque Montez</span>
        </div>
        
        <div className="p-4 flex-grow flex flex-col overflow-y-auto pb-20 md:pb-4">
          <div className="mb-8">
            <h2 className="uppercase tracking-wide mb-4">PROFILE (SAMPLE)</h2>
            <div className="mb-4">
              <a href="mailto:hello@example.com" className="block hover:opacity-50">hello@example.com</a>
              <a href="#" className="block hover:opacity-50">Instagram</a>
            </div>
            <p className="mb-8 pr-4">
              Vestibulum et dignissim magna. Nullam at
              ultrices felis. Suspendisse facilisis
              sagittis sem sit amet tempor. Nam sit amet
              nibh et enim laoreet porta sit amet vel
              purus. Maecenas augue velit, feugiat in
              maximus id, auctor vel ex. Integer placerat
              massa nec tellus.
            </p>
            
            <h2 className="uppercase tracking-wide mb-4 hover:opacity-50 cursor-pointer">CONTACT</h2>
          </div>
          
          <div className="mt-auto pt-8 pb-4">
            <span className="text-gray-400">{time}</span>
          </div>
        </div>
      </div>
      {/* Middle Column: Material (Projects) */}
      <div className={`w-full md:w-[50%] lg:w-[55%] md:border-r border-border flex-col min-h-screen ${activeTab === 'work' ? 'flex' : 'hidden'} md:flex`}>
        <div className="p-4 border-b border-border h-[60px] flex items-center sticky top-0 bg-white z-10">
          <span className="uppercase tracking-wide">Portfolio </span>
        </div>
        
        <div className="p-4 flex flex-col gap-12 pb-24 md:pb-12">
          {/* Project 1 */}
          <div>
            <Link href="/project/1">
              <a className="block bg-[#EFEFEF] w-full aspect-[4/3] mb-4 relative overflow-hidden group cursor-pointer">
                {/* Binder Holes */}
                <div className="absolute left-4 top-1/3 w-3 h-3 bg-white rounded-full z-10 shadow-inner"></div>
                <div className="absolute left-4 bottom-1/3 w-3 h-3 bg-white rounded-full z-10 shadow-inner"></div>
                
                <div className="absolute left-8 top-1/2 -translate-y-1/2 -rotate-90 text-[8px] text-gray-400 tracking-widest origin-left z-10 hidden md:block">
                  Project Documentation
                </div>
                
                <img 
                  src={project1} 
                  alt="Test Project" 
                  className="w-full h-full object-cover mix-blend-multiply opacity-20 group-hover:opacity-100 transition-opacity duration-500" 
                />
              </a>
            </Link>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 border-b border-border pb-12">
              <div className="mb-2 md:mb-0">
                <Link href="/project/1">
                  <a className="hover:underline hover:opacity-50 transition-opacity">1. Test Project</a>
                </Link>
              </div>
              <div className="md:pr-12">
                <p className="mb-4">
                  <em>Nemo Ipsum Dolorem, quae Amet Id Magna
                  Duis Voluptas Officia (1925-2006)
                  Est Commodo Dignissim</em>
                </p>
                <p>
                  Lorem ipsum dolor sit amet, consectetur
                  adipiscing elit. In porta ex a porta
                  blandit. Suspendisse feugiat justo at mauris
                  molestie molestie. Ut mattis urna sed sem
                  pulvinar, vitae rutrum nulla ultrices.
                  Curabitur laoreet erat et sapien venenatis
                  luctus.
                </p>
              </div>
            </div>
          </div>
          
          {/* Project 2 */}
          <div>
            <Link href="/project/2">
              <a className="block bg-[#EFEFEF] w-full aspect-[4/3] mb-4 relative overflow-hidden group cursor-pointer">
                {/* Binder Holes */}
                <div className="absolute left-4 top-1/3 w-3 h-3 bg-white rounded-full z-10 shadow-inner"></div>
                <div className="absolute left-4 bottom-1/3 w-3 h-3 bg-white rounded-full z-10 shadow-inner"></div>
                
                <div className="absolute left-8 top-1/2 -translate-y-1/2 -rotate-90 text-[8px] text-gray-400 tracking-widest origin-left z-10 hidden md:block">
                  Project Documentation
                </div>
                
                <img 
                  src={project1} 
                  alt="Second Project" 
                  className="w-full h-full object-cover mix-blend-multiply opacity-20 group-hover:opacity-100 transition-opacity duration-500" 
                />
              </a>
            </Link>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8 border-b border-border pb-12">
              <div className="mb-2 md:mb-0">
                <Link href="/project/2">
                  <a className="hover:underline hover:opacity-50 transition-opacity">2. Second Project</a>
                </Link>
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
        </div>
      </div>
      {/* Right Column: CV */}
      <div className={`w-full md:w-[25%] lg:w-[25%] flex-col h-screen sticky top-0 bg-white z-10 ${activeTab === 'cv' ? 'flex' : 'hidden'} md:flex`}>
        <div className="p-4 border-b border-border h-[60px] flex items-center shrink-0">
          <span className="uppercase tracking-wide">CV</span>
        </div>
        
        <div className="p-4 overflow-y-auto flex-grow pb-20 md:pb-8">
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
