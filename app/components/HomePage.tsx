"use client";

import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowDownRight, ArrowRight, BarChart3, Building2, Check, ChevronRight,
  ClipboardCheck, Crosshair, Database, Factory, Globe2, Layers3, Leaf,
  Map, MapPin, Menu, Radar, ScanLine, Sparkles, Trees,
  Users, Waves, X, Zap,
} from "lucide-react";
import { useEffect, useState } from "react";
import { OdishaMap } from "./OdishaMap";

const services = [
  { number: "01", title: "Survey & Field Research", copy: "Large-scale household, baseline and impact studies built on rigorous field protocols.", icon: ClipboardCheck, tags: ["500K+ households", "CAPI-first"] },
  { number: "02", title: "GIS & Spatial Intelligence", copy: "Turn geography, assets and environments into an operational view of development.", icon: Layers3, tags: ["Geo-tagging", "Drone mapping"] },
  { number: "03", title: "Analytics & Decision Systems", copy: "Dashboards and evidence models that make complex programmes easier to steer.", icon: BarChart3, tags: ["Live KPIs", "Decision support"] },
  { number: "04", title: "Development Advisory", copy: "From village plans to district strategy, we connect evidence to implementable action.", icon: Building2, tags: ["Policy research", "M&E"] },
];

const workflow = [
  ["01", "Frame", "Programme goals become measurable research questions."],
  ["02", "Collect", "Digital surveys capture people, place and context."],
  ["03", "Validate", "GPS, logic and human QA protect data integrity."],
  ["04", "Integrate", "Field evidence joins spatial and administrative layers."],
  ["05", "Decide", "Insights become plans, dashboards and recommendations."],
];

const stats = [
  ["100+", "Assignments delivered"], ["12+", "Districts reached"],
  ["2,500+", "Villages mapped"], ["500K+", "Households surveyed"],
];

const sectors = [
  [Factory, "Mining & Industry"], [Building2, "Government"], [Users, "CSR & Foundations"],
  [Trees, "Rural & Tribal"], [Waves, "Water & Climate"], [Leaf, "Agriculture & Livelihoods"],
];

const signals = [
  { id: "water", label: "Water security", score: 82, change: "+12", insight: "Prioritise repair and source sustainability in high-gap village clusters.", actions: ["Map seasonal sources", "Verify critical assets", "Model access gaps"] },
  { id: "livelihood", label: "Livelihood resilience", score: 74, change: "+09", insight: "Combine market access and household vulnerability to target livelihood support.", actions: ["Profile income mix", "Locate producer clusters", "Track outcome signals"] },
  { id: "services", label: "Essential services", score: 89, change: "+16", insight: "Connect settlement demand with travel time to identify underserved catchments.", actions: ["Measure proximity", "Rank service gaps", "Sequence investments"] },
];

function DecisionSignal() {
  const [active, setActive] = useState(signals[0]);
  return <section className="signal-section section-dark" aria-labelledby="signal-title">
    <Reveal className="signal-heading"><div><div className="eyebrow light">Decision signal · Interactive</div><h2 id="signal-title">See the next<br/>priority sooner.</h2></div><p>A focused simulation of how X-Social Force combines field, spatial and programme evidence to surface an actionable signal.</p></Reveal>
    <div className="signal-shell">
      <div className="signal-choices" role="tablist" aria-label="Development priority">
        {signals.map(signal => <button key={signal.id} role="tab" aria-selected={active.id === signal.id} className={active.id === signal.id ? "active" : ""} onClick={() => setActive(signal)}><span/><strong>{signal.label}</strong><small>Run signal →</small></button>)}
      </div>
      <div className="signal-visual">
        <div className="signal-grid"/><div className="signal-orbit orbit-s1"/><div className="signal-orbit orbit-s2"/><div className="signal-orbit orbit-s3"/>
        <div className="signal-score"><small>DECISION READINESS</small><strong key={active.id}>{active.score}</strong><span>/ 100</span><em>{active.change}% with integrated evidence</em></div>
        <span className="signal-node n1"/><span className="signal-node n2"/><span className="signal-node n3"/>
      </div>
      <div className="signal-result"><div className="signal-status"><i/> Signal resolved</div><h3>{active.insight}</h3><div>{active.actions.map((action, i) => <span key={action}><small>0{i+1}</small>{action}</span>)}</div><a href="/services">Explore the method <ArrowRight/></a></div>
    </div>
  </section>;
}

function Brand({ light = false }: { light?: boolean }) {
  return (
    <a className={`brand ${light ? "brand-light" : ""}`} href="/" aria-label="X-Social Force home">
      <span className="brand-mark"><span />X</span>
      <span className="brand-name"><strong>X-Social Force</strong><small>Consulting & Analytics</small></span>
    </a>
  );
}

function Reveal({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 32 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: .75, delay, ease: [0.2, .7, .2, 1] }}>
      {children}
    </motion.div>
  );
}

function MapStage() {
  return (
    <div className="map-stage" aria-label="Animated spatial intelligence map of Odisha">
      <OdishaMap mode="hero" compact />
    </div>
  );
}

export function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const close = () => setMenuOpen(false);
    const onScroll = () => setScrolled(window.scrollY > 28);
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setMenuOpen(false); };
    onScroll();
    window.addEventListener("resize", close);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => { window.removeEventListener("resize", close); window.removeEventListener("scroll", onScroll); window.removeEventListener("keydown", onKey); };
  }, []);
  useEffect(() => { document.body.style.overflow = menuOpen ? "hidden" : ""; return () => { document.body.style.overflow = ""; }; }, [menuOpen]);

  return (
    <main id="main-content">
      <header className={`site-header ${scrolled ? "is-scrolled" : ""}`}>
        <Brand light />
        <nav className={menuOpen ? "nav-open" : ""} aria-label="Primary navigation">
          {[["About", "/about"], ["Services", "/services"], ["Expertise", "/expertise"], ["GIS Solutions", "/gis-solutions"], ["Projects", "/projects"], ["Insights", "/insights"]].map(([label, href]) => <a href={href} key={label}>{label}</a>)}
          <a className="nav-cta" href="/contact">Talk to experts <ArrowUpRight /></a>
        </nav>
        <button className="menu-button" aria-label="Toggle menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(v => !v)}>{menuOpen ? <X /> : <Menu />}</button>
      </header>

      <section className="hero section-dark">
        <div className="hero-aura" />
        <div className="hero-copy">
          <motion.div className="eyebrow light" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .8 }}>Evidence for better decisions</motion.div>
          <motion.h1 initial={{ opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .85, delay: .1 }}>
            See the full picture.<br/><em>Act where it matters.</em>
          </motion.h1>
          <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, delay: .25 }}>
            We connect field research, spatial intelligence and programme data to reveal where action can create the greatest impact.
          </motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .7, delay: .4 }}>
            <a className="button button-primary" href="/contact">Talk to experts <ArrowUpRight /></a>
            <a className="button button-ghost" href="/services">Explore services <ArrowDownRight /></a>
          </motion.div>
          <div className="hero-proof" aria-label="Experience at a glance">
            <span><strong>500K+</strong><small>households surveyed</small></span>
            <span><strong>2,500+</strong><small>villages mapped</small></span>
          </div>
        </div>
        <motion.div className="hero-visual" initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.2, delay: .2 }}>
          <div className="hero-visual-label"><span><i/><Radar /> Spatial evidence layer</span><small>Odisha · 30 districts</small></div>
          <MapStage />
          <aside className="hero-decision-card" aria-label="Example decision insight">
            <span>Decision brief · 01</span>
            <strong>Where should action start?</strong>
            <p>Combine settlement demand with service access to surface priority clusters sooner.</p>
            <a href="/gis-solutions">Explore spatial intelligence <ArrowRight /></a>
          </aside>
        </motion.div>
        <div className="hero-index"><span>BHUBANESWAR / INDIA</span><span>20.2961° N · 85.8245° E</span></div>
      </section>

      <section className="trust-strip" aria-label="Capabilities">
        <span>Trusted intelligence for</span>
        <b>Government</b><b>Mining</b><b>CSR</b><b>Development agencies</b><b>Foundations</b>
      </section>

      <section className="about-section" id="about">
        <Reveal className="about-heading">
          <div className="eyebrow">Our point of view</div>
          <h2>Development decisions are only as strong as the evidence behind them.</h2>
        </Reveal>
        <Reveal className="about-statement" delay={.1}>
          <p>We transform field data into <em>policy intelligence</em>—connecting lived realities, location and programme performance in one dependable picture.</p>
          <a className="text-link" href="#method">How we work <ArrowRight /></a>
        </Reveal>
        <div className="stats-grid">
          {stats.map(([value, label], i) => <Reveal className="stat" delay={i * .07} key={label}><strong>{value}</strong><span>{label}</span></Reveal>)}
        </div>
      </section>

      <section className="services-section" id="services">
        <Reveal className="section-heading">
          <div><div className="eyebrow">What we do</div><h2>From field reality<br/>to strategic clarity.</h2></div>
          <p>Integrated capabilities for programmes where people, place and performance all matter.</p>
        </Reveal>
        <div className="services-grid">
          {services.map((service, i) => {
            const Icon = service.icon;
            return <Reveal className="service-card" delay={i * .08} key={service.title}>
              <div className="service-top"><span>{service.number}</span><Icon /></div>
              <h3>{service.title}</h3><p>{service.copy}</p>
              <div className="service-tags">{service.tags.map(t => <span key={t}>{t}</span>)}</div>
              <a href="/services" aria-label={`Explore ${service.title}`}>Explore capability <ArrowUpRight /></a>
            </Reveal>;
          })}
        </div>
      </section>

      <section className="engine-section section-dark" id="method">
        <Reveal className="engine-title">
          <div className="eyebrow light">Survey intelligence engine</div>
          <h2>Evidence, engineered<br/>end to end.</h2>
          <p>One connected system from a question in the boardroom to an answer that works on the ground.</p>
        </Reveal>
        <div className="workflow">
          {workflow.map(([n, title, copy], i) => <Reveal className="workflow-step" delay={i * .07} key={title}>
            <span>{n}</span><div className="workflow-icon">{i === 0 ? <Crosshair /> : i === 1 ? <ScanLine /> : i === 2 ? <Check /> : i === 3 ? <Database /> : <Sparkles />}</div><h3>{title}</h3><p>{copy}</p>
          </Reveal>)}
        </div>
      </section>

      <section className="gis-section" id="gis">
        <Reveal className="gis-copy">
          <div className="eyebrow">Spatial intelligence</div>
          <h2>Every place tells a story. We make it legible.</h2>
          <p>Layer surveys, assets, services and natural systems to reveal gaps, patterns and priorities invisible in spreadsheets.</p>
          <ul><li><Check /> Asset mapping & GPS verification</li><li><Check /> Village and district planning</li><li><Check /> Natural resource & mining analysis</li></ul>
          <a className="button button-ink" href="/gis-solutions">Explore GIS solutions <ArrowUpRight /></a>
        </Reveal>
        <Reveal className="gis-console-wrap" delay={.15}><OdishaMap mode="gis" /></Reveal>
      </section>

      <DecisionSignal />

      <section className="expertise-section" id="expertise">
        <Reveal className="section-heading compact"><div><div className="eyebrow">Where we work</div><h2>Context is a capability.</h2></div><p>Deep sector understanding shapes better questions, better analysis and more useful recommendations.</p></Reveal>
        <div className="sector-grid">{sectors.map(([Icon, label]) => { const SectorIcon = Icon as typeof Factory; return <Reveal className="sector" key={String(label)}><SectorIcon/><span>{String(label)}</span><ChevronRight/></Reveal>})}</div>
      </section>

      <section className="impact-section section-dark" id="impact">
        <div className="impact-visual"><div className="impact-grid"/><div className="impact-ring r1"/><div className="impact-ring r2"/><MapPin/><span className="impact-place">KENDUJHAR<br/><small>Odisha · 21.63°N</small></span></div>
        <Reveal className="impact-copy">
          <div className="eyebrow light">Impact in focus · District planning</div>
          <h2>One district.<br/>2.4 million realities.<br/><em>One actionable view.</em></h2>
          <p>A spatial baseline connected 200+ programme indicators across villages, enabling planners to target critical infrastructure gaps.</p>
          <div className="impact-numbers"><span><strong>680</strong><small>Villages profiled</small></span><span><strong>32%</strong><small>Faster planning</small></span><span><strong>18</strong><small>Priority clusters</small></span></div>
          <a className="button button-light" href="/projects">View impact stories <ArrowUpRight /></a>
        </Reveal>
      </section>

      <section className="insights-section" id="insights">
        <Reveal className="section-heading compact"><div><div className="eyebrow">Ideas & evidence</div><h2>Insights for better decisions.</h2></div><a className="text-link" href="/insights">View all insights <ArrowRight /></a></Reveal>
        <div className="insight-grid">
          <Reveal className="featured-insight"><div className="insight-art"><span>FIELD<br/>NOTE<br/>— 08</span><div className="signal-lines"/></div><div><span className="article-tag">Featured research · 8 min</span><h3>Beyond the baseline: designing surveys that leaders can actually use</h3><p>Five principles for turning large-scale field research into faster, more confident programme decisions.</p><a href="/insights/beyond-the-baseline">Read the perspective <ArrowUpRight /></a></div></Reveal>
          <Reveal className="mini-insights" delay={.1}>
            <article><a href="/insights/village-gis-infrastructure"><span className="article-tag">Spatial intelligence</span><h3>Why village-level GIS is becoming essential infrastructure</h3><small>10 min read · Read report →</small></a></article>
            <article><a href="/insights/impact-beyond-activities"><span className="article-tag">Monitoring & evaluation</span><h3>Measuring social impact beyond activity counts</h3><small>14 min read · Read report →</small></a></article>
          </Reveal>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-orbit"><Globe2/></div>
        <Reveal><div className="eyebrow light">Start a conversation</div><h2>Let’s build better<br/>decisions together.</h2><p>Bring us the question, the geography or the programme. We’ll help you find the evidence that moves it forward.</p><a className="button button-primary large" href="mailto:hello@xsocialforce.com">hello@xsocialforce.com <ArrowUpRight /></a></Reveal>
      </section>

      <footer>
        <div className="footer-main"><Brand/><p>Evidence-led consulting for a more informed, equitable and sustainable future.</p><div><h4>Explore</h4><a href="/services">Services</a><a href="/gis-solutions">GIS solutions</a><a href="/projects">Projects</a><a href="/insights">Insights</a></div><div><h4>Connect</h4><a href="/contact">Contact</a><a href="/careers">Careers</a><a href="mailto:hello@xsocialforce.com">Email us</a><span>Bhubaneswar, Odisha</span></div></div>
        <div className="footer-bottom"><span>© 2026 X-Social Force Consulting & Analytics</span><span>Privacy · Accessibility</span><a href="#main-content">Back to top ↑</a></div>
      </footer>
    </main>
  );
}

function ArrowUpRight({ size = 17 }: { size?: number }) { return <ArrowRight size={size} className="arrow-up" />; }
