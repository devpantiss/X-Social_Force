import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, MapPin } from "lucide-react";
import { notFound } from "next/navigation";
import { OdishaMap } from "../components/OdishaMap";
import { DetailDeepDive } from "../components/DetailDeepDive";

const pages = {
  about: {
    eyebrow: "About X-Social Force", title: "Built for decisions that shape real lives.",
    intro: "We are an Odisha-based consulting and analytics practice bringing field research, spatial intelligence and strategic advisory into one integrated team.",
    items: ["Mission & values", "Evidence-first methodology", "Multidisciplinary teams", "Local context, institutional rigour"],
    statement: "Our role is to make complexity useful—so leaders can move from assumptions to action with confidence."
  },
  services: {
    eyebrow: "Integrated capabilities", title: "One partner from fieldwork to foresight.",
    intro: "Research, mapping, evaluation, analytics and planning capabilities designed to work together—not as disconnected deliverables.",
    items: ["Household & village surveys", "Monitoring & impact evaluation", "GIS asset mapping", "Dashboards & MIS", "Policy research", "Development planning"],
    statement: "Every engagement is designed around the decision it needs to improve."
  },
  expertise: {
    eyebrow: "Sector expertise", title: "Ground truth, shaped by context.",
    intro: "We work where social, environmental and economic systems overlap—and where local realities matter as much as programme intent.",
    items: ["Mining & industry", "Government advisory", "CSR & foundations", "Rural & tribal development", "Water & climate", "Agriculture & livelihoods"],
    statement: "Better questions begin with a deep understanding of place, people and institutions."
  },
  "gis-solutions": {
    eyebrow: "GIS solutions", title: "Make geography operational.",
    intro: "We connect location, infrastructure, communities and natural systems to reveal priorities and power better planning.",
    items: ["Asset mapping & verification", "Drone and satellite mapping", "Village boundary digitisation", "Natural resource analysis", "Interactive map dashboards", "Spatial decision support"],
    statement: "When evidence has coordinates, patterns become visible and accountability becomes tangible."
  },
  surveys: {
    eyebrow: "Survey practice", title: "Field intelligence you can trust.",
    intro: "From questionnaire design to validated datasets, our digital-first survey practice is engineered for accuracy, scale and practical use.",
    items: ["Baseline & endline", "Socio-economic surveys", "Livelihood and need assessments", "Third-party evaluation", "Enumerator training", "GPS-enabled quality assurance"],
    statement: "Good fieldwork is not data collection. It is evidence engineering."
  },
  projects: {
    eyebrow: "Selected work", title: "Evidence in action.",
    intro: "A portfolio spanning district planning, programme evaluation, mining-affected communities, infrastructure mapping and social impact.",
    items: ["Village development planning", "Mining impact assessment", "CSR programme monitoring", "Water asset inventory", "Tribal livelihood study", "District spatial baseline"],
    statement: "Our measure of success is not the report—it is the quality of the decision that follows."
  },
  insights: {
    eyebrow: "Ideas & evidence", title: "Perspectives for better development decisions.",
    intro: "Practical thinking on surveys, spatial intelligence, programme impact and the evolving evidence needs of public institutions.",
    items: ["Beyond the baseline", "The case for village-level GIS", "Measuring impact beyond activities", "Designing usable dashboards"],
    statement: "We publish what field practice teaches us—clearly, honestly and usefully."
  },
  careers: {
    eyebrow: "Careers", title: "Do work that makes evidence matter.",
    intro: "Join researchers, field leaders, geospatial analysts and strategists working together on some of India’s most consequential development questions.",
    items: ["Research & evaluation", "GIS & remote sensing", "Field operations", "Data & visual analytics", "Programme strategy"],
    statement: "Curiosity, humility and rigour are the qualities we value most."
  },
  contact: {
    eyebrow: "Start a conversation", title: "Bring us the question. We’ll help find the evidence.",
    intro: "Tell us about the programme, geography or decision you are working through. Our team will respond with a clear next step.",
    items: ["hello@xsocialforce.com", "Bhubaneswar, Odisha, India", "Government & development advisory", "Surveys, GIS and analytics"],
    statement: "Let’s build better decisions together."
  },
} as const;

type Slug = keyof typeof pages;

const depth: Record<Slug, {
  section: string; lead: string; cards: Array<[string, string]>; mapTitle: string; mapCopy: string;
  process: string; steps: Array<[string, string]>; outcome: [string, string, string];
}> = {
  about: {
    section: "A consulting model built around the field", lead: "Strategy becomes useful when it is informed by context, tested against evidence and designed with the people who will act on it.",
    cards: [["Embedded context", "Odisha-rooted teams with experience across rural, tribal, industrial and institutional settings."], ["One evidence chain", "Research, GIS, analytics and advisory remain connected from inception to recommendation."], ["Decision discipline", "Every output is structured around a real choice, investment or implementation priority."]],
    mapTitle: "Local roots. State-wide perspective.", mapCopy: "Explore the districts and thematic contexts where our multidisciplinary teams can deploy.",
    process: "How we think", steps: [["Listen", "Understand the institution, community and decision."], ["Locate", "Place every issue in its geographic context."], ["Learn", "Test assumptions with reliable primary evidence."], ["Lead", "Translate findings into a practical way forward."]],
    outcome: ["01", "integrated team", "Across field research, GIS, analytics and advisory"]
  },
  services: {
    section: "Capabilities designed to connect", lead: "Choose a focused assignment or combine capabilities into a complete evidence-to-action programme.",
    cards: [["Research & surveys", "Baseline, endline, household, village, livelihood and socio-economic studies at scale."], ["GIS & remote sensing", "Asset mapping, geotagging, spatial analysis, drone mapping and natural-resource intelligence."], ["Evaluation & advisory", "Third-party assessments, M&E systems, district plans and policy recommendations."]],
    mapTitle: "Deploy the right capability by district.", mapCopy: "Switch data layers and select any Odisha district to explore an illustrative delivery profile.",
    process: "A connected engagement", steps: [["Define", "Align evidence needs to the decision."], ["Design", "Build the method, tools and field plan."], ["Deliver", "Collect, verify, integrate and analyse."], ["Decide", "Turn findings into actions and systems."]],
    outcome: ["30+", "service modules", "Configured around programme and geography"]
  },
  expertise: {
    section: "Expertise where systems intersect", lead: "We bring sector fluency without losing sight of the social, spatial and institutional relationships around it.",
    cards: [["Mining & communities", "Social baselines, affected-area planning, livelihood intelligence and impact monitoring."], ["Government & public systems", "District planning, service-gap analysis, monitoring architecture and decision support."], ["CSR & development", "Needs assessments, programme design, outcome measurement and portfolio intelligence."]],
    mapTitle: "Odisha’s contexts are not interchangeable.", mapCopy: "Explore district-level themes—from mining belts and tribal regions to coastal and urban systems.",
    process: "Context before conclusions", steps: [["System", "Map actors, mandates and dependencies."], ["Place", "Understand terrain, access and settlement patterns."], ["People", "Surface lived experience and distributional effects."], ["Priority", "Focus action where evidence shows the greatest need."]],
    outcome: ["6", "priority sectors", "Connected through one evidence framework"]
  },
  "gis-solutions": {
    section: "A spatial operating picture for development", lead: "Move beyond static maps to an intelligence layer that connects assets, access, environment and programme performance.",
    cards: [["Asset intelligence", "Locate, classify, photograph and verify public or programme assets with auditable field evidence."], ["Terrain & resources", "Analyse land use, water, forest, mining and settlement relationships across scales."], ["Planning systems", "Build interactive atlases and dashboards that help institutions prioritise and monitor action."]],
    mapTitle: "Explore the Odisha spatial command layer.", mapCopy: "Select a district, switch thematic layers and inspect how location becomes decision intelligence.",
    process: "From coordinates to clarity", steps: [["Acquire", "Combine field GPS, imagery and existing layers."], ["Structure", "Clean topology, attributes and identifiers."], ["Analyse", "Model access, coverage, proximity and change."], ["Operationalise", "Publish maps, dashboards and planning tools."]],
    outcome: ["50+", "GIS assignments", "Across assets, resources and planning"]
  },
  surveys: {
    section: "Rigour at every point of collection", lead: "Our survey systems are built to protect respondent experience, field consistency and the credibility of the final dataset.",
    cards: [["Instrument design", "Decision-led questionnaires, tested translations, logic checks and practical field protocols."], ["Digital fieldwork", "CAPI collection, GPS capture, supervisor dashboards and responsive sample management."], ["Quality architecture", "Back-checks, audio and duration audits, anomaly detection and documented correction trails."]],
    mapTitle: "See field coverage district by district.", mapCopy: "Use the Odisha explorer to view illustrative survey deployment, mapped assets and coverage signals.",
    process: "The fieldwork standard", steps: [["Prepare", "Sample, instrument, translate and pilot."], ["Train", "Certify enumerators with role-based practice."], ["Monitor", "Track teams, submissions and risk signals daily."], ["Validate", "Close only after layered human and automated QA."]],
    outcome: ["500K+", "households surveyed", "With GPS-enabled quality controls"]
  },
  projects: {
    section: "A portfolio defined by decisions improved", lead: "Our work ranges from village evidence systems to district-scale spatial baselines and programme-wide evaluations.",
    cards: [["District spatial baseline", "Integrated village profiles, service access, infrastructure and programme indicators for planning."], ["Mining-area social study", "Household conditions, livelihoods, environmental perceptions and priority interventions."], ["CSR performance system", "A unified indicator framework, field verification and decision dashboard across programmes."]],
    mapTitle: "Navigate the project landscape.", mapCopy: "Select districts and layers to explore illustrative engagement intensity across Odisha.",
    process: "What delivery looks like", steps: [["Mandate", "Clarify the client decision and success criteria."], ["Evidence", "Build the primary and spatial evidence base."], ["Synthesis", "Connect patterns, causes and practical options."], ["Handover", "Equip teams with tools, data and next actions."]],
    outcome: ["100+", "assignments", "For government, industry and development partners"]
  },
  insights: {
    section: "Ideas grounded in delivery", lead: "Our perspectives connect methodological rigour with the practical realities of collecting, interpreting and using development evidence.",
    cards: [["Field note 08", "Beyond the baseline: five principles for surveys leaders can actually use."], ["Spatial brief 04", "Why village-level GIS is becoming essential planning infrastructure."], ["Impact memo 11", "Moving from activity counts to credible contribution and outcome evidence."]],
    mapTitle: "Read the patterns behind the perspective.", mapCopy: "Explore the geographic contexts informing our research agenda and field notes.",
    process: "From practice to perspective", steps: [["Observe", "Capture recurring challenges in delivery."], ["Interrogate", "Compare field evidence and established methods."], ["Distil", "Make the useful principle clear and concise."], ["Share", "Publish tools and thinking teams can apply."]],
    outcome: ["18", "field perspectives", "Across surveys, GIS and programme learning"]
  },
  careers: {
    section: "Build a practice, not just a résumé", lead: "Work in multidisciplinary teams, spend time close to the problem and learn how evidence moves from a field conversation to a leadership decision.",
    cards: [["Research practice", "Design instruments, analyse evidence and communicate findings with clarity."], ["Spatial practice", "Build field maps, geodatabases, models and interactive decision products."], ["Field leadership", "Plan complex deployments, coach teams and safeguard quality in real time."]],
    mapTitle: "Your workplace can be an entire state.", mapCopy: "Our teams collaborate in Bhubaneswar and deploy across Odisha’s districts and programme landscapes.",
    process: "Your journey here", steps: [["Discover", "Explore the practice that matches your strengths."], ["Contribute", "Own meaningful work with close mentorship."], ["Deepen", "Build expertise across methods and sectors."], ["Lead", "Shape teams, engagements and client decisions."]],
    outcome: ["1", "multidisciplinary culture", "Curious, rigorous and grounded"]
  },
  contact: {
    section: "Start with the decision", lead: "A useful first conversation does not need a finished scope. Tell us what you need to understand, improve or plan.",
    cards: [["New assignment", "Discuss a survey, GIS, evaluation, analytics or advisory requirement."], ["Partnership", "Explore research, technology or implementation collaboration across Odisha and India."], ["Join the team", "Connect with our research, GIS, field operations or data practices."]],
    mapTitle: "Bhubaneswar base. Field-ready across Odisha.", mapCopy: "Select a district to understand our illustrative deployment reach and thematic focus.",
    process: "What happens next", steps: [["Connect", "Share your question and broad context."], ["Clarify", "We align the decision, geography and timeline."], ["Shape", "Receive a focused approach and workplan."], ["Begin", "Mobilise the right multidisciplinary team."]],
    outcome: ["48h", "response target", "For qualified project enquiries"]
  },
};

export function generateStaticParams() { return Object.keys(pages).map(slug => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params; const page = pages[slug as Slug];
  return page ? { title: page.eyebrow, description: page.intro } : {};
}

export default async function DetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params; const page = pages[slug as Slug]; if (!page) notFound(); const extra = depth[slug as Slug];
  return <main className="detail-page" id="main-content">
    <header className="detail-header"><Link className="brand brand-light" href="/" aria-label="X-Social Force home"><span className="brand-mark" aria-hidden="true"><span className="brand-contour brand-contour-outer"/><span className="brand-contour brand-contour-middle"/><span className="brand-contour brand-contour-inner"/><span className="brand-point"/></span><span className="brand-rule" aria-hidden="true"/><span className="brand-name"><strong>X-Social Force</strong><small>Consulting & Analytics</small></span></Link><nav><Link href="/services">Services</Link><Link href="/gis-solutions">GIS</Link><Link href="/projects">Projects</Link><Link className="nav-cta" href="/contact">Talk to experts <ArrowRight className="arrow-up"/></Link></nav></header>
    <section className="detail-hero">
      <div className="detail-grid"/><div className="detail-orbit"/><div className="detail-copy"><div className="eyebrow light">{page.eyebrow}</div><h1>{page.title}</h1><p>{page.intro}</p></div>
      <div className="detail-coordinate"><MapPin/> Bhubaneswar · 20.2961° N</div>
    </section>
    <section className="detail-body"><div><div className="eyebrow">Capabilities</div><h2>{page.statement}</h2></div><div className="detail-list">{page.items.map((item, i) => <div key={item}><span>{String(i + 1).padStart(2,"0")}</span><Check/><strong>{item}</strong></div>)}</div></section>
    <DetailDeepDive slug={slug}/>
    <section className="detail-content"><div className="detail-content-heading"><div className="eyebrow">In practice</div><h2>{extra.section}</h2><p>{extra.lead}</p></div><div className="detail-card-grid">{extra.cards.map(([title, copy], i) => <article key={title}><span>0{i + 1}</span><h3>{title}</h3><p>{copy}</p><ArrowRight/></article>)}</div></section>
    <section className="detail-map-section"><div className="detail-map-intro"><div className="eyebrow light">Odisha intelligence explorer</div><h2>{extra.mapTitle}</h2><p>{extra.mapCopy}</p><div className="detail-map-note"><span>30</span><small>interactive<br/>districts</small></div></div><OdishaMap mode={slug}/></section>
    <section className="detail-process"><div><div className="eyebrow">Our approach</div><h2>{extra.process}</h2><div className="detail-outcome"><strong>{extra.outcome[0]}</strong><span>{extra.outcome[1]}<small>{extra.outcome[2]}</small></span></div></div><div className="process-list">{extra.steps.map(([title, copy], i) => <article key={title}><span>{String(i + 1).padStart(2,"0")}</span><div><h3>{title}</h3><p>{copy}</p></div></article>)}</div></section>
    <section className="detail-cta"><div><div className="eyebrow light">What comes next</div><h2>Turn your next question into a clearer path forward.</h2></div><Link className="button button-primary" href="/contact">Start a conversation <ArrowRight className="arrow-up"/></Link></section>
    <footer className="detail-footer"><Link href="/"><ArrowLeft/> Back to home</Link><span>© 2026 X-Social Force Consulting & Analytics</span></footer>
  </main>;
}
