"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import {
  ArrowLeft, ArrowRight, Check, Crosshair, MapPin, Radio,
  ScanLine, Sparkles, Target, Waypoints,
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

const routeProfile: Record<string, { signal: string; code: string; coordinate: string; video: string; secondary: string }> = {
  about: { signal: "Integrated practice", code: "ORG-01", coordinate: "20.2961° N · 85.8245° E", video: "/video/gis-forest-river.mp4", secondary: "/video/gis-river-aerial.mp4" },
  services: { signal: "Capability network", code: "OPS-06", coordinate: "30 districts · Odisha", video: "/video/gis-river-aerial.mp4", secondary: "/video/gis-forest-river.mp4" },
  expertise: { signal: "Context intelligence", code: "CTX-06", coordinate: "People · Place · Systems", video: "/video/gis-forest-river.mp4", secondary: "/video/gis-river-aerial.mp4" },
  surveys: { signal: "Field network", code: "FLD-24", coordinate: "GPS quality layer active", video: "/video/gis-river-aerial.mp4", secondary: "/video/gis-forest-river.mp4" },
  projects: { signal: "Impact portfolio", code: "PRJ-100", coordinate: "Evidence in operation", video: "/video/gis-forest-river.mp4", secondary: "/video/gis-river-aerial.mp4" },
  insights: { signal: "Knowledge stream", code: "RCH-18", coordinate: "Practice · Perspective", video: "/video/gis-river-aerial.mp4", secondary: "/video/gis-forest-river.mp4" },
  careers: { signal: "Talent network", code: "PPL-01", coordinate: "Bhubaneswar · Field-wide", video: "/video/gis-forest-river.mp4", secondary: "/video/gis-river-aerial.mp4" },
  contact: { signal: "Connection open", code: "COM-48", coordinate: "Response target · 48H", video: "/video/gis-river-aerial.mp4", secondary: "/video/gis-forest-river.mp4" },
};

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 28 }} whileInView={reduce ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: .18 }} transition={{ duration: .72, delay, ease: [.22, 1, .36, 1] }}>{children}</motion.div>;
}

export function FuturisticDetailPage({ slug, page, extra }: { slug: string; page: PageContent; extra: ExtraContent }) {
  const reduce = useReducedMotion();
  const profile = routeProfile[slug] || routeProfile.services;
  const itemCount = String(page.items.length).padStart(2, "0");

  return <main className={`future-detail-page future-${slug}`} id="main-content">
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
      <video className="future-hero-video" autoPlay={!reduce} muted loop playsInline controls={Boolean(reduce)} preload="metadata" aria-label="Aerial landscape representing place-based intelligence">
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

    <section className="future-intro" id="capabilities">
      <Reveal className="future-intro-heading"><div className="eyebrow">Capabilities</div><h2>{page.statement}</h2></Reveal>
      <Reveal className="future-capability-list" delay={.1}>
        {page.items.map((item, index) => <div key={item}><span>{String(index + 1).padStart(2, "0")}</span><Check /><strong>{item}</strong><ArrowRight /></div>)}
      </Reveal>
    </section>

    <DetailDeepDive slug={slug} />

    <section className="future-practice">
      <Reveal className="future-section-heading"><div className="eyebrow light">In practice</div><h2>{extra.section}</h2><p>{extra.lead}</p></Reveal>
      <div className="future-practice-grid">
        {extra.cards.map(([title, copy], index) => <motion.article key={title} initial={reduce ? false : { opacity: 0, y: 24 }} whileInView={reduce ? undefined : { opacity: 1, y: 0 }} viewport={{ once: true, amount: .25 }} transition={{ duration: .6, delay: index * .08 }}><div><span>0{index + 1}</span><Crosshair /></div><h3>{title}</h3><p>{copy}</p><ArrowRight /></motion.article>)}
      </div>
    </section>

    <section className="future-command">
      <Reveal className="future-command-heading"><div><div className="eyebrow light">Odisha intelligence layer</div><h2>{extra.mapTitle}</h2></div><p>{extra.mapCopy}</p></Reveal>
      <Reveal className="future-console" delay={.08}>
        <div className="future-console-bar"><span><i /> Spatial system online</span><span><ScanLine /> Live district feed</span><span>{profile.code} / OD</span></div>
        <div className="future-console-map"><OdishaMap mode={slug} /></div>
        <div className="future-console-ticker"><span>30 districts indexed</span><i /><span>Spatial layers ready</span><i /><span>Field context connected</span><i /><span>Decision mode active</span></div>
      </Reveal>
    </section>

    <section className="future-process-story">
      <Reveal className="future-video-frame">
        <video autoPlay={!reduce} muted loop playsInline controls={Boolean(reduce)} preload="metadata" aria-label="Aerial view of an Odisha landscape">
          <source src={profile.secondary} type="video/mp4" />
        </video>
        <div className="future-video-mask" />
        <div className="future-video-target" aria-hidden="true"><span /><span /><Target /></div>
        <div className="future-video-label"><span><i /> Field signal acquired</span><strong>{extra.outcome[0]}</strong><small>{extra.outcome[1]}</small></div>
        <div className="future-video-coordinate">XSF / EVIDENCE SYSTEM<br />{profile.coordinate}</div>
      </Reveal>
      <Reveal className="future-process-copy" delay={.1}>
        <div className="eyebrow">Our approach</div><h2>{extra.process}</h2>
        <p>{extra.outcome[2]}</p>
        <div className="future-process-list">{extra.steps.map(([title, copy], index) => <article key={title}><span>{String(index + 1).padStart(2, "0")}</span><div><h3>{title}</h3><p>{copy}</p></div><Waypoints /></article>)}</div>
      </Reveal>
    </section>

    <section className="future-detail-cta">
      <div className="future-cta-orbit" aria-hidden="true"><span /><span /><Sparkles /></div>
      <Reveal><div className="eyebrow light">What comes next</div><h2>Turn your next question into a clearer path forward.</h2><p>Bring us the decision, geography or programme. We will help shape the evidence system around it.</p><Link className="button button-primary" href="/contact">Start a conversation <ArrowRight /></Link></Reveal>
    </section>
    <footer className="detail-footer future-detail-footer"><Link href="/"><ArrowLeft /> Back to home</Link><span>© 2026 X-Social Force Consulting & Analytics</span></footer>
  </main>;
}
