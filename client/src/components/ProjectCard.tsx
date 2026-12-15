import { Link } from "wouter";
import PortfolioImage from "@/components/PortfolioImage";
import type { portfolioProjects } from "@/data/portfolio-projects";

export const projectCardImageClassName = "portfolio-project-image w-full h-full object-cover grayscale brightness-[.7]";

export default function ProjectCard({ project, index }: {
  project: (typeof portfolioProjects)[number];
  index: number;
}) {
  const titleId = `project-${project.id}-title`;
  const descriptionId = `project-${project.id}-description`;

  return (
    <Link
      href={`/project/${project.id}`}
      aria-labelledby={titleId}
      aria-describedby={descriptionId}
      className="portfolio-project-card block group cursor-pointer focus-visible:outline focus-visible:outline-1 focus-visible:outline-offset-2 focus-visible:outline-foreground"
    >
      <div className="portfolio-project-thumbnail w-full aspect-[3/2] mb-4 relative overflow-hidden">
        <div className="absolute left-4 top-1/3 w-3 h-3 bg-background rounded-full z-10 shadow-inner"></div>
        <div className="absolute left-4 bottom-1/3 w-3 h-3 bg-background rounded-full z-10 shadow-inner"></div>

        <PortfolioImage
          src={project.card.image}
          alt=""
          className={projectCardImageClassName}
          priority={project.card.priority}
          reveal
        />
      </div>

      <div className={`grid grid-cols-1 md:grid-cols-2 gap-4 ${project.card.hasDivider ? "border-b border-border" : ""} ${project.card.roomyDivider ? "pb-[40px]" : "pb-12"}`}>
        <div data-scroll-text className="mb-2 md:mb-0">
          <span id={titleId} className="type-label">
            {index + 1}. {project.label}
          </span>
        </div>
        <div id={descriptionId} data-scroll-text>
          <p className="mb-4"><em>{project.card.lead}</em></p>
          <p>{project.card.summary}</p>
        </div>
      </div>
    </Link>
  );
}
