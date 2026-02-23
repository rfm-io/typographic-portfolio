import { useRoute } from "wouter";
import { motion } from "framer-motion";
import { Link } from "wouter";

import project1 from "@/assets/images/project-1.png";
import project2 from "@/assets/images/project-2.png";
import project3 from "@/assets/images/project-3.png";

const PROJECT_DATA: Record<string, any> = {
  "01": {
    title: "Minimalist Space",
    category: "Interior / Architecture",
    year: "2024",
    client: "Studio K",
    role: "Lead Designer",
    image: project1,
    description: "A comprehensive redesign of a residential space focusing on light, texture, and raw materials. The approach strips away the non-essential to reveal the true character of the architecture."
  },
  "02": {
    title: "Swiss Poster Series",
    category: "Graphic / Typography",
    year: "2023",
    client: "Exhibition 04",
    role: "Art Director",
    image: project2,
    description: "An exploration of grid systems and typographic hierarchy inspired by the International Typographic Style. The series utilizes stark contrast and pure geometry to convey complex information clearly."
  },
  "03": {
    title: "Interface Design",
    category: "Digital / UI UX",
    year: "2023",
    client: "Tech.co",
    role: "UX/UI Designer",
    image: project3,
    description: "Creating a completely new design language for a digital tool. The interface relies almost entirely on typography and spacing to denote hierarchy, resulting in an incredibly focused user experience."
  }
};

export default function CaseStudy() {
  const [, params] = useRoute("/case-study/:id");
  const projectId = params?.id;
  const project = projectId ? PROJECT_DATA[projectId] : null;

  if (!project) return <div>Project not found</div>;

  return (
    <div className="min-h-screen bg-white text-black pb-32">
       {/* Hero Image Full Bleed */}
       <motion.div 
         initial={{ opacity: 0 }}
         animate={{ opacity: 1 }}
         transition={{ duration: 1.2 }}
         className="w-full h-screen relative bg-gray-100 overflow-hidden"
       >
         <img 
           src={project.image} 
           alt={project.title}
           className="w-full h-full object-cover filter grayscale"
           data-testid={`img-case-study-${projectId}`}
         />
         
         {/* Overlay Title */}
         <div className="absolute inset-0 flex items-end p-6 md:p-12 mix-blend-difference text-white pb-24 md:pb-12">
           <h1 className="font-serif text-[12vw] leading-[0.9] tracking-tighter indent-[-0.03em]">{project.title}</h1>
         </div>
       </motion.div>

       {/* Project Details */}
       <div className="px-6 md:px-12 mt-24 md:mt-32 max-w-[2000px] mx-auto grid grid-cols-12 gap-x-4 md:gap-x-6">
         <div className="col-span-12 md:col-span-3 font-sans text-[10px] uppercase tracking-[0.2em] text-black/40 flex flex-col gap-8 mb-16 md:mb-0">
            <div>
              <span className="block mb-2 text-black">Client</span>
              {project.client}
            </div>
            <div>
              <span className="block mb-2 text-black">Role</span>
              {project.role}
            </div>
            <div>
              <span className="block mb-2 text-black">Year</span>
              {project.year}
            </div>
         </div>

         <div className="col-span-12 md:col-span-7 md:col-start-5">
            <p className="font-serif text-4xl md:text-5xl lg:text-[4vw] leading-[1.1] tracking-tight text-balance">
              {project.description}
            </p>
            
            <p className="font-sans text-base md:text-lg leading-[1.8] mt-16 max-w-2xl text-black/70">
               The project required a deep dive into the brand's core values, stripping away years of accumulated noise to find the fundamental truth of the product. By focusing on essential typography and a rigorous grid system, we were able to create an experience that feels both timeless and aggressively modern.
            </p>
         </div>
       </div>
    </div>
  );
}
