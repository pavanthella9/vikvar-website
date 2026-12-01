import type { Metadata } from "next";
import { ServicePageTemplate } from "@/components/services/service-page-template";
import { servicePages } from "@/components/services/service-data";
import "@/app/service-pages.css";

export const metadata: Metadata = {
 openGraph: { title: "Offshore Development | Vikvar Technologies", description: "Offshore and distributed engineering teams supported by clear governance, communication, and delivery ownership.", url: "/services/offshore-development", type: "website" },
 twitter: { card: "summary_large_image", title: "Offshore Development | Vikvar Technologies", description: "Offshore and distributed engineering teams supported by clear governance, communication, and delivery ownership." },
  title: "Offshore Development",
  description:
    "Offshore and distributed engineering teams supported by clear governance, communication, and delivery ownership.",
  alternates: { canonical: "/services/offshore-development" },
};

export default function Page() {
  return <ServicePageTemplate data={servicePages["offshore-development"]} />;
}
