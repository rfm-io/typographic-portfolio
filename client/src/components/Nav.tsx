import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";

export function Nav() {
  const [location] = useLocation();

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 mix-blend-difference px-6 py-8 md:px-12 flex justify-between items-start pointer-events-none">
      <Link href="/" className="font-serif text-2xl font-medium tracking-tight text-white pointer-events-auto hover:opacity-70 transition-opacity">
        Studio.
      </Link>
      
      <div className="flex flex-col gap-2 items-end pointer-events-auto">
        <Link href="/" className={`text-sm uppercase tracking-widest text-white transition-opacity ${location === '/' ? 'opacity-100' : 'opacity-40 hover:opacity-100'}`}>
          Selected Works
        </Link>
        <Link href="/about" className={`text-sm uppercase tracking-widest text-white transition-opacity ${location === '/about' ? 'opacity-100' : 'opacity-40 hover:opacity-100'}`}>
          Information
        </Link>
      </div>
    </nav>
  );
}
