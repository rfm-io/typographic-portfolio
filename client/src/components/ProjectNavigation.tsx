import { Link } from "wouter";
import { footerRowClassName, footerTypeClassName } from "@/components/PortfolioFooter";

export default function ProjectNavigation({ previousId, nextId }: { previousId?: string; nextId?: string }) {
  if (!previousId && !nextId) return null;

  return (
    <nav aria-label="Project navigation" className={`${footerRowClassName} ${footerTypeClassName}`}>
      {previousId && (
        <Link href={`/project/${previousId}`} className="group inline-flex items-center justify-self-start text-foreground">
          <span className="motion-arrow motion-arrow-left">←</span>{" Previous"}
        </Link>
      )}
      {nextId && (
        <Link href={`/project/${nextId}`} className="group inline-flex items-center col-start-2 justify-self-end text-foreground">
          {"Next "}<span className="motion-arrow motion-arrow-right">→</span>
        </Link>
      )}
    </nav>
  );
}
