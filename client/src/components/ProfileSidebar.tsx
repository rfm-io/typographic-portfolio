import { useEffect, useState } from "react";

type ProfileSidebarProps = {
  className?: string;
  showContent?: boolean;
};

export const CONTACT_HREF = "mailto:hello@studio.com";

export default function ProfileSidebar({ className = "", showContent = true }: ProfileSidebarProps) {
  const [time, setTime] = useState(() => new Date());

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <aside
      className={`w-full md:w-[25%] min-w-0 md:border-r border-border flex-col h-dvh sticky top-0 bg-background z-10 ${className}`}
    >
      <div className="p-4 inset-divider min-h-[60px] md:min-h-[88px] flex items-center shrink-0">
        <h1 className="uppercase tracking-wide font-bold">Roque Montez</h1>
      </div>
      {showContent && <div data-portfolio-scroll="info" className="min-h-0 p-4 flex-grow flex flex-col overflow-y-auto pb-20 md:pb-4">
        <div className="mb-8">
          <p data-scroll-text className="mb-8 pr-4">
            Vestibulum et dignissim magna. Nullam at ultrices felis. Suspendisse
            facilisis sagittis sem sit amet tempor. Nam sit amet nibh et enim
            laoreet porta sit amet vel purus. Maecenas augue velit, feugiat in
            maximus id, auctor vel ex. Integer placerat massa nec tellus.
          </p>

          <a href={CONTACT_HREF} aria-label="Contact Roque Montez by email">
            CONTACT
          </a>
        </div>

        <div className="mt-auto pt-8 pb-4 flex flex-col gap-2 text-muted">
          <span className="text-[10px] uppercase tracking-wide">Local time · Los Angeles</span>
          <time className="tabular-nums" dateTime={time.toISOString()}>
            {new Intl.DateTimeFormat("en-US", {
              timeZone: "America/Los_Angeles",
              hour: "2-digit",
              minute: "2-digit",
              second: "2-digit",
              hour12: false,
            }).format(time)}
          </time>
        </div>
      </div>}
    </aside>
  );
}