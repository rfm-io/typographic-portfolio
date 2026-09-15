import { Link, useLocation } from "wouter";
import { CONTACT_HREF } from "@/components/ProfileSidebar";

export function Nav() {
  const [location] = useLocation();

  return (
    <>
      <div className="fixed top-6 left-6 z-50 mix-blend-difference pointer-events-none text-white">
        <Link href="/">
          <a className="font-sans text-[10px] uppercase tracking-[0.2em] pointer-events-auto hover:opacity-50 transition-opacity">
            Studio K—
          </a>
        </Link>
      </div>
      
      <div className="fixed top-6 right-6 z-50 mix-blend-difference pointer-events-none text-white">
        <Link href="/">
          <a className={`font-sans text-[10px] uppercase tracking-[0.2em] pointer-events-auto transition-opacity ${location === '/' ? 'opacity-100' : 'opacity-40 hover:opacity-100'}`}>
            Selected Works
          </a>
        </Link>
      </div>

      <div className="fixed bottom-6 left-6 z-50 mix-blend-difference pointer-events-none text-white">
        <Link href="/about">
          <a className={`font-sans text-[10px] uppercase tracking-[0.2em] pointer-events-auto transition-opacity ${location === '/about' ? 'opacity-100' : 'opacity-40 hover:opacity-100'}`}>
            Information
          </a>
        </Link>
      </div>

      <div className="fixed bottom-6 right-6 z-50 mix-blend-difference pointer-events-none text-white">
          <a href={CONTACT_HREF} className="font-sans text-[10px] uppercase tracking-[0.2em] pointer-events-auto opacity-40 hover:opacity-100 transition-opacity">
          Contact
        </a>
      </div>
    </>
  );
}
