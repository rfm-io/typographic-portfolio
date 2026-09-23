import { useState } from "react";

type Tab = "work" | "profile" | "cv";

const projects = [
  {
    index: "01",
    title: "Sony Ci Workflow",
    kind: "Product design · 2024",
    blurb: "A calmer, faster way for VFX teams to move a shot from review to delivery.",
    tone: "linear-gradient(135deg, #c7d0ca 0%, #89958d 48%, #2b3938 100%)",
    mark: "CI / 04",
  },
  {
    index: "02",
    title: "Aster House",
    kind: "Identity system · 2023",
    blurb: "A quiet visual language for a place built around long tables and good questions.",
    tone: "linear-gradient(135deg, #dfd2bb 0%, #b28d62 52%, #6a4635 100%)",
    mark: "ASTER",
  },
];

export default function RefinedPortfolio() {
  const [activeTab, setActiveTab] = useState<Tab>("work");
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="rp-shell">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Mono:wght@400;500&family=Instrument+Serif:ital@0;1&display=swap');
        .rp-shell { --ink:#252522; --paper:#edece7; --line:rgba(37,37,34,.18); --soft:#66655f; min-height:100vh; background:var(--paper); color:var(--ink); font-family:'DM Mono',monospace; font-size:12px; letter-spacing:-.02em; }
        .rp-shell * { box-sizing:border-box; }
        .rp-top { display:flex; justify-content:space-between; align-items:center; padding:22px 24px; border-bottom:1px solid var(--line); }
        .rp-logo { font-size:11px; letter-spacing:.08em; text-transform:uppercase; font-weight:500; }
        .rp-status { display:flex; align-items:center; gap:8px; color:var(--soft); font-size:10px; text-transform:uppercase; letter-spacing:.08em; }
        .rp-dot { width:6px; height:6px; border-radius:50%; background:#798c72; box-shadow:0 0 0 3px rgba(121,140,114,.14); }
        .rp-layout { display:grid; grid-template-columns: minmax(220px, 26%) 1fr minmax(245px, 25%); min-height:calc(100vh - 62px); }
        .rp-aside, .rp-cv { padding:26px 24px; }
        .rp-aside { border-right:1px solid var(--line); display:flex; flex-direction:column; justify-content:space-between; }
        .rp-kicker { color:var(--soft); font-size:10px; text-transform:uppercase; letter-spacing:.1em; margin-bottom:30px; }
        .rp-name { font-family:'Instrument Serif',serif; font-size:clamp(44px,5vw,70px); line-height:.88; letter-spacing:-.05em; max-width:250px; }
        .rp-intro { color:var(--soft); line-height:1.7; max-width:215px; margin-top:24px; }
        .rp-aside-foot { color:var(--soft); line-height:1.7; }
        .rp-aside-foot strong { color:var(--ink); font-weight:400; }
        .rp-work { padding:0 30px 80px; }
        .rp-section-head { height:76px; display:flex; justify-content:space-between; align-items:center; border-bottom:1px solid var(--line); }
        .rp-label { text-transform:uppercase; letter-spacing:.12em; font-size:10px; }
        .rp-count { color:var(--soft); font-size:10px; }
        .rp-project { padding:24px 0 34px; border-bottom:1px solid var(--line); }
        .rp-art { display:block; position:relative; overflow:hidden; aspect-ratio:1.55; margin-bottom:18px; text-decoration:none; }
        .rp-art:after { content:''; position:absolute; inset:0; background:linear-gradient(120deg,rgba(255,255,255,.14),transparent 45%); pointer-events:none; }
        .rp-art-inner { position:absolute; inset:9%; border:1px solid rgba(255,255,255,.45); display:flex; align-items:flex-end; justify-content:space-between; padding:14px; color:rgba(255,255,255,.82); font-size:10px; letter-spacing:.08em; }
        .rp-art-number { font-family:'Instrument Serif',serif; font-size:68px; line-height:.7; letter-spacing:-.08em; color:rgba(255,255,255,.76); }
        .rp-meta { display:grid; grid-template-columns:1fr 1.3fr; gap:22px; }
        .rp-title { font-size:12px; text-transform:uppercase; line-height:1.45; }
        .rp-kind { color:var(--soft); font-size:10px; margin-bottom:11px; }
        .rp-blurb { color:var(--soft); line-height:1.65; max-width:275px; }
        .rp-cv { border-left:1px solid var(--line); }
        .rp-cv h2 { font-family:'Instrument Serif',serif; font-size:31px; font-weight:400; margin:25px 0 36px; letter-spacing:-.04em; }
        .rp-cv-row { display:grid; grid-template-columns:78px 1fr; padding:0 0 25px; margin-bottom:25px; border-bottom:1px solid var(--line); }
        .rp-cv-row dt { color:var(--soft); font-size:10px; text-transform:uppercase; }
        .rp-cv-row dd { margin:0; line-height:1.7; }
        .rp-nav { display:none; }
        .rp-mobile-view { display:none; }
        @media (max-width: 760px) {
          .rp-shell { font-size:11px; padding-bottom:74px; }
          .rp-top { padding:18px 18px; }
          .rp-status { font-size:9px; }
          .rp-layout { display:block; min-height:auto; }
          .rp-aside, .rp-cv { display:none; }
          .rp-work { padding:0 18px 28px; }
          .rp-section-head { height:65px; }
          .rp-project { padding:19px 0 27px; }
          .rp-meta { grid-template-columns:1fr; gap:9px; }
          .rp-blurb { max-width:100%; }
          .rp-art { aspect-ratio:1.2; }
          .rp-art-inner { inset:7%; padding:11px; }
          .rp-art-number { font-size:55px; }
          .rp-nav { position:fixed; z-index:10; display:flex; bottom:0; left:0; right:0; height:67px; align-items:center; justify-content:space-around; background:rgba(237,236,231,.96); border-top:1px solid var(--line); }
          .rp-nav button { background:none; border:0; color:var(--soft); font:10px 'DM Mono',monospace; letter-spacing:.1em; padding:15px 9px; }
          .rp-nav button[aria-current="page"] { color:var(--ink); text-decoration:underline; text-underline-offset:5px; }
          .rp-mobile-view { display:block; padding:24px 18px; }
          .rp-mobile-view h1 { font:400 52px/.88 'Instrument Serif',serif; letter-spacing:-.06em; margin:18px 0 28px; }
          .rp-mobile-view p { color:var(--soft); line-height:1.7; max-width:310px; }
          .rp-mobile-view .rp-cv-row { margin-top:30px; }
          .rp-menu { background:none; border:0; font:10px 'DM Mono',monospace; color:var(--soft); }
          .rp-menu-line { display:block; width:22px; height:1px; background:var(--ink); margin:4px 0; }
        }
      `}</style>
      <header className="rp-top">
        <div className="rp-logo">Roque Montez / Portfolio</div>
        <div className="rp-status"><span className="rp-dot" /> Available for select work</div>
        <button className="rp-menu" aria-label="Open menu" onClick={() => setMenuOpen(!menuOpen)}><span className="rp-menu-line" /><span className="rp-menu-line" /></button>
      </header>
      <div className="rp-layout">
        <aside className="rp-aside">
          <div><div className="rp-kicker">Independent designer<br />New York / Remote</div><div className="rp-name">Roque<br />Montez.</div><p className="rp-intro">I make digital products and identities that give complicated things a clear, human shape.</p></div>
          <div className="rp-aside-foot">Currently at <strong>Monument</strong><br />Previously — Collins, Sony<br /><br /><span>© 2024 — Selected work</span></div>
        </aside>
        {activeTab === "work" && <section className="rp-work" aria-labelledby="work-heading"><div className="rp-section-head"><span id="work-heading" className="rp-label">Selected work</span><span className="rp-count">02 / 04</span></div>{projects.map((project) => <article className="rp-project" key={project.index}><a className="rp-art" href={project.index === "01" ? "#case-study" : "#aster"} style={{ background:project.tone }} aria-label={`View ${project.title} case study`}><div className="rp-art-inner"><span>{project.mark}</span><span className="rp-art-number">{project.index}</span></div></a><div className="rp-meta"><div><div className="rp-title">{project.index}. {project.title}</div><div className="rp-kind">{project.kind}</div></div><p className="rp-blurb">{project.blurb}</p></div></article>)}</section>}
        {activeTab === "profile" && <section className="rp-mobile-view"><div className="rp-kicker">Independent designer</div><h1>Useful things,<br /><i>beautifully clear.</i></h1><p>I work across product, identity, and the space between them. My practice is small by design, close to the problem, and always looking for the honest idea.</p><div className="rp-cv-row"><dt>Based</dt><dd>New York / Remote<br />Available for select work</dd></div></section>}
        {activeTab === "cv" && <section className="rp-mobile-view"><div className="rp-kicker">Curriculum vitae</div><h1>Experience<br /><i>in practice.</i></h1><div className="rp-cv-row"><dt>Now</dt><dd>Design Director<br />Monument — 2021–now</dd></div><div className="rp-cv-row"><dt>Before</dt><dd>Senior Designer<br />Collins — 2018–21</dd></div></section>}
        <aside className="rp-cv"><div className="rp-kicker">A short record</div><h2>Experience<br /><i>in practice.</i></h2><dl><div className="rp-cv-row"><dt>Now</dt><dd>Design Director<br />Monument — 2021–now</dd></div><div className="rp-cv-row"><dt>Before</dt><dd>Senior Designer<br />Collins — 2018–21</dd></div><div className="rp-cv-row"><dt>Clients</dt><dd>Sony Pictures<br />A24 · Google<br />The New York Times</dd></div></dl></aside>
      </div>
      <nav className="rp-nav" aria-label="Portfolio sections">{(["profile", "work", "cv"] as Tab[]).map((tab) => <button key={tab} aria-current={activeTab === tab ? "page" : undefined} onClick={() => setActiveTab(tab)}>{tab.toUpperCase()}</button>)}</nav>
      {menuOpen && <button onClick={() => setMenuOpen(false)} aria-label="Close menu" style={{position:"fixed",inset:0,zIndex:9,background:"transparent",border:0}} />}
    </main>
  );
}