import { motion } from "framer-motion";
import portrait from "@/assets/images/portrait.png";

export default function About() {
  return (
    <div className="min-h-screen bg-background pt-32 pb-24">
      <div className="px-6 md:px-12 max-w-[1600px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-6 mt-12 md:mt-24">
          
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="md:col-span-5 md:col-start-2 order-2 md:order-1"
          >
            <div className="aspect-[3/4] bg-muted sticky top-32 overflow-hidden">
              <img 
                src={portrait} 
                alt="Portrait of the designer" 
                className="w-full h-full object-cover filter grayscale"
                data-testid="img-portrait"
              />
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="md:col-span-5 md:col-start-8 order-1 md:order-2 flex flex-col gap-16"
          >
            <div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif leading-[1.1] mb-8">
                I believe in design that gets out of the way.
              </h1>
              
              <div className="prose prose-lg dark:prose-invert">
                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed font-light">
                  With over a decade of experience, I focus on crafting digital experiences that feel intuitive, human, and perfectly aligned with their purpose.
                </p>
                <p className="mt-6 text-foreground/80 leading-relaxed">
                  Currently working as a Lead UX Designer, I bridge the gap between complex system requirements and elegant, minimal user interfaces. My approach is rooted in typographic principles, grid systems, and a deep respect for whitespace.
                </p>
              </div>
            </div>

            <div className="border-t border-border pt-8">
              <h3 className="text-sm uppercase tracking-widest text-muted-foreground mb-6">Capabilities</h3>
              <ul className="flex flex-col gap-4 font-serif text-xl md:text-2xl">
                <li>Art Direction</li>
                <li>User Interface Design</li>
                <li>Design Systems</li>
                <li>Prototyping & Motion</li>
                <li>UX Strategy</li>
              </ul>
            </div>

            <div className="border-t border-border pt-8">
              <h3 className="text-sm uppercase tracking-widest text-muted-foreground mb-6">Contact</h3>
              <a 
                href="mailto:hello@studio.com" 
                className="font-serif text-2xl md:text-3xl hover:italic transition-all inline-block"
                data-testid="link-email"
              >
                hello@studio.com
              </a>
              
              <div className="flex gap-6 mt-8 text-sm uppercase tracking-widest">
                <a href="#" className="hover:opacity-50 transition-opacity">LinkedIn</a>
                <a href="#" className="hover:opacity-50 transition-opacity">Twitter</a>
                <a href="#" className="hover:opacity-50 transition-opacity">Read.cv</a>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </div>
  );
}
