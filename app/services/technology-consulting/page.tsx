import type { Metadata } from "next";
import { ServicePageTemplate } from "@/components/services/service-page-template";
import { servicePages } from "@/components/services/service-data";
import "@/app/service-pages.css";

export const metadata: Metadata = {
 openGraph: { title: "Technology Consulting | Vikvar Technologies", description: "Practical technology consulting for architecture, modernization, transformation planning, operating models, and delivery improvement.", url: "/services/technology-consulting", type: "website" },
 twitter: { card: "summary_large_image", title: "Technology Consulting | Vikvar Technologies", description: "Practical technology consulting for architecture, modernization, transformation planning, operating models, and delivery improvement." },
  title: "Technology Consulting",
  description:
    "Practical technology consulting for architecture, modernization, transformation planning, operating models, and delivery improvement.",
  alternates: { canonical: "/services/technology-consulting" },
};

export default function Page() {
  return <ServicePageTemplate data={servicePages["technology-consulting"]} />;
}
