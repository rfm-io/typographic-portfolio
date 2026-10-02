type PortfolioFooterProps = {
  topId: string;
};

export const footerRowClassName = "border-t border-border grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-3 min-h-[69px] md:min-h-0 pb-[16px] pt-[20px]";
export const footerTypeClassName = "text-[10px] uppercase tracking-wide text-muted";

export default function PortfolioFooter({ topId }: PortfolioFooterProps) {
  return (
    <footer className={`mt-auto px-4 pb-24 md:pb-4 ${footerTypeClassName}`}>
      <div className={footerRowClassName}>
        <span>© {new Date().getFullYear()} Roque Montez. All rights reserved.</span>
        <a href={`#${topId}`} className="group inline-flex items-center justify-self-end text-foreground hover:underline">
          {"Back to top "}<span className="motion-arrow motion-arrow-up">↑</span>
        </a>
      </div>
    </footer>
  );
}