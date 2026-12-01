import type { Metadata } from "next";
import { ServicePageTemplate } from "@/components/services/service-page-template";
import { servicePages } from "@/components/services/service-data";
import "@/app/service-pages.css";

export const metadata: Metadata = {
 openGraph: { title: "IT Recruiting | Vikvar Technologies", description: "Technology recruiting services for specialized roles across software engineering, cloud, DevOps, SAP, QA, cybersecurity, data, and mobile.", url: "/services/it-recruiting", type: "website" },
 twitter: { card: "summary_large_image", title: "IT Recruiting | Vikvar Technologies", description: "Technology recruiting services for specialized roles across software engineering, cloud, DevOps, SAP, QA, cybersecurity, data, and mobile." },
  title: "IT Recruiting",
  description:
    "Technology recruiting services for specialized roles across software engineering, cloud, DevOps, SAP, QA, cybersecurity, data, and mobile.",
  alternates: { canonical: "/services/it-recruiting" },
};

export default function Page() {
  return <ServicePageTemplate data={servicePages["it-recruiting"]} />;
}
