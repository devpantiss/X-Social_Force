import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://xsocialforce.com"),
  title: {
    default: "X-Social Force Consulting & Analytics",
    template: "%s | X-Social Force",
  },
  description:
    "Consulting and spatial intelligence for sustainable, evidence-led development in India.",
  icons: { icon: "/favicon.svg" },
  openGraph: {
    title: "X-Social Force Consulting & Analytics",
    description: "Data that drives development.",
    type: "website",
    locale: "en_IN",
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "Data that drives development — X-Social Force" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "X-Social Force Consulting & Analytics",
    description: "Data that drives development.",
    images: ["/og.png"],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to main content</a>
        {children}
      </body>
    </html>
  );
}
