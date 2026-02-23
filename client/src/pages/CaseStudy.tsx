import { useRoute } from "wouter";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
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
    <div className="min-h-screen bg-background pt-32 pb-24">
      <div className="px-6 md:px-12 max-w-[1600px] mx-auto">
        
        <Link href="/" className="inline-flex items-center gap-2 text-sm uppercase tracking-widest text-muted-foreground hover:text-foreground transition-colors mb-16 group">
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Works
        </Link>

        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-6 mb-16 md:mb-24"
        >
          <div className="md:col-span-8">
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-serif leading-[1.1] mb-6">
              {project.title}
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground font-light max-w-2xl leading-relaxed">
              {project.description}
            </p>
          </div>
          
          <div className="md:col-span-3 md:col-start-10 flex flex-col gap-6 pt-4 border-t md:border-t-0 md:border-l border-border md:pl-6">
            <div>
              <span className="text-xs uppercase tracking-widest text-muted-foreground block mb-1">Client</span>
              <span className="font-serif text-lg">{project.client}</span>
            </div>
            <div>
              <span className="text-xs uppercase tracking-widest text-muted-foreground block mb-1">Role</span>
              <span className="font-serif text-lg">{project.role}</span>
            </div>
            <div>
              <span className="text-xs uppercase tracking-widest text-muted-foreground block mb-1">Year</span>
              <span className="font-serif text-lg">{project.year}</span>
            </div>
          </div>
        </motion.div>

        {/* Hero Image */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.3 }}
          className="w-full aspect-[16/9] md:h-[80vh] bg-muted overflow-hidden mb-16 md:mb-32"
        >
          <img 
            src={project.image} 
            alt={project.title}
            className="w-full h-full object-cover filter grayscale"
            data-testid={`img-case-study-${projectId}`}
          />
        </motion.div>

        {/* Story Section Placeholder */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-6 max-w-5xl mx-auto">
          <div className="md:col-span-10 md:col-start-2 prose prose-lg dark:prose-invert">
            <p className="text-xl font-serif leading-relaxed text-balance">
              The project required a deep dive into the brand's core values, stripping away years of accumulated noise to find the fundamental truth of the product. By focusing on essential typography and a rigorous grid system, we were able to create an experience that feels both timeless and aggressively modern.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
