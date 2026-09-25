type PortfolioFooterProps = {
  topId: string;
};

export default function PortfolioFooter({ topId }: PortfolioFooterProps) {
  return (
    <footer className="mt-auto px-4 pb-24 md:pb-4 text-[10px] uppercase tracking-wide text-muted">
      <div className="border-t border-border grid grid-cols-2 items-start gap-x-3 pb-[16px] pt-[20px]">
        <span>© {new Date().getFullYear()} Roque Montez. All rights reserved.</span>
        <a href={`#${topId}`} className="justify-self-end text-foreground hover:underline">Back to top ↑</a>
      </div>
    </footer>
  );
}