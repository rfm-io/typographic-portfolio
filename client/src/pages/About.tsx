import { motion } from "framer-motion";
import portrait from "@/assets/images/portrait.png";

export default function About() {
  return (
    <div className="min-h-screen bg-white text-black pt-32 pb-32">
       <div className="px-6 md:px-12 max-w-[2000px] mx-auto grid grid-cols-12 gap-x-4 md:gap-x-6">
          
          <div className="col-span-12 md:col-span-5 mb-16 md:mb-0">
             <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ duration: 1.2 }}
               className="aspect-[3/4] bg-gray-100 overflow-hidden"
             >
                <img 
                  src={portrait} 
                  alt="Portrait"
                  className="w-full h-full object-cover filter grayscale" 
                  data-testid="img-portrait"
                />
             </motion.div>
          </div>

          <div className="col-span-12 md:col-span-6 md:col-start-7 md:pt-[10%] flex flex-col gap-24 md:gap-32">
             <motion.h1 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 1, delay: 0.2 }}
               className="font-serif text-5xl md:text-7xl lg:text-[6vw] leading-[1] tracking-tight"
             >
               I believe in design<br/>
               that gets out of<br/>
               the way.
             </motion.h1>

             <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ duration: 1, delay: 0.4 }}
               className="font-sans text-lg md:text-xl leading-[1.6] max-w-xl"
             >
               <p className="mb-6 text-black/50">
                 With over a decade of experience, I focus on crafting digital experiences that feel intuitive, human, and perfectly aligned with their purpose.
               </p>
               <p>
                 Currently working as a Lead UX Designer, I bridge the gap between complex system requirements and elegant, minimal user interfaces. My approach is rooted in typographic principles, grid systems, and a deep respect for whitespace.
               </p>
             </motion.div>

             <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ duration: 1, delay: 0.6 }}
               className="grid grid-cols-2 gap-12 font-sans text-[10px] uppercase tracking-[0.2em] text-black/50"
             >
                <div>
                   <span className="block text-black mb-6">Capabilities</span>
                   <ul className="flex flex-col gap-4">
                     <li>Art Direction</li>
                     <li>UI / UX Design</li>
                     <li>Design Systems</li>
                     <li>Prototyping</li>
                     <li>Strategy</li>
                   </ul>
                </div>
                <div>
                   <span className="block text-black mb-6">Connect</span>
                   <ul className="flex flex-col gap-4">
                     <li><a href="#" className="hover:text-black transition-colors">LinkedIn</a></li>
                     <li><a href="#" className="hover:text-black transition-colors">Twitter</a></li>
                     <li><a href="#" className="hover:text-black transition-colors">Read.cv</a></li>
                     <li><a href="mailto:hello@studio.com" className="hover:text-black transition-colors" data-testid="link-email">Email</a></li>
                   </ul>
                </div>
             </motion.div>
          </div>

       </div>
    </div>
  );
}
