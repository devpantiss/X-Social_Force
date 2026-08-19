import Link from "next/link";

export function BrandLogo({ light = false }: { light?: boolean }) {
  return (
    <Link
      className={`brand ${light ? "brand-light" : ""}`}
      href="/"
      aria-label="X-Social Force Consulting & Analytics home"
    >
      <span className="brand-logo-wrap" aria-hidden="true">
        <span className="brand-logo brand-logo-on-light" />
        <span className="brand-logo brand-logo-on-dark" />
      </span>
    </Link>
  );
}
