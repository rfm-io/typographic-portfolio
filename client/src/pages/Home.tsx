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
    <div className="min-h-screen bg-background pt-32 pb-24">
      <div className="px-6 md:px-12 max-w-[1600px] mx-auto">
        
        {/* Intro */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mb-32 md:mb-48 mt-12 md:mt-24 max-w-4xl"
        >
          <h1 className="text-4xl md:text-6xl lg:text-7xl xl:text-8xl leading-[1.1] font-serif">
            Designing systems that are clear, <br />
            <span className="italic text-muted-foreground">purposeful</span>, and beautiful.
          </h1>
        </motion.div>

        {/* Projects List */}
        <div className="flex flex-col gap-24 md:gap-40">
          {PROJECTS.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className={`group flex flex-col ${index % 2 !== 0 ? 'md:items-end' : ''}`}
            >
              <Link href={`/case-study/${project.id}`} className={`block w-full ${index % 2 !== 0 ? 'md:w-3/4' : 'md:w-5/6 lg:w-3/4'}`}>
                <div className="relative overflow-hidden mb-6 aspect-[16/9] md:aspect-auto md:h-[60vh] bg-muted cursor-pointer">
                  <motion.div 
                    className="w-full h-full"
                    whileHover={{ scale: 1.03 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <img 
                      src={project.image} 
                      alt={project.title}
                      className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-700"
                      data-testid={`img-project-${project.id}`}
                    />
                  </motion.div>
                </div>
                
                <div className="flex justify-between items-start border-t border-border pt-4">
                  <div>
                    <span className="text-xs uppercase tracking-widest text-muted-foreground mb-2 block">{project.id} — {project.category}</span>
                    <h2 className="text-2xl md:text-3xl font-serif">{project.title}</h2>
                  </div>
                  <span className="text-sm">{project.year}</span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
