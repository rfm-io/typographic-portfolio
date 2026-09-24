type PortfolioFooterProps = {
  topId: string;
};

export default function PortfolioFooter({ topId }: PortfolioFooterProps) {
  return (
    <footer className="mt-auto px-4 pb-24 md:pb-4 text-[10px] uppercase tracking-wide text-muted">
      <div className="border-t border-border grid grid-cols-2 lg:grid-cols-[1fr_auto_1fr] items-start gap-x-3 gap-y-2 pb-[16px] pt-[20px]">
        <span>© {new Date().getFullYear()} Roque Montez</span>
        <span className="order-3 col-span-2 lg:order-none lg:col-span-1 lg:text-center">• Selected work / Product design</span>
        <a href={`#${topId}`} className="order-2 lg:order-none justify-self-end text-foreground hover:underline">Back to top ↑</a>
      </div>
    </footer>
  );
}