"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import {
  ArrowLeft, ArrowRight, BookOpen, BriefcaseBusiness, Building2, Check,
  Compass, Crosshair, Mail, MapPin, Radio, ScanLine, ShieldCheck,
  Sparkles, Target, Users, Waypoints,
} from "lucide-react";
import type { ReactNode } from "react";
import { BrandLogo } from "./BrandLogo";
import { DetailDeepDive } from "./DetailDeepDive";
import { OdishaMap } from "./OdishaMap";

type PageContent = {
  eyebrow: string;
  title: string;
  intro: string;
  items: readonly string[];
  statement: string;
};

type ExtraContent = {
  section: string;
  lead: string;
  cards: readonly (readonly [string, string])[];
  mapTitle: string;
  mapCopy: string;
  process: string;
  steps: readonly (readonly [string, string])[];
  outcome: readonly [string, string, string];
};

type RouteProfile = { signal: string; code: string; coordinate: string; video: string; secondary: string; videoLabel: string; secondaryLabel: string };

const routeProfile: Record<string, RouteProfile> = {
  about: { signal: "Integrated practice", code: "ORG-01", coordinate: "20.2961° N · 85.8245° E", video: "/video/page-team.mp4", secondary: "/video/page-field.mp4", videoLabel: "Consultants collaborating around evidence", secondaryLabel: "A field conversation in a rural community" },
  services: { signal: "Capability network", code: "OPS-06", coordinate: "30 districts · Odisha", video: "/video/page-data.mp4", secondary: "/video/page-team.mp4", videoLabel: "Professionals analysing data and visual evidence", secondaryLabel: "A multidisciplinary team working together" },
  expertise: { signal: "Context intelligence", code: "CTX-06", coordinate: "People · Place · Systems", video: "/video/page-data.mp4", secondary: "/video/page-field.mp4", videoLabel: "Data analysis informing a complex decision", secondaryLabel: "A rural community interview providing local context" },
  surveys: { signal: "Field network", code: "FLD-24", coordinate: "GPS quality layer active", video: "/video/page-field.mp4", secondary: "/video/gis-river-aerial.mp4", videoLabel: "Field researchers speaking with a rural community", secondaryLabel: "Aerial landscape representing survey coverage" },
  projects: { signal: "Impact portfolio", code: "PRJ-100", coordinate: "Evidence in operation", video: "/video/page-field.mp4", secondary: "/video/gis-forest-river.mp4", videoLabel: "Community engagement during project delivery", secondaryLabel: "Aerial view of the natural and settlement context" },
  insights: { signal: "Knowledge stream", code: "RCH-18", coordinate: "Practice · Perspective", video: "/video/page-data.mp4", secondary: "/video/page-team.mp4", videoLabel: "Research and data being reviewed on screen", secondaryLabel: "Researchers discussing practical findings" },
  careers: { signal: "Talent network", code: "PPL-01", coordinate: "Bhubaneswar · Field-wide", video: "/video/page-team.mp4", secondary: "/video/page-field.mp4", videoLabel: "A collaborative professional team at work", secondaryLabel: "Field learning through community conversation" },
  contact: { signal: "Connection open", code: "COM-48", coordinate: "Response target · 48H", video: "/video/page-team.mp4", secondary: "/video/gis-forest-river.mp4", videoLabel: "Professionals beginning a project conversation", secondaryLabel: "Odisha landscape representing field reach" },
};

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 28 }} whileInView={reduce ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: .18 }} transition={{ duration: .72, delay, ease: [.22, 1, .36, 1] }}>{children}</motion.div>;
}

const signatureCopy: Record<string, { label: string; title: string; note: string }> = {
  about: { label: "Our point of view", title: "Close to the field. Clear at the decision table.", note: "A multidisciplinary practice built around context, evidence and usefulness." },
  services: { label: "Capability architecture", title: "A modular system, not a menu of disconnected services.", note: "Start with one capability or connect the full evidence chain." },
  expertise: { label: "Context framework", title: "Every sector is read through people, place and systems.", note: "Sector fluency stays connected to the realities around it." },
  surveys: { label: "Field control", title: "Quality is designed into every day of collection.", note: "Human supervision and automated signals work as one assurance layer." },
  projects: { label: "Portfolio view", title: "Representative engagements. Tangible decision value.", note: "Each story starts with the choice the evidence needed to improve." },
  insights: { label: "Editorial desk", title: "Methods, field notes and ideas worth applying.", note: "A focused library for leaders who need evidence to remain practical." },
  careers: { label: "Life at XSF", title: "Build depth across disciplines, places and real decisions.", note: "A career shaped by meaningful ownership and close mentorship." },
  contact: { label: "Begin here", title: "A useful first conversation does not need a finished brief.", note: "Tell us the question, geography and timing. We will shape the next step." },
};

function RouteSignature({ slug, page, extra }: { slug: string; page: PageContent; extra: ExtraContent }) {
  const copy = signatureCopy[slug] || signatureCopy.services;
  const icons = [Compass, Users, ShieldCheck, Building2, BriefcaseBusiness, BookOpen];

  if (slug === "contact") return <section className="route-signature signature-contact">
    <Reveal className="signature-contact-copy"><div className="eyebrow">{copy.label}</div><h2>{copy.title}</h2><p>{copy.note}</p></Reveal>
    <Reveal className="contact-channel-grid" delay={.08}>
      <Link href="mailto:hello@xsocialforce.com"><Mail /><span><small>New assignment</small><strong>hello@xsocialforce.com</strong></span><ArrowRight /></Link>
      <div><MapPin /><span><small>Studio</small><strong>Bhubaneswar, Odisha</strong></span></div>
      <div><Radio /><span><small>Response target</small><strong>Within 48 hours</strong></span></div>
    </Reveal>
  </section>;

  if (slug === "surveys") return <section className="route-signature signature-survey">
    <Reveal className="signature-title"><div className="eyebrow">{copy.label}</div><h2>{copy.title}</h2><p>{copy.note}</p></Reveal>
    <Reveal className="survey-control-board" delay={.08}>
      <div className="survey-board-head"><span><i /> Field operations live</span><small>QA / DAILY</small></div>
      {extra.steps.map(([title, detail], index) => <article key={title}><span>0{index + 1}</span><div><strong>{title}</strong><small>{detail}</small></div><em>{index < 2 ? "Ready" : "Monitored"}</em></article>)}
    </Reveal>
  </section>;

  if (slug === "projects") return <section className="route-signature signature-projects">
    <Reveal className="signature-title"><div className="eyebrow">{copy.label}</div><h2>{copy.title}</h2><p>{copy.note}</p></Reveal>
    <div className="project-story-grid">{extra.cards.map(([title, detail], index) => <Reveal className={`project-story story-${index + 1}`} delay={index * .07} key={title}><span>Case / 0{index + 1}</span><h3>{title}</h3><p>{detail}</p><small>Explore engagement pattern <ArrowRight /></small></Reveal>)}</div>
  </section>;

  if (slug === "insights") return <section className="route-signature signature-insights">
    <Reveal className="signature-title"><div className="eyebrow">{copy.label}</div><h2>{copy.title}</h2><p>{copy.note}</p></Reveal>
    <Reveal className="insight-index" delay={.08}>{page.items.map((item, index) => <div key={item}><span>0{index + 1}</span><strong>{item}</strong><small>{index % 2 ? "Spatial brief" : "Practice note"}</small><BookOpen /></div>)}</Reveal>
  </section>;

  if (slug === "careers") return <section className="route-signature signature-careers">
    <Reveal className="signature-title"><div className="eyebrow">{copy.label}</div><h2>{copy.title}</h2><p>{copy.note}</p></Reveal>
    <div className="career-lanes">{page.items.map((item, index) => <Reveal className="career-lane" delay={index * .055} key={item}><span>{String(index + 1).padStart(2, "0")}</span><strong>{item}</strong><small>{index === 2 ? "Field-led" : "Practice-led"}</small><ArrowRight /></Reveal>)}</div>
  </section>;

  return <section className={`route-signature signature-${slug}`}>
    <Reveal className="signature-title"><div className="eyebrow">{copy.label}</div><h2>{copy.title}</h2><p>{copy.note}</p></Reveal>
    <div className="signature-module-grid">{extra.cards.map(([title, detail], index) => { const Icon = icons[index % icons.length]; return <Reveal className="signature-module" delay={index * .07} key={title}><div><Icon /><span>0{index + 1}</span></div><h3>{title}</h3><p>{detail}</p></Reveal>; })}</div>
  </section>;
}

export function FuturisticDetailPage({ slug, page, extra }: { slug: string; page: PageContent; extra: ExtraContent }) {
  const reduce = useReducedMotion();
  const profile = routeProfile[slug] || routeProfile.services;
  const itemCount = String(page.items.length).padStart(2, "0");

  const introSection = <section className="future-intro" id="capabilities">
    <Reveal className="future-intro-heading"><div className="eyebrow">Capabilities</div><h2>{page.statement}</h2></Reveal>
    <Reveal className="future-capability-list" delay={.1}>
      {page.items.map((item, index) => <div key={item}><span>{String(index + 1).padStart(2, "0")}</span><Check /><strong>{item}</strong><ArrowRight /></div>)}
    </Reveal>
  </section>;

  const deepSection = <DetailDeepDive slug={slug} />;

  const practiceSection = <section className="future-practice">
    <Reveal className="future-section-heading"><div className="eyebrow light">In practice</div><h2>{extra.section}</h2><p>{extra.lead}</p></Reveal>
    <div className="future-practice-grid">
      {extra.cards.map(([title, copy], index) => <motion.article key={title} initial={reduce ? false : { opacity: 0, y: 24 }} whileInView={reduce ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .6, delay: index * .08 }}><div><span>0{index + 1}</span><Crosshair /></div><h3>{title}</h3><p>{copy}</p><ArrowRight /></motion.article>)}
    </div>
  </section>;

  const mapSection = <section className="future-command">
    <Reveal className="future-command-heading"><div><div className="eyebrow light">Odisha intelligence layer</div><h2>{extra.mapTitle}</h2></div><p>{extra.mapCopy}</p></Reveal>
    <Reveal className="future-console" delay={.08}>
      <div className="future-console-bar"><span><i /> Spatial system online</span><span><ScanLine /> Live district feed</span><span>{profile.code} / OD</span></div>
      <div className="future-console-map"><OdishaMap mode={slug} /></div>
      <div className="future-console-ticker"><span>30 districts indexed</span><i /><span>Spatial layers ready</span><i /><span>Field context connected</span><i /><span>Decision mode active</span></div>
    </Reveal>
  </section>;

  const processSection = <section className="future-process-story">
    <Reveal className="future-video-frame">
      <video autoPlay={!reduce} muted loop playsInline controls={Boolean(reduce)} preload="metadata" aria-label={profile.secondaryLabel}><source src={profile.secondary} type="video/mp4" /></video>
      <div className="future-video-mask" /><div className="future-video-target" aria-hidden="true"><span /><span /><Target /></div>
      <div className="future-video-label"><span><i /> Field signal acquired</span><strong>{extra.outcome[0]}</strong><small>{extra.outcome[1]}</small></div>
      <div className="future-video-coordinate">XSF / EVIDENCE SYSTEM<br />{profile.coordinate}</div>
    </Reveal>
    <Reveal className="future-process-copy" delay={.1}><div className="eyebrow">Our approach</div><h2>{extra.process}</h2><p>{extra.outcome[2]}</p><div className="future-process-list">{extra.steps.map(([title, copy], index) => <article key={title}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{title}</h3><p>{copy}</p></div><Waypoints /></article>)}</div></Reveal>
  </section>;

  const signatureSection = <RouteSignature slug={slug} page={page} extra={extra} />;

  return <main className={`future-detail-page future-${slug} pattern-${slug}`} id="main-content">
    <header className="detail-header future-detail-header">
      <BrandLogo light />
      <nav aria-label="Primary navigation">
        <Link href="/services">Services</Link>
        <Link href="/gis-solutions">GIS</Link>
        <Link href="/projects">Projects</Link>
        <Link className="nav-cta" href="/contact">Talk to experts <ArrowRight className="arrow-up" /></Link>
      </nav>
    </header>

    <section className="future-hero">
      <video className="future-hero-video" autoPlay={!reduce} muted loop playsInline controls={Boolean(reduce)} preload="metadata" aria-label={profile.videoLabel}>
        <source src={profile.video} type="video/mp4" />
      </video>
      <div className="future-hero-shade" />
      <div className="future-grid" />
      <div className="future-scan" />
      <Reveal className="future-hero-copy">
        <div className="future-kicker"><span><i /> Signal online</span><b>{profile.code}</b></div>
        <div className="eyebrow light">{page.eyebrow}</div>
        <h1>{page.title}</h1>
        <p>{page.intro}</p>
        <div className="future-hero-actions">
          <Link className="button button-primary" href="#capabilities">Explore capabilities <ArrowRight /></Link>
          <Link className="button button-ghost" href="/contact">Start a conversation</Link>
        </div>
      </Reveal>
      <Reveal className="future-signal-card" delay={.16}>
        <div className="future-signal-top"><span><Radio /> Live intelligence</span><small>{profile.code}</small></div>
        <div className="future-radar" aria-hidden="true">
          <span className="future-radar-ring ring-one" /><span className="future-radar-ring ring-two" /><span className="future-radar-ring ring-three" />
          <span className="future-radar-sweep" /><span className="future-radar-core" />
          <i className="future-node node-one" /><i className="future-node node-two" /><i className="future-node node-three" />
        </div>
        <div className="future-signal-location"><MapPin /><span><small>Current signal</small><strong>{profile.signal}</strong></span></div>
        <div className="future-signal-stats"><span><small>Modules</small><strong>{itemCount}</strong></span><span><small>Coverage</small><strong>Odisha</strong></span><span><small>Status</small><strong>Live</strong></span></div>
      </Reveal>
      <div className="future-hero-rail"><span>{profile.coordinate}</span><span>Scroll to explore</span></div>
    </section>

    {slug === "about" && <>{signatureSection}{introSection}{deepSection}{processSection}</>}
    {slug === "services" && <>{introSection}{signatureSection}{deepSection}{practiceSection}{mapSection}{processSection}</>}
    {slug === "expertise" && <>{signatureSection}{introSection}{deepSection}{mapSection}{practiceSection}</>}
    {slug === "surveys" && <>{signatureSection}{introSection}{mapSection}{practiceSection}{processSection}</>}
    {slug === "projects" && <>{signatureSection}{deepSection}{practiceSection}{mapSection}{processSection}</>}
    {slug === "insights" && <>{deepSection}{signatureSection}{introSection}</>}
    {slug === "careers" && <>{introSection}{signatureSection}{practiceSection}{processSection}</>}
    {slug === "contact" && <>{signatureSection}{introSection}{processSection}</>}

    <section className="future-detail-cta">
      <div className="future-cta-orbit" aria-hidden="true"><span /><span /><Sparkles /></div>
      <Reveal><div className="eyebrow light">What comes next</div><h2>Turn your next question into a clearer path forward.</h2><p>Bring us the decision, geography or programme. We will help shape the evidence system around it.</p><Link className="button button-primary" href="/contact">Start a conversation <ArrowRight /></Link></Reveal>
    </section>
    <footer className="detail-footer future-detail-footer"><Link href="/"><ArrowLeft /> Back to home</Link><span>© 2026 X-Social Force Consulting & Analytics</span></footer>
  </main>;
}
