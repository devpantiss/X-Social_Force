import Link from "next/link";
import { ArrowRight, BookOpen, Download, FileText } from "lucide-react";
import { reports } from "../data/reports";

const deepPages: Record<string, {
  eyebrow: string; title: string; intro: string; modules: Array<{ label: string; title: string; copy: string; meta?: string }>;
  proof: { eyebrow: string; title: string; copy: string; metrics: Array<[string, string]> };
}> = {
  about: {
    eyebrow: "Who we are", title: "A consulting practice built close to the problem.", intro: "X-Social Force brings the discipline of strategy consulting together with the texture of field research and the precision of spatial analytics.",
    modules: [
      { label: "01 / Mission", title: "Make evidence useful", copy: "Enable institutions to see development realities clearly and act on them with confidence." },
      { label: "02 / Vision", title: "Better systems, fairer outcomes", copy: "A future where decisions affecting communities are grounded in credible, accessible evidence." },
      { label: "03 / Value", title: "Rigour", copy: "Methods are transparent, quality is designed in, and conclusions remain proportionate to evidence." },
      { label: "04 / Value", title: "Context", copy: "We listen before we measure and understand place before we recommend." },
      { label: "05 / Value", title: "Usefulness", copy: "Every output is shaped for the people who must make, fund or implement a decision." },
      { label: "06 / Value", title: "Stewardship", copy: "We treat respondent trust, public resources and institutional knowledge with care." },
    ],
    proof: { eyebrow: "Our operating model", title: "Field depth. Analytical clarity. Institutional empathy.", copy: "Researchers, GIS analysts, field leaders and development strategists work as one engagement team. This shortens the distance between what is observed, what is understood and what is ultimately recommended.", metrics: [["Bhubaneswar", "Home base"], ["12+", "Districts reached"], ["100+", "Assignments"], ["One", "Integrated evidence chain"]] },
  },
  services: {
    eyebrow: "Service portfolio", title: "Capability families designed to work together.", intro: "Commission one focused workstream or assemble an end-to-end programme from research design through decision support.",
    modules: [
      { label: "Research", title: "Surveys & assessments", copy: "Household, village, baseline, endline, need, livelihood and socio-economic studies.", meta: "Design · Fieldwork · QA · Analysis" },
      { label: "Evaluation", title: "Monitoring & impact", copy: "Results frameworks, third-party evaluation, outcome studies and learning systems.", meta: "Indicators · Verification · Contribution" },
      { label: "Spatial", title: "GIS & asset intelligence", copy: "Geotagging, asset verification, spatial baselines, remote sensing and drone mapping.", meta: "Field GPS · Layers · Web GIS" },
      { label: "Planning", title: "Development advisory", copy: "Village, district, CSR and thematic plans grounded in prioritised evidence.", meta: "Diagnosis · Options · Roadmap" },
      { label: "Analytics", title: "MIS & decision systems", copy: "Data models, monitoring dashboards and management views built around recurring decisions.", meta: "Data pipeline · KPIs · Interface" },
      { label: "Engagement", title: "Participation & capacity", copy: "PRA, stakeholder consultation, community mobilisation and institutional training.", meta: "Facilitation · Co-design · Adoption" },
    ],
    proof: { eyebrow: "Typical deliverables", title: "More than a report at the end.", copy: "Each engagement can produce a defensible dataset, spatial database, decision brief, operating dashboard, implementation roadmap and team handover—configured around the client’s actual use case.", metrics: [["01", "Clean evidence base"], ["02", "Decision narrative"], ["03", "Operational product"], ["04", "Adoption support"]] },
  },
  expertise: {
    eyebrow: "Sector playbooks", title: "Methods change when the context changes.", intro: "We combine transferable evidence disciplines with the questions, institutions and field realities specific to each sector.",
    modules: [
      { label: "Mining", title: "Communities & affected areas", copy: "Social baselines, livelihood risk, service access, environmental perception and area planning." },
      { label: "Government", title: "Public systems", copy: "District diagnostics, service-gap intelligence, programme monitoring and planning support." },
      { label: "CSR", title: "Portfolio effectiveness", copy: "Needs, design, partner performance, outcome evidence and resource prioritisation." },
      { label: "Rural & tribal", title: "Place-based development", copy: "Settlement access, entitlements, livelihoods, institutions and culturally grounded participation." },
      { label: "Water & climate", title: "Resilience intelligence", copy: "Asset condition, source sustainability, vulnerability, natural systems and adaptation priorities." },
      { label: "Agriculture", title: "Livelihood systems", copy: "Production, markets, household strategies, producer institutions and value-chain constraints." },
    ],
    proof: { eyebrow: "Cross-sector lens", title: "People, place, systems and performance.", copy: "Our sector work stays connected to four questions: who is affected, where gaps occur, which institutional system shapes the result, and how performance can be measured credibly over time.", metrics: [["People", "Distribution & experience"], ["Place", "Access & geography"], ["Systems", "Institutions & markets"], ["Performance", "Outputs & outcomes"]] },
  },
  "gis-solutions": {
    eyebrow: "Spatial products", title: "From field coordinates to an operating picture.", intro: "GIS is most valuable when it becomes a maintained decision layer—not a static map produced once.",
    modules: [
      { label: "Capture", title: "GPS asset verification", copy: "Location, condition, imagery, attributes and audit trails captured through structured field protocols." },
      { label: "Observe", title: "Remote sensing & drones", copy: "Imagery-based change detection, land-use interpretation, terrain context and site documentation." },
      { label: "Structure", title: "Spatial databases", copy: "Clean boundaries, identifiers, topology and interoperable layers prepared for ongoing use." },
      { label: "Analyse", title: "Access & proximity", copy: "Travel time, catchments, coverage, clustering and priority-gap models across settlements." },
      { label: "Plan", title: "Village & district atlases", copy: "Integrated thematic views that support infrastructure and programme sequencing." },
      { label: "Operate", title: "Web GIS & dashboards", copy: "Interactive interfaces for searching, filtering, monitoring and communicating spatial evidence." },
    ],
    proof: { eyebrow: "Spatial delivery stack", title: "Acquire. Assure. Analyse. Activate.", copy: "We combine field GPS, administrative data, satellite or drone imagery and programme evidence—then publish the result in formats that technical teams and decision-makers can both use.", metrics: [["30", "Odisha districts"], ["50+", "GIS assignments"], ["Field + EO", "Data sources"], ["Map + MIS", "Decision products"]] },
  },
  projects: {
    eyebrow: "Casework", title: "Selected patterns of impact.", intro: "Representative engagement stories show how our evidence systems respond to different decisions and operating environments.",
    modules: [
      { label: "District planning · Odisha", title: "Spatial baseline for public investment", copy: "Village profiles and service-access layers consolidated fragmented evidence into priority clusters.", meta: "680 villages · 18 priority clusters" },
      { label: "Mining · Northern Odisha", title: "Social intelligence for affected communities", copy: "Household, livelihood and settlement evidence informed a multi-year area development roadmap.", meta: "Mixed methods · GIS integrated" },
      { label: "CSR · Multi-district", title: "Portfolio monitoring architecture", copy: "A common results framework and verification model made partner performance comparable.", meta: "12 programmes · Unified KPIs" },
      { label: "Water · Rural Odisha", title: "Asset condition and access study", copy: "GPS verification distinguished installed infrastructure from reliable household access.", meta: "Field audit · Gap model" },
      { label: "Livelihoods · Tribal region", title: "Household resilience assessment", copy: "Income pathways, market access and vulnerability patterns shaped a targeted livelihood strategy.", meta: "Household + qualitative" },
      { label: "Evaluation · State programme", title: "Independent outcome review", copy: "Programme records, participant surveys and stakeholder evidence tested contribution and sustainability.", meta: "Theory-based evaluation" },
    ],
    proof: { eyebrow: "Our project standard", title: "Useful on Monday morning.", copy: "Projects close with a clear decision narrative, prioritised recommendations and usable evidence products—not only a record of research completed.", metrics: [["100+", "Assignments"], ["2,500+", "Villages"], ["500K+", "Households"], ["One", "Actionable handover"]] },
  },
};

function ReportsLibrary() {
  const featured = reports[0];
  return <section className="reports-library">
    <div className="reports-heading"><div><div className="eyebrow">Published reports</div><h2>Research for people who make decisions.</h2></div><p>Original field notes, spatial briefs and practice memos from our work across development research and analytics.</p></div>
    <Link className="featured-report" href={`/insights/${featured.slug}`}><div className="report-cover"><span>{featured.theme}</span><FileText/><small>XSF / RESEARCH</small></div><div><span className="report-meta">{featured.category} · {featured.date}</span><h3>{featured.title}</h3><p>{featured.summary}</p><span className="report-link">Read full report <ArrowRight/></span></div></Link>
    <div className="report-grid">{reports.slice(1).map((report, i) => <Link href={`/insights/${report.slug}`} className="report-card" key={report.slug}><div className={`mini-cover cover-${i+1}`}><span>{report.theme}</span><BookOpen/><small>Published {report.date}</small></div><div><span className="report-meta">{report.category} · {report.readTime}</span><h3>{report.title}</h3><p>{report.summary}</p><span>Open report <ArrowRight/></span></div></Link>)}</div>
  </section>;
}

export function DetailDeepDive({ slug }: { slug: string }) {
  if (slug === "insights") return <ReportsLibrary/>;
  const content = deepPages[slug]; if (!content) return null;
  return <>
    <section className="deep-section"><div className="deep-heading"><div className="eyebrow">{content.eyebrow}</div><h2>{content.title}</h2><p>{content.intro}</p></div><div className="deep-grid">{content.modules.map(module => <article key={module.title}><span>{module.label}</span><h3>{module.title}</h3><p>{module.copy}</p>{module.meta && <small>{module.meta}</small>}</article>)}</div></section>
    <section className="deep-proof"><div><div className="eyebrow light">{content.proof.eyebrow}</div><h2>{content.proof.title}</h2></div><div><p>{content.proof.copy}</p><div className="proof-metrics">{content.proof.metrics.map(([value,label]) => <span key={label}><strong>{value}</strong><small>{label}</small></span>)}</div></div></section>
  </>;
}
