import type { Metadata } from "next";
import { ServicePageTemplate } from "@/components/services/service-page-template";
import { servicePages } from "@/components/services/service-data";
import "@/app/service-pages.css";

export const metadata: Metadata = {
 openGraph: { title: "Staff Augmentation | Vikvar Technologies", description: "Flexible technology staff augmentation for individual specialists and coordinated delivery teams.", url: "/services/staff-augmentation", type: "website" },
 twitter: { card: "summary_large_image", title: "Staff Augmentation | Vikvar Technologies", description: "Flexible technology staff augmentation for individual specialists and coordinated delivery teams." },
  title: "Staff Augmentation",
  description:
    "Flexible technology staff augmentation for individual specialists and coordinated delivery teams.",
  alternates: { canonical: "/services/staff-augmentation" },
};

export default function Page() {
  return <ServicePageTemplate data={servicePages["staff-augmentation"]} />;
}
