import project1 from "@/assets/images/project-1.png";
import project2 from "@/assets/images/project-2.png";
import project3 from "@/assets/images/project-3.png";

type ProjectDetail = {
  label: string;
  value: string;
};

type PortfolioProject = {
  id: string;
  label: string;
  title: string;
  subtitle: string;
  image: string;
  imageAlt: string;
  details: ProjectDetail[];
  card: {
    lead: string;
    summary: string;
    image: string;
    priority?: boolean;
    uppercaseTitle?: boolean;
    hasDivider: boolean;
    roomyDivider?: boolean;
  };
};

export const portfolioProjects: PortfolioProject[] = [
  {
    id: "1",
    label: "Sony Ci Workflow",
    title: "Designing a Seamless VFX Workflow for Film Production",
    subtitle: "Sony Ci Media Cloud",
    image: project1,
    imageAlt: "Ci Workflow project illustration",
    details: [
      { label: "Client", value: "Sony Pictures" },
      { label: "Role", value: "Product Designer (Consultant)" },
      { label: "Scope", value: "UX/UI, UX Writing, Email Design" },
      { label: "Outcome", value: "Shipped as a commercially available feature announced at NAB 2022; deployed across multiple Screen Gems productions." },
    ],
    card: {
      lead: "Designing a Seamless VFX Workflow for Film Production",
      summary: "Sony Pictures needed to transform a successful but rough internal proof-of-concept into a production-ready feature within their existing SaaS platform, Ci Media Cloud.",
      image: project1,
      priority: true,
      uppercaseTitle: true,
      hasDivider: true,
      roomyDivider: true,
    },
  },
  {
    id: "2",
    label: "Second Project",
    title: "Second Project",
    subtitle: "Case study in progress",
    image: project2,
    imageAlt: "Second project placeholder",
    details: [
      { label: "Client", value: "To be added" },
      { label: "Role", value: "To be added" },
      { label: "Year", value: "—" },
      { label: "Status", value: "Draft" },
    ],
    card: {
      lead: "Vestibulum Euismod Ultrices, Congue Suspendisse Aenean Lectus (2024) Aliquam Faucibus",
      summary: "Pellentesque habitant morbi tristique senectus et netus et malesuada fames ac turpis egestas. Nunc euismod faucibus, porta libero. Curabitur fringilla ornare, duis quis.",
      image: project1,
      hasDivider: true,
    },
  },
  {
    id: "3",
    label: "New Project",
    title: "New Project",
    subtitle: "Case study in progress",
    image: project3,
    imageAlt: "New project placeholder",
    details: [
      { label: "Client", value: "To be added" },
      { label: "Role", value: "Product Designer" },
      { label: "Year", value: "—" },
      { label: "Status", value: "Draft" },
    ],
    card: {
      lead: "Case study in progress",
      summary: "A new project will be added here soon. The placeholder page is ready for the story, process, and outcomes.",
      image: project3,
      hasDivider: false,
    },
  },
];
