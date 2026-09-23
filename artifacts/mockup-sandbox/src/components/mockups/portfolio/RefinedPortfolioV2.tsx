import { useState } from "react";

type Tab = "work" | "profile" | "cv";

const work = [
  {
    number: "01",
    title: "Sony Ci Workflow",
    type: "Product design · 2024",
    description: "A calmer, faster way for VFX teams to move a shot from review to delivery.",
    gradient: "linear-gradient(135deg, #d3d9d2 0%, #87958b 46%, #344442 100%)",
    label: "CI / 04",
  },
  {
    number: "02",
    title: "Aster House",
    type: "Identity system · 2023",
    description: "A quiet visual language for a place built around long tables and good questions.",
    gradient: "linear-gradient(135deg, #e7decb 0%, #b99b72 52%, #704a39 100%)",
    label: "ASTER",
  },
];

const navItems: { id: Tab; label: string }[] = [
  { id: "profile", label: "Profile" },
  { id: "work", label: "Work" },
  { id: "cv", label: "CV" },
];

export default function RefinedPortfolioV2() {
  const [active, setActive] = useState<Tab>("work");
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="pv2-shell">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Instrument+Serif:ital@0;1&display=swap');
        .pv2-shell { --ink:#292925; --paper:#eeeDE8; --muted:#6c6b63; --rule:rgba(41,41,37,.17); --sage:#738775; min-height:100vh; background:var(--paper); color:var(--ink); font:12px/1.45 'DM Mono',monospace; letter-spacing:-.025em; }
        .pv2-shell *, .pv2-shell *:before, .pv2-shell *:after { box-sizing:border-box; }
        .pv2-header { height:65px; padding:0 25px; display:flex; align-items:center; justify-content:space-between; border-bottom:1px solid var(--rule); }
        .pv2-brand { color:var(--ink); text-decoration:none; font-size:11px; font-weight:500; letter-spacing:.09em; text-transform:uppercase; }
        .pv2-availability { display:flex; align-items:center; gap:9px; color:var(--muted); font-size:10px; letter-spacing:.08em; text-transform:uppercase; }
        .pv2-pulse { width:7px; height:7px; border-radius:50%; background:var(--sage); box-shadow:0 0 0 4px rgba(115,135,117,.13); }
        .pv2-menu { display:none; border:0; background:transparent; padding:8px 0 8px 8px; color:var(--ink); }
        .pv2-menu span { display:block; width:24px; height:1px; margin:5px 0; background:currentColor; }
        .pv2-grid { display:grid; grid-template-columns:minmax(215px,25%) minmax(360px,1fr) minmax(225px,25%); min-height:calc(100vh - 65px); }
        .pv2-sidebar { padding:28px 25px 24px; border-right:1px solid var(--rule); display:flex; flex-direction:column; justify-content:space-between; }
        .pv2-kicker { color:var(--muted); font-size:10px; letter-spacing:.1em; line-height:1.7; text-transform:uppercase; }
        .pv2-name { margin:29px 0 0; font:400 clamp(48px,5vw,70px)/.84 'Instrument Serif',serif; letter-spacing:-.06em; }
        .pv2-intro { max-width:220px; margin:26px 0 0; color:var(--muted); line-height:1.75; }
        .pv2-sidebar-foot { color:var(--muted); line-height:1.7; }
        .pv2-sidebar-foot strong { color:var(--ink); font-weight:400; }
        .pv2-main { padding:0 31px 70px; }
        .pv2-main-heading { height:77px; display:flex; align-items:center; justify-content:space-between; border-bottom:1px solid var(--rule); }
        .pv2-eyebrow { font-size:10px; letter-spacing:.13em; text-transform:uppercase; }
        .pv2-count { color:var(--muted); font-size:10px; }
        .pv2-project { padding:25px 0 35px; border-bottom:1px solid var(--rule); }
        .pv2-art { display:block; position:relative; aspect-ratio:1.55; overflow:hidden; color:rgba(255,255,255,.82); text-decoration:none; transition:transform .35s ease; }
        .pv2-art:hover { transform:translateY(-3px); }
        .pv2-art:before { content:""; position:absolute; inset:0; background:linear-gradient(118deg,rgba(255,255,255,.2),transparent 44%); }
        .pv2-art-inner { position:absolute; inset:9%; display:flex; align-items:flex-end; justify-content:space-between; padding:14px; border:1px solid rgba(255,255,255,.46); }
        .pv2-art-number { font:400 70px/.7 'Instrument Serif',serif; letter-spacing:-.08em; color:rgba(255,255,255,.74); }
        .pv2-meta { display:grid; grid-template-columns:1fr 1.4fr; gap:22px; padding-top:17px; }
        .pv2-title { font-size:12px; line-height:1.45; text-transform:uppercase; }
        .pv2-type { margin-top:5px; color:var(--muted); font-size:10px; }
        .pv2-description { max-width:280px; margin:0; color:var(--muted); line-height:1.7; }
        .pv2-record { padding:28px 25px; border-left:1px solid var(--rule); }
        .pv2-record-title { margin:27px 0 37px; font:400 32px/.95 'Instrument Serif',serif; letter-spacing:-.05em; }
        .pv2-record dl { margin:0; }
        .pv2-record-row { display:grid; grid-template-columns:76px 1fr; gap:7px; padding:0 0 24px; margin:0 0 24px; border-bottom:1px solid var(--rule); }
        .pv2-record-row dt { color:var(--muted); font-size:10px; text-transform:uppercase; }
        .pv2-record-row dd { margin:0; line-height:1.7; }
        .pv2-mobile-content { display:none; }
        .pv2-tabs { display:none; }
        @media (max-width:760px) {
          .pv2-shell { padding-bottom:76px; font-size:11px; }
          .pv2-header { height:61px; padding:0 18px; }
          .pv2-brand { font-size:10px; }
          .pv2-availability { display:none; }
          .pv2-menu { display:block; }
          .pv2-grid { display:block; min-height:0; }
          .pv2-sidebar, .pv2-record { display:none; }
          .pv2-main { padding:0 18px 28px; }
          .pv2-main-heading { height:66px; }
          .pv2-project { padding:20px 0 29px; }
          .pv2-art { aspect-ratio:1.18; }
          .pv2-art-inner { inset:7%; padding:11px; }
          .pv2-art-number { font-size:58px; }
          .pv2-meta { display:block; padding-top:16px; }
          .pv2-description { max-width:none; margin-top:10px; }
          .pv2-mobile-content { display:block; padding:27px 18px 20px; }
          .pv2-mobile-content h1 { margin:17px 0 28px; font:400 53px/.86 'Instrument Serif',serif; letter-spacing:-.065em; }
          .pv2-mobile-content p { max-width:320px; margin:0; color:var(--muted); line-height:1.75; }
          .pv2-mobile-content .pv2-record-row { margin-top:31px; }
          .pv2-tabs { position:fixed; z-index:5; right:0; bottom:0; left:0; display:flex; height:76px; align-items:stretch; justify-content:space-around; background:rgba(238,237,232,.97); border-top:1px solid var(--rule); }
          .pv2-tab { position:relative; flex:1; border:0; background:transparent; color:var(--muted); font:10px 'DM Mono',monospace; letter-spacing:.12em; text-transform:uppercase; }
          .pv2-tab:after { content:""; position:absolute; right:24%; bottom:17px; left:24%; height:1px; background:transparent; transform:scaleX(0); transition:transform .2s ease; }
          .pv2-tab[aria-current="page"] { color:var(--ink); }
          .pv2-tab[aria-current="page"]:after { background:var(--ink); transform:scaleX(1); }
          .pv2-tab:focus-visible { outline:2px solid var(--sage); outline-offset:-5px; }
        }
      `}</style>
      <header className="pv2-header">
        <a className="pv2-brand" href="#top">Roque Montez / Portfolio</a>
        <div className="pv2-availability"><span className="pv2-pulse" aria-hidden="true" /> Available for select work</div>
        <button className="pv2-menu" aria-label={menuOpen ? "Close menu" : "Open menu"} aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          <span /><span />
        </button>
      </header>
      <div className="pv2-grid">
        <aside className="pv2-sidebar">
          <div>
            <div className="pv2-kicker">Independent designer<br />New York / Remote</div>
            <div className="pv2-name">Roque<br />Montez.</div>
            <p className="pv2-intro">I make digital products and identities that give complicated things a clear, human shape.</p>
          </div>
          <div className="pv2-sidebar-foot">Currently at <strong>Monument</strong><br />Previously — Collins, Sony<br /><br />© 2024 — Selected work</div>
        </aside>
        {active === "work" && (
          <section className="pv2-main" aria-labelledby="pv2-work-heading">
            <div className="pv2-main-heading"><span className="pv2-eyebrow" id="pv2-work-heading">Selected work</span><span className="pv2-count">02 / 04</span></div>
            {work.map((project) => (
              <article className="pv2-project" key={project.number}>
                <a className="pv2-art" href={project.number === "01" ? "#case-study" : "#aster"} style={{ background: project.gradient }} aria-label={`View ${project.title} case study`}>
                  <div className="pv2-art-inner"><span>{project.label}</span><span className="pv2-art-number">{project.number}</span></div>
                </a>
                <div className="pv2-meta"><div><div className="pv2-title">{project.number}. {project.title}</div><div className="pv2-type">{project.type}</div></div><p className="pv2-description">{project.description}</p></div>
              </article>
            ))}
          </section>
        )}
        {active === "profile" && <section className="pv2-mobile-content" aria-labelledby="pv2-profile-heading"><div className="pv2-kicker">Independent designer</div><h1 id="pv2-profile-heading">Useful things,<br /><i>beautifully clear.</i></h1><p>I work across product, identity, and the space between them. My practice is small by design, close to the problem, and always looking for the honest idea.</p><dl className="pv2-record-row"><dt>Based</dt><dd>New York / Remote<br />Available for select work</dd></dl></section>}
        {active === "cv" && <section className="pv2-mobile-content" aria-labelledby="pv2-cv-heading"><div className="pv2-kicker">Curriculum vitae</div><h1 id="pv2-cv-heading">Experience<br /><i>in practice.</i></h1><dl className="pv2-record-row"><dt>Now</dt><dd>Design Director<br />Monument — 2021–now</dd></dl><dl className="pv2-record-row"><dt>Before</dt><dd>Senior Designer<br />Collins — 2018–21</dd></dl></section>}
        <aside className="pv2-record"><div className="pv2-kicker">A short record</div><h2 className="pv2-record-title">Experience<br /><i>in practice.</i></h2><dl><div className="pv2-record-row"><dt>Now</dt><dd>Design Director<br />Monument — 2021–now</dd></div><div className="pv2-record-row"><dt>Before</dt><dd>Senior Designer<br />Collins — 2018–21</dd></div><div className="pv2-record-row"><dt>Clients</dt><dd>Sony Pictures<br />A24 · Google<br />The New York Times</dd></div></dl></aside>
      </div>
      <nav className="pv2-tabs" aria-label="Portfolio sections">
        {navItems.map((item) => <button className="pv2-tab" key={item.id} aria-current={active === item.id ? "page" : undefined} aria-label={`Show ${item.label} section${active === item.id ? ", current section" : ""}`} onClick={() => setActive(item.id)}>{item.label}</button>)}
      </nav>
    </main>
  );
}