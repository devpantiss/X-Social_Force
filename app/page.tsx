import type { Metadata } from "next";
import { HomePage } from "./components/HomePage";

export const metadata: Metadata = {
  title: "X-Social Force | Data-Driven Development Consulting",
  description:
    "Evidence-led surveys, GIS intelligence, analytics and development planning for governments, mining companies and CSR organisations.",
};

export default function Home() {
  return <HomePage />;
}
