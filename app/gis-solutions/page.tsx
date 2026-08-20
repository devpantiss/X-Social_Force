import type { Metadata } from "next";
import { GisFuturisticPage } from "../components/GisFuturisticPage";

export const metadata: Metadata = {
  title: "GIS Solutions",
  description:
    "Futuristic spatial intelligence, GIS mapping, remote sensing and decision systems from X-Social Force.",
};

export default function GisSolutionsPage() {
  return <GisFuturisticPage />;
}
