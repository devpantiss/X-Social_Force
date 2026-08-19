import Image from "next/image";
import Link from "next/link";

export function BrandLogo({ light = false }: { light?: boolean }) {
  return (
    <Link
      className={`brand ${light ? "brand-light" : ""}`}
      href="/"
      aria-label="X-Social Force Consulting & Analytics home"
    >
      <span className="brand-logo-wrap" aria-hidden="true">
        <Image
          className="brand-logo brand-logo-on-light"
          src="/brand/x-social-force-logo-on-light.png"
          alt=""
          width={1272}
          height={235}
          sizes="(max-width: 560px) 176px, 230px"
        />
        <Image
          className="brand-logo brand-logo-on-dark"
          src="/brand/x-social-force-logo-on-dark.png"
          alt=""
          width={1272}
          height={235}
          sizes="(max-width: 560px) 176px, 230px"
          priority
        />
      </span>
    </Link>
  );
}
