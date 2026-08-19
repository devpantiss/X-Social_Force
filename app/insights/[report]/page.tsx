import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, Check, Clock } from "lucide-react";
import { notFound } from "next/navigation";
import { reports } from "../../data/reports";

export function generateStaticParams() { return reports.map(report => ({ report: report.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ report: string }> }): Promise<Metadata> {
  const { report: slug } = await params; const report = reports.find(item => item.slug === slug);
  return report ? { title: report.title, description: report.summary } : {};
}

export default async function ReportPage({ params }: { params: Promise<{ report: string }> }) {
  const { report: slug } = await params; const report = reports.find(item => item.slug === slug); if (!report) notFound();
  return <main className="report-page" id="main-content">
    <header className="report-header"><Link href="/" className="report-brand">X-Social Force <small>Research</small></Link><Link href="/insights"><ArrowLeft/> All reports</Link></header>
    <section className="report-hero"><div className="report-hero-meta"><span>{report.theme}</span><span>{report.category}</span><span><Clock/> {report.readTime}</span></div><h1>{report.title}</h1><p>{report.summary}</p><div className="report-byline">Published {report.date} · X-Social Force Research</div></section>
    <section className="report-findings"><div><div className="eyebrow">Executive summary</div><h2>Three ideas to take forward.</h2></div><div>{report.findings.map((finding,i) => <span key={finding}><small>0{i+1}</small><Check/><strong>{finding}</strong></span>)}</div></section>
    <article className="report-article"><aside><span>Contents</span>{report.sections.map(([title],i) => <a href={`#section-${i+1}`} key={title}>{String(i+1).padStart(2,"0")} {title}</a>)}</aside><div>{report.sections.map(([title,copy],i) => <section id={`section-${i+1}`} key={title}><span>{String(i+1).padStart(2,"0")}</span><h2>{title}</h2><p>{copy}</p></section>)}</div></article>
    <section className="report-end"><BookOpen/><div><div className="eyebrow light">Continue the conversation</div><h2>Apply this thinking to your programme.</h2></div><Link className="button button-primary" href="/contact">Talk to our team <ArrowRight className="arrow-up"/></Link></section>
    <footer className="detail-footer"><Link href="/insights"><ArrowLeft/> Back to reports</Link><span>© 2026 X-Social Force Consulting & Analytics</span></footer>
  </main>;
}
