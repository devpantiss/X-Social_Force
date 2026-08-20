"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import {
  ArrowLeft, ArrowRight, Check, Crosshair, Database, Layers3,
  MapPin, Radio, Satellite, ScanLine, Sparkles, Waypoints,
} from "lucide-react";
import type { ReactNode } from "react";
import { BrandLogo } from "./BrandLogo";
import { OdishaMap } from "./OdishaMap";

const capabilities = [
  { icon: MapPin, index: "01", title: "Asset intelligence", copy: "Capture location, condition, imagery and audit-ready attributes through structured field protocols.", tag: "Field GPS · Verification" },
  { icon: Satellite, index: "02", title: "Earth observation", copy: "Read land use, water, forest and settlement change through satellite and drone imagery.", tag: "Remote sensing · Change" },
  { icon: Layers3, index: "03", title: "Spatial data systems", copy: "Create clean boundaries, topology, identifiers and interoperable layers that remain useful over time.", tag: "Geodatabase · Topology" },
  { icon: Crosshair, index: "04", title: "Access modelling", copy: "Model proximity, catchments, travel time, coverage and priority gaps across communities and services.", tag: "Network · Proximity" },
  { icon: Waypoints, index: "05", title: "Planning intelligence", copy: "Connect assets, needs and programme signals into sequenced village and district investment views.", tag: "Atlas · Prioritisation" },
  { icon: Database, index: "06", title: "Web GIS command", copy: "Publish searchable, filterable and maintainable interfaces for recurring operational decisions.", tag: "Dashboard · Monitoring" },
];

const operatingSteps = [
  { number: "01", title: "Acquire", copy: "Field GPS, drone imagery, satellite scenes and trusted administrative layers enter one evidence chain." },
  { number: "02", title: "Assure", copy: "Topology, coordinates, identifiers and attributes are checked before analysis begins." },
  { number: "03", title: "Analyse", copy: "Coverage, access, change, clustering and risk models reveal the decision signal." },
  { number: "04", title: "Activate", copy: "Interactive maps and dashboards place the signal directly into planning workflows." },
];

function Reveal({ children, className = "", delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduce = useReducedMotion();
  return <motion.div className={className} initial={reduce ? false : { opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-70px" }} transition={{ duration: .75, delay, ease: [.2, .75, .2, 1] }}>{children}</motion.div>;
}

function LiveSignal() {
  return <motion.aside className="gis-live-card" initial={{ opacity: 0, x: 28 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: .9, delay: .45 }} aria-label="Live spatial signal preview">
    <div className="gis-live-top"><span><i /> Live spatial feed</span><Radio /></div>
    <div className="gis-live-radar" aria-hidden="true">
      <span className="gis-radar-ring ring-a" /><span className="gis-radar-ring ring-b" /><span className="gis-radar-ring ring-c" />
      <span className="gis-radar-sweep" /><span className="gis-radar-origin" />
      <span className="gis-radar-node node-a" /><span className="gis-radar-node node-b" /><span className="gis-radar-node node-c" />
    </div>
    <div className="gis-live-location"><span><MapPin /> Focus area</span><strong>Jajpur, Odisha</strong><small>20.8500° N · 86.3333° E</small></div>
    <div className="gis-live-stats"><span><small>LAYERS</small><strong>24</strong></span><span><small>COVERAGE</small><strong>94%</strong></span><span><small>STATUS</small><strong>Live</strong></span></div>
  </motion.aside>;
}

export function GisFuturisticPage() {
  const reduce = useReducedMotion();
  return <main className="gis-future-page" id="main-content">
    <header className="detail-header gis-future-header">
      <BrandLogo light />
      <nav aria-label="Primary navigation"><Link href="/services">Services</Link><Link href="/gis-solutions" aria-current="page">GIS</Link><Link href="/projects">Projects</Link><Link className="nav-cta" href="/contact">Talk to experts <ArrowRight className="arrow-up" /></Link></nav>
    </header>

    <section className="gis-future-hero" aria-labelledby="gis-future-title">
      <video className="gis-hero-video" autoPlay={!reduce} muted loop playsInline controls={Boolean(reduce)} preload="metadata" aria-label="Aerial view of a river moving through a forested landscape">
        <source src="/video/gis-river-aerial.mp4" type="video/mp4" />
      </video>
      <div className="gis-hero-wash" /><div className="gis-hero-grid" /><div className="gis-hero-scan" />
      <motion.div className="gis-hero-copy" initial={{ opacity: 0, y: 34 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .9, ease: [.2, .75, .2, 1] }}>
        <div className="eyebrow light">GIS solutions · Spatial command</div>
        <h1 id="gis-future-title">See every layer.<br /><em>Decide with precision.</em></h1>
        <p>We turn field coordinates, satellite imagery and programme evidence into a living spatial operating picture—built for decisions, not decoration.</p>
        <div className="gis-hero-actions"><Link className="button button-primary large" href="/contact">Build your spatial system <ArrowRight className="arrow-up" /></Link><a className="button button-ghost large" href="#gis-command">Explore the command layer <ArrowRight /></a></div>
      </motion.div>
      <LiveSignal />
      <div className="gis-hero-telemetry" aria-label="GIS experience at a glance">
        <span><strong>50+</strong><small>GIS assignments</small></span><span><strong>30</strong><small>Odisha districts</small></span><span><strong>Field + EO</strong><small>Integrated evidence</small></span><span><strong>24 / 7</strong><small>Decision visibility</small></span>
      </div>
    </section>

    <section className="gis-future-intro">
      <Reveal className="gis-intro-heading"><div className="eyebrow">Spatial intelligence</div><h2>Geography becomes useful when it can answer <em>what happens next.</em></h2></Reveal>
      <Reveal className="gis-intro-copy" delay={.1}><p>Static maps explain where things are. Our spatial systems connect where, why, for whom and with what priority—so teams can move from observation to coordinated action.</p><div className="gis-intro-proof"><span><Check /> Decision-led architecture</span><span><Check /> Field-verifiable evidence</span><span><Check /> Maintainable data systems</span></div></Reveal>
    </section>

    <section className="gis-future-command" id="gis-command" aria-labelledby="gis-command-title">
      <Reveal className="gis-command-heading"><div><div className="eyebrow light">Odisha spatial command</div><h2 id="gis-command-title">A live operating picture for place.</h2></div><p>Select a focus district and inspect the same location intelligence pattern used to combine field, asset and planning evidence.</p></Reveal>
      <Reveal className="gis-command-console" delay={.12}>
        <div className="gis-console-header"><span><i /> XSF / SPATIAL OS</span><span>LIVE LAYER SYNC · 20 AUG 2026</span><span><ScanLine /> SCANNING</span></div>
        <div className="gis-console-frame"><OdishaMap mode="gis" /></div>
        <div className="gis-console-ticker"><span>ASSET INVENTORY</span><i /><span>SERVICE ACCESS</span><i /><span>LAND COVER</span><i /><span>PRIORITY CLUSTERS</span><i /><span>PROGRAMME SIGNALS</span></div>
      </Reveal>
    </section>

    <section className="gis-video-story" aria-labelledby="gis-observe-title">
      <Reveal className="gis-video-shell">
        <video autoPlay={!reduce} muted loop playsInline controls={Boolean(reduce)} preload="metadata" aria-label="Aerial view of a forest and winding river">
          <source src="/video/gis-forest-river.mp4" type="video/mp4" />
        </video>
        <div className="gis-video-overlay" /><div className="gis-video-reticle" aria-hidden="true"><span /><span /><span /><span /></div>
        <div className="gis-video-data"><span><i /> EO STREAM 02</span><strong>LAND + WATER</strong><small>Change detection · Active</small></div>
        <div className="gis-video-coordinate">21.4669° N<br />85.5833° E</div>
      </Reveal>
      <div className="gis-story-copy">
        <Reveal><div className="eyebrow">Observe to operate</div><h2 id="gis-observe-title">From pixels in the sky to priorities on the ground.</h2><p>Every layer passes through a disciplined spatial pipeline. The result is a decision surface that remains explainable, auditable and ready for action.</p></Reveal>
        <div className="gis-operating-steps">{operatingSteps.map((step, index) => <Reveal className="gis-operating-step" delay={index * .07} key={step.title}><span>{step.number}</span><div><h3>{step.title}</h3><p>{step.copy}</p></div></Reveal>)}</div>
      </div>
    </section>

    <section className="gis-capability-section" aria-labelledby="gis-capability-title">
      <Reveal className="gis-capability-heading"><div><div className="eyebrow light">Spatial delivery stack</div><h2 id="gis-capability-title">One system.<br />Six intelligence layers.</h2></div><p>Compose the capabilities your programme needs—from precise field capture to an operational Web GIS environment.</p></Reveal>
      <div className="gis-capability-grid">{capabilities.map((capability, index) => { const Icon = capability.icon; return <Reveal className="gis-capability-card" delay={index * .06} key={capability.title}><div className="gis-capability-top"><span>{capability.index}</span><Icon /></div><h3>{capability.title}</h3><p>{capability.copy}</p><small>{capability.tag}</small><div className="gis-card-signal" /></Reveal>; })}</div>
    </section>

    <section className="gis-future-cta">
      <div className="gis-cta-orbit" aria-hidden="true"><span /><span /><Sparkles /></div>
      <Reveal><div className="eyebrow light">Start with the geography</div><h2>Build a clearer view of what matters—and where.</h2><p>Bring us the decision, the programme or the place. We’ll design the spatial evidence system around it.</p><Link className="button button-primary large" href="/contact">Start a GIS conversation <ArrowRight className="arrow-up" /></Link></Reveal>
    </section>

    <footer className="detail-footer gis-future-footer"><Link href="/"><ArrowLeft /> Back to home</Link><span>© 2026 X-Social Force Consulting & Analytics</span><span>Aerial footage via <a href="https://www.pexels.com/video/a-drone-shot-of-a-river-in-the-forest-4124894/" target="_blank" rel="noreferrer">Pexels</a></span></footer>
  </main>;
}
