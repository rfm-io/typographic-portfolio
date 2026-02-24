import { Link, useRoute } from "wouter";
import { useState, useEffect } from "react";
import project1 from "@/assets/images/project-1.png";

export default function Project() {
  const [, params] = useRoute("/project/:id");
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
      {/* Mobile Navigation (Sticky Bottom) */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-border z-50 flex md:hidden justify-between p-4 px-4 text-[11px]">
        <Link href="/">
          <a className="hover:opacity-50">← BACK</a>
        </Link>
        <button className="hover:opacity-50">CONTACT</button>
      </div>
      {/* Left Column: Profile & Contact */}
      <div className="w-full md:w-[25%] lg:w-[20%] md:border-r border-border flex-col h-screen sticky top-0 bg-white z-10 hidden md:flex">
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
      {/* Main Content Area */}
      <div className="w-full md:w-[75%] lg:w-[80%] flex flex-col min-h-screen">
        <div className="p-4 border-b border-border h-[60px] flex items-center sticky top-0 bg-white z-10">
          <span className="uppercase tracking-wide">
            <Link href="/">
              <a className="hover:opacity-50 transition-opacity">Portfolio</a>
            </Link>
            {" / CASE STUDY: "}{params?.id === '2' ? 'SECOND PROJECT' : 'TEST PROJECT'}
          </span>
        </div>
        
        <div className="p-4 flex flex-col gap-8 md:gap-12 pb-24 md:pb-12">
          
          {/* Mobile Header Info (hidden on desktop) */}
          <div className="md:hidden mt-4">
            <h2 className="uppercase tracking-wide mb-2 text-lg">PROJECT {params?.id || '1'}</h2>
            <p className="mb-4">
              Nemo Ipsum Dolorem, quae Amet Id Magna
              Duis Voluptas Officia (1925-2006)
              Est Commodo Dignissim.
            </p>
          </div>

          {/* Header Image */}
          <div className="bg-[#EFEFEF] w-full aspect-[4/3] md:aspect-[16/9] mb-4 relative overflow-hidden">
            <img 
              src={project1} 
              alt="Test Project" 
              className="w-full h-full object-cover mix-blend-multiply opacity-80" 
            />
          </div>
          
          {/* Content */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
            <div className="md:col-span-4 border-t border-border pt-4">
              <h3 className="uppercase tracking-wide mb-6 text-gray-400">Project Details</h3>
              <div className="flex flex-col gap-4">
                <div className="flex justify-between border-b border-border pb-4">
                  <span className="text-gray-400">Client</span>
                  <span className="text-right">The Fleming Collection</span>
                </div>
                <div className="flex justify-between border-b border-border pb-4">
                  <span className="text-gray-400">Role</span>
                  <span className="text-right">Art Direction<br/>Web Design</span>
                </div>
                <div className="flex justify-between border-b border-border pb-4">
                  <span className="text-gray-400">Year</span>
                  <span className="text-right">2024</span>
                </div>
              </div>
            </div>
            
            <div className="md:col-span-8 border-t border-border pt-4">
              <h3 className="uppercase tracking-wide mb-6 text-gray-400">Overview</h3>
              <div className="space-y-6 text-[12px] md:text-[13px] leading-relaxed max-w-2xl">
                <p className="text-[14px] md:text-[16px] leading-[1.6]">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. In porta ex a porta blandit. 
                  Suspendisse feugiat justo at mauris molestie molestie.
                </p>
                <p>
                  Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. 
                  Nunc euismod faucibus, porta libero. Curabitur fringilla ornare, duis quis. Vestibulum euismod 
                  ultrices congue.
                </p>
                <p>
                  Ut mattis urna sed sem pulvinar, vitae rutrum nulla ultrices. Curabitur laoreet erat et sapien 
                  venenatis luctus. Nullam sit amet elementum sapien.
                </p>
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
          
          {/* Bottom Navigation */}
          <div className="border-t border-border pt-8 mt-4 md:mt-12 flex justify-between uppercase">
            <span className="text-gray-400">Previous Project</span>
            {params?.id === '2' ? (
              <Link href="/project/1"><a className="hover:opacity-50">Test Project →</a></Link>
            ) : (
              <Link href="/project/2"><a className="hover:opacity-50">Next Project →</a></Link>
            )}
          </div>
          
        </div>
      </div>
    </div>
  );
}
