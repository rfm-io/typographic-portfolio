import { useState, useEffect } from "react";
import project1 from "@/assets/images/project-1.png";

export default function Home() {
  const [time, setTime] = useState("");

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
      {/* Left Column: Profile & Contact - FIXED */}
      <div className="w-full md:w-[25%] lg:w-[20%] border-r border-border flex flex-col h-screen sticky top-0 bg-white z-10">
        <div className="p-4 border-b border-border h-[60px] flex items-center shrink-0">
          <span className="uppercase tracking-wide">CARGO DEMO TEMPLATE</span>
        </div>
        
        <div className="p-4 flex-grow flex flex-col overflow-y-auto">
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

      {/* Middle Column: Material (Projects) - SCROLLABLE */}
      <div className="w-full md:w-[50%] lg:w-[55%] border-r border-border flex flex-col min-h-screen">
        <div className="p-4 border-b border-border h-[60px] flex items-center sticky top-0 bg-white z-10">
          <span className="uppercase tracking-wide">MATERIAL (SAMPLE)</span>
        </div>
        
        <div className="p-4 flex flex-col gap-12">
          {/* Project 1 */}
          <div>
            <div className="bg-[#EFEFEF] w-full aspect-[4/3] mb-4 relative overflow-hidden group">
              {/* Binder Holes */}
              <div className="absolute left-4 top-1/3 w-3 h-3 bg-white rounded-full z-10 shadow-inner"></div>
              <div className="absolute left-4 bottom-1/3 w-3 h-3 bg-white rounded-full z-10 shadow-inner"></div>
              
              <div className="absolute left-8 top-1/2 -translate-y-1/2 -rotate-90 text-[8px] text-gray-400 tracking-widest origin-left z-10">
                Project Documentation
              </div>
              
              <img 
                src={project1} 
                alt="Test Project" 
                className="w-full h-full object-cover mix-blend-multiply opacity-20 group-hover:opacity-100 transition-opacity duration-500" 
              />
            </div>
            
            <div className="grid grid-cols-2 gap-8 border-b border-border pb-12">
              <div>
                1. Test Project
              </div>
              <div className="pr-12">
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
          
          {/* Empty Space for scrolling effect like in mockup */}
          <div className="bg-[#EFEFEF] w-full aspect-[4/1] relative">
            <div className="absolute left-4 top-1/2 w-3 h-3 bg-white rounded-full z-10 shadow-inner -translate-y-1/2"></div>
          </div>
        </div>
      </div>

      {/* Right Column: CV - FIXED */}
      <div className="w-full md:w-[25%] lg:w-[25%] flex flex-col h-screen sticky top-0 bg-white z-10 hidden md:flex">
        <div className="p-4 border-b border-border h-[60px] flex items-center shrink-0">
          <span className="uppercase tracking-wide">CV (SAMPLE)</span>
        </div>
        
        <div className="p-4 overflow-y-auto flex-grow pb-8">
          {/* Education */}
          <div className="grid grid-cols-3 gap-4 border-b border-border pb-8 mb-8">
            <div className="col-span-1">Education</div>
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
          <div className="grid grid-cols-3 gap-4 pb-8">
            <div className="col-span-1">Employment</div>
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
