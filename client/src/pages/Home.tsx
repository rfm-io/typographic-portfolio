import { Link } from "wouter";
import { motion } from "framer-motion";

// Import generated assets directly
import project1 from "@/assets/images/project-1.png";
import project2 from "@/assets/images/project-2.png";
import project3 from "@/assets/images/project-3.png";

const PROJECTS = [
  {
    id: "01",
    title: "Minimalist Space",
    category: "Interior / Architecture",
    year: "2024",
    image: project1,
  },
  {
    id: "02",
    title: "Swiss Poster Series",
    category: "Graphic / Typography",
    year: "2023",
    image: project2,
  },
  {
    id: "03",
    title: "Interface Design",
    category: "Digital / UI UX",
    year: "2023",
    image: project3,
  },
];

export default function Home() {
  return (
    <div className="min-h-screen bg-white text-black">
      {/* Intro */}
      <div className="px-6 md:px-12 pt-[25vh] pb-[15vh] max-w-[2000px] mx-auto">
        <motion.h1 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-[12vw] md:text-[9vw] leading-[0.9] tracking-tighter indent-[-0.05em]"
        >
          Selected <span className="italic font-light text-black/40">Works</span><br/>
          (2023—2024)
        </motion.h1>
      </div>

      {/* Projects */}
      <div className="px-6 md:px-12 pb-32 max-w-[2000px] mx-auto flex flex-col gap-32 md:gap-[20vh]">
        {PROJECTS.map((project, index) => (
          <div key={project.id} className="grid grid-cols-12 gap-x-4 md:gap-x-6 items-end">
             {/* Staggered project layouts */}
             {index % 2 === 0 ? (
                <>
                  <div className="col-span-12 md:col-span-4 md:col-start-2 mb-6 md:mb-0">
                     <h2 className="font-serif text-5xl md:text-6xl lg:text-[5vw] leading-[1] tracking-tight mb-6">{project.title}</h2>
                     <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-black/50">{project.id} — {project.category}</p>
                  </div>
                  <div className="col-span-12 md:col-span-6 md:col-start-7">
                    <Link href={`/case-study/${project.id}`}>
                      <a className="block group overflow-hidden bg-gray-100 cursor-pointer">
                         <img 
                           src={project.image} 
                           alt={project.title} 
                           className="w-full aspect-[4/5] object-cover filter grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-[1.2s] ease-[0.16,1,0.3,1]" 
                           data-testid={`img-project-${project.id}`}
                         />
                      </a>
                    </Link>
                  </div>
                </>
             ) : (
                <>
                  <div className="col-span-12 md:col-span-7 md:col-start-1 order-2 md:order-1 mt-6 md:mt-0">
                    <Link href={`/case-study/${project.id}`}>
                      <a className="block group overflow-hidden bg-gray-100 cursor-pointer">
                         <img 
                           src={project.image} 
                           alt={project.title} 
                           className="w-full aspect-[16/9] object-cover filter grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-[1.2s] ease-[0.16,1,0.3,1]" 
                           data-testid={`img-project-${project.id}`}
                         />
                      </a>
                    </Link>
                  </div>
                  <div className="col-span-12 md:col-span-4 md:col-start-9 order-1 md:order-2 md:pb-[10%]">
                     <h2 className="font-serif text-5xl md:text-6xl lg:text-[5vw] leading-[1] tracking-tight mb-6">{project.title}</h2>
                     <p className="font-sans text-[10px] uppercase tracking-[0.2em] text-black/50">{project.id} — {project.category}</p>
                  </div>
                </>
             )}
          </div>
        ))}
      </div>
    </div>
  );
}
