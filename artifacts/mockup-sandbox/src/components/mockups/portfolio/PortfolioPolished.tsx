import { useState } from "react";
import "./PortfolioPolished.css";

type Tab = "info" | "work" | "cv";

const projects = [
  { id: "01", title: "Sony Ci Workflow", kind: "product design / 2022", className: "portfolio-polished__media--one", summary: "Designing a seamless VFX workflow for film production.", body: "Turning a rough internal proof-of-concept into a production-ready feature for Ci Media Cloud." },
  { id: "02", title: "Second project", kind: "case study / 2024", className: "portfolio-polished__media--two", summary: "A considered system for moving complex work forward.", body: "A case study in progress. The process, decisions, and outcomes will be documented here." },
  { id: "03", title: "New project", kind: "case study / soon", className: "portfolio-polished__media--three", summary: "A new story is taking shape.", body: "An evolving project with room for the story, process, and result." },
];

export function PortfolioPolished() {
  const [activeTab, setActiveTab] = useState<Tab>("work");
  const show = (tab: Tab) => activeTab === tab ? "portfolio-polished__panel" : "portfolio-polished__panel portfolio-polished__panel--hidden";

  return (
    <main className="portfolio-polished">
      <div className="portfolio-polished__shell">
        <section className={show("info")} aria-label="Profile">
          <div>
            <div className="portfolio-polished__portrait" aria-hidden="true">RM</div>
            <p className="portfolio-polished__eyebrow">Independent designer</p>
            <h1 className="portfolio-polished__title">Roque<br />Montez</h1>
            <p className="portfolio-polished__intro"><em>Product designer working across film, culture, and the tools that make both possible.</em><br /><br />Currently based in Los Angeles. Available for selected collaborations.</p>
          </div>
          <div>
            <p className="portfolio-polished__eyebrow">Get in touch</p>
            <a className="portfolio-polished__contact" href="mailto:hello@roquemontez.com">hello@roquemontez.com ↗</a>
          </div>
        </section>

        <section className={show("work")} aria-label="Selected work">
          <header className="portfolio-polished__topbar"><span className="portfolio-polished__mark">Portfolio / 2024—25</span><span className="portfolio-polished__eyebrow">Selected work</span></header>
          <div className="portfolio-polished__workbody">
            {projects.map((project) => (
              <article className="portfolio-polished__project" key={project.id}>
                <div className={`portfolio-polished__media ${project.className}`} role="img" aria-label={`${project.title} preview`}>
                  <span className="portfolio-polished__hole portfolio-polished__hole--top" />
                  <span className="portfolio-polished__hole portfolio-polished__hole--bottom" />
                  <span className="portfolio-polished__stamp">Project documentation</span>
                  <div className="portfolio-polished__media-grid" aria-hidden="true"><span /><span /><span /><span /></div>
                </div>
                <div className="portfolio-polished__meta">
                  <a href="#case-study" className="portfolio-polished__project-link">{project.id}. {project.title}<br /><span className="portfolio-polished__eyebrow">{project.kind}</span></a>
                  <div className="portfolio-polished__description"><em>{project.summary}</em>{project.body}</div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className={show("cv")} aria-label="Curriculum vitae">
          <div className="portfolio-polished__cv-title"><h2>CV</h2><span className="portfolio-polished__eyebrow">Updated 06.24</span></div>
          <div className="portfolio-polished__cv-section"><h3>Education</h3><div className="portfolio-polished__cv-item"><strong>ArtCenter College of Design</strong><time>2019</time></div><div className="portfolio-polished__cv-item"><strong>Graphic design / interaction</strong><time>BA</time></div></div>
          <div className="portfolio-polished__cv-section"><h3>Selected experience</h3><div className="portfolio-polished__cv-item"><strong>Sony Pictures<br /><span>Product design consultant</span></strong><time>21—22</time></div><div className="portfolio-polished__cv-item"><strong>Roque Montez<br /><span>Independent designer</span></strong><time>20—now</time></div><div className="portfolio-polished__cv-item"><strong>Various studios<br /><span>Design / direction</span></strong><time>17—20</time></div></div>
          <div className="portfolio-polished__cv-section"><h3>Capabilities</h3><p style={{ color: "var(--dim)", margin: 0 }}>Product strategy, interface design, systems thinking, UX writing, art direction, and the details between.</p></div>
        </section>
      </div>
      <nav className="portfolio-polished__mobile-nav" aria-label="Portfolio sections">
        <div className="portfolio-polished__tabs">
          {(["info", "work", "cv"] as Tab[]).map((tab) => <button key={tab} className="portfolio-polished__tab" aria-current={activeTab === tab ? "page" : undefined} onClick={() => setActiveTab(tab)}>{tab.toUpperCase()}</button>)}
        </div>
        <a className="portfolio-polished__mobile-contact" href="mailto:hello@roquemontez.com">CONTACT ↗</a>
      </nav>
    </main>
  );
}

export default PortfolioPolished;