import { useEffect, useState } from "react";

type ProfileSidebarProps = {
  className?: string;
  showContent?: boolean;
};

export const CONTACT_HREF = "mailto:hello@studio.com";

export default function ProfileSidebar({ className = "", showContent = true }: ProfileSidebarProps) {
  const [time, setTime] = useState("");
  const [clockPaused, setClockPaused] = useState(false);

  useEffect(() => {
    if (clockPaused) return;
    const updateTime = () => {
      setTime(new Date().toLocaleTimeString("en-US", { hour12: false }));
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, [clockPaused]);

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

        <div className="mt-auto pt-8 pb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-muted">
          <span className="tabular-nums">{time}</span>
          <button type="button" onClick={() => setClockPaused((paused) => !paused)} className="min-h-6">
            {clockPaused ? "Resume clock" : "Pause clock"}
          </button>
        </div>
      </div>}
    </aside>
  );
}