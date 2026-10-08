import { useEffect, useState } from "react";
import { Link } from "wouter";

type ProfileSidebarProps = {
  className?: string;
  showContent?: boolean;
};

export const CONTACT_HREF = "mailto:hello@studio.com";

export default function ProfileSidebar({ className = "", showContent = true }: ProfileSidebarProps) {
  const [time, setTime] = useState("");

  useEffect(() => {
    const updateTime = () => {
      setTime(new Date().toLocaleTimeString("en-US", { hour12: false }));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <aside
      className={`w-full md:w-[25%] md:border-r border-border flex-col h-screen sticky top-0 bg-background z-10 ${className}`}
    >
      <div className="p-4 inset-divider h-[60px] md:h-[88px] flex items-center shrink-0">
        <span data-intro-step="0" className="uppercase tracking-wide">Roque Montez</span>
      </div>
      {showContent && <div data-portfolio-scroll="info" className="p-4 flex-grow flex flex-col overflow-y-auto pb-20 md:pb-4">
        <div className="mb-8">
          <p data-intro-step="1" className="mb-8 pr-4">
            Vestibulum et dignissim magna. Nullam at ultrices felis. Suspendisse
            facilisis sagittis sem sit amet tempor. Nam sit amet nibh et enim
            laoreet porta sit amet vel purus. Maecenas augue velit, feugiat in
            maximus id, auctor vel ex. Integer placerat massa nec tellus.
          </p>

          <nav aria-label="Profile" className="flex gap-4 mb-4 uppercase tracking-wide">
            <Link href="/about" className="hover:opacity-50">About</Link>
            <a
              href={CONTACT_HREF}
              aria-label="Contact Roque Montez by email"
              className="hover:opacity-50"
            >
              CONTACT
            </a>
          </nav>
        </div>

        <div className="mt-auto pt-8 pb-4">
          <span className="text-muted">{time}</span>
        </div>
      </div>}
    </aside>
  );
}