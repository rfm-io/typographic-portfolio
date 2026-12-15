import { Link } from "wouter";
import PortfolioName from "@/components/PortfolioName";

export default function NotFound() {
  return (
    <main id="portfolio-top" tabIndex={-1} className="min-h-screen flex flex-col">
      <div className="p-4 inset-divider min-h-[60px] md:min-h-[88px] flex items-center">
        <Link href="/"><PortfolioName /></Link>
      </div>
      <div className="p-4 flex-1 flex flex-col justify-center gap-4 max-w-[48ch]">
        <h1 className="type-display">Page not found</h1>
        <p className="text-muted">There's nothing at this address. It may have moved, or the link may be mistyped.</p>
        <Link href="/" className="group inline-flex items-center gap-1 type-label self-start">
          <span className="motion-arrow motion-arrow-left">←</span>Back to work
        </Link>
      </div>
    </main>
  );
}
