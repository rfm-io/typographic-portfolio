import { useLayoutEffect, useRef } from "react";
import { Link } from "wouter";
import portrait from "@/assets/images/portrait.png";
import PortfolioFooter from "@/components/PortfolioFooter";
import PortfolioImage from "@/components/PortfolioImage";
import { CONTACT_HREF } from "@/components/ProfileSidebar";
import { usePortfolioIntro } from "@/hooks/use-portfolio-intro";
import { restorePagePosition } from "@/hooks/use-portfolio-route";
import { usePortfolioReveals } from "@/hooks/use-portfolio-reveals";

const skills = ["Product design", "UX / UI", "UX writing", "Email design"];

export default function About() {
  const rootRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    restorePagePosition("/about");
  }, []);
  usePortfolioIntro(rootRef, "about");
  usePortfolioReveals(rootRef, "about");

  return (
    <div
      ref={rootRef}
      id="about-top"
      tabIndex={-1}
      className="min-h-[100dvh] flex flex-col md:flex-row text-[11px] md:text-[12px] leading-[1.6]"
    >
      <header className="md:hidden h-[60px] shrink-0 border-b border-border p-4 flex items-center uppercase tracking-wide">
        <Link href="/" className="hover:opacity-50">Portfolio</Link>
        <span className="text-muted">{" / ABOUT"}</span>
      </header>

      <nav
        aria-label="Portfolio and contact"
        className="fixed bottom-0 left-0 right-0 z-50 flex md:hidden justify-between border-t border-border bg-background px-4 pt-4 text-[11px] pb-[calc(1rem+env(safe-area-inset-bottom))]"
      >
        <Link href="/" className="hover:opacity-50">← PORTFOLIO</Link>
        <a href={CONTACT_HREF} aria-label="Contact Roque Montez by email" className="hover:opacity-50">
          CONTACT
        </a>
      </nav>

      <aside data-about-scroll className="order-1 w-full md:order-none md:w-1/4 md:shrink-0 md:sticky md:top-0 md:h-[100dvh] md:overflow-y-auto md:border-r border-border bg-background">
        <div className="hidden md:flex h-[88px] shrink-0 items-center p-4 inset-divider uppercase tracking-wide">
          <Link href="/" className="hover:opacity-50">Roque Montez</Link>
        </div>

        <div className="p-4">
          <figure>
            <div className="relative aspect-[4/5] w-full bg-media">
              <PortfolioImage
                src={portrait}
                alt="Temporary portrait image; this image has not been verified as Roque Montez."
                className="h-full w-full object-cover grayscale"
                priority
              />
            </div>
            <figcaption className="mt-2 text-[10px] uppercase tracking-wide text-muted">
              Temporary portrait
            </figcaption>
          </figure>

          <div className="hidden md:block mt-8 border-t border-border pt-4">
            <div data-scroll-text>
              <h2 className="mb-4 uppercase tracking-wide">Profile</h2>
              <dl>
                <div className="grid grid-cols-[68px_minmax(0,1fr)] gap-3 border-b border-border py-3 first:pt-0">
                  <dt className="text-muted">Name</dt>
                  <dd className="min-w-0">Roque Montez</dd>
                </div>
                <div className="grid grid-cols-[68px_minmax(0,1fr)] gap-3 border-b border-border py-3">
                  <dt className="text-muted">Focus</dt>
                  <dd className="min-w-0">Product design</dd>
                </div>
                <div className="grid grid-cols-[68px_minmax(0,1fr)] gap-3 border-b border-border py-3">
                  <dt className="text-muted">Engagement</dt>
                  <dd className="min-w-0">Sony Ci Media Cloud</dd>
                </div>
              </dl>
              <SkillsList />
            </div>
            <a href={CONTACT_HREF} className="mt-8 inline-block uppercase tracking-wide hover:opacity-50">
              Contact Roque <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </aside>

      <main className="order-2 flex min-h-[calc(100dvh-60px)] min-w-0 w-full flex-col md:order-none md:w-3/4">
        <div className="hidden md:flex h-[88px] shrink-0 items-center p-4 inset-divider sticky top-0 z-10 bg-background uppercase tracking-wide">
          <span><Link href="/" className="hover:opacity-50">Portfolio</Link>{" / ABOUT"}</span>
        </div>

        <div className="flex flex-1 flex-col gap-12 p-4 pb-8 md:gap-16 md:pb-12">
          <section aria-labelledby="about-heading" className="max-w-2xl">
            <p data-intro-step="0" className="mb-4 uppercase tracking-wide text-muted">About</p>
            <h1 id="about-heading" data-intro-step="1" className="max-w-xl text-xl md:text-2xl leading-snug tracking-tight">
              I design useful, considered digital products.
            </h1>
            <div data-scroll-text className="mt-8 max-w-xl space-y-5 text-muted">
              <p>
                I’m Roque Montez, a product designer working across UX, UI, and UX writing. I’m interested in making complex tools feel clear without losing the detail that makes them useful.
              </p>
              <p>
                My work on Sony Ci Media Cloud brought me into intricate visual-effects production workflows. As a design consultant, I worked across the experience, interface, product language, and email design for Ci Workflow.
              </p>
            </div>
          </section>

          <section className="md:hidden border-t border-border pt-4" aria-labelledby="profile-heading">
            <div data-scroll-text>
              <h2 id="profile-heading" className="mb-4 uppercase tracking-wide">Profile</h2>
              <dl>
                <div className="grid grid-cols-[72px_minmax(0,1fr)] gap-4 border-b border-border py-3 first:pt-0">
                  <dt className="text-muted">Name</dt>
                  <dd className="min-w-0">Roque Montez</dd>
                </div>
                <div className="grid grid-cols-[72px_minmax(0,1fr)] gap-4 border-b border-border py-3">
                  <dt className="text-muted">Focus</dt>
                  <dd className="min-w-0">Product design</dd>
                </div>
                <div className="grid grid-cols-[72px_minmax(0,1fr)] gap-4 border-b border-border py-3">
                  <dt className="text-muted">Engagement</dt>
                  <dd className="min-w-0">Sony Ci Media Cloud</dd>
                </div>
              </dl>
              <SkillsList />
            </div>
          </section>

          <section aria-labelledby="experience-heading" className="border-t border-border pt-4">
            <div data-scroll-text>
              <p className="mb-4 uppercase tracking-wide text-muted">Selected experience</p>
              <h2 id="experience-heading" className="mb-8 text-base uppercase tracking-wide">Designing Ci Workflow</h2>
              <div className="grid gap-3 border-t border-border py-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
                <p className="uppercase tracking-wide">Sony Ci Media Cloud</p>
                <p className="text-muted">Product Designer (Consultant) · UX / UI, UX writing, email design</p>
              </div>
              <p className="max-w-2xl text-muted">
                I helped shape a complex VFX workflow into a product experience for coordinating media pulls and deliveries. Ci Workflow shipped as a commercially available feature, announced at NAB 2022.
              </p>
            </div>
          </section>
        </div>

        <PortfolioFooter topId="about-top" />
      </main>
    </div>
  );
}

function SkillsList() {
  return (
    <div className="mt-8 border-t border-border pt-4">
      <h3 className="mb-4 uppercase tracking-wide">Areas of practice</h3>
      <ul className="flex flex-wrap gap-x-4 gap-y-2 text-muted">
        {skills.map((skill) => <li key={skill}>{skill}</li>)}
      </ul>
    </div>
  );
}
