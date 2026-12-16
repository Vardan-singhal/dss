import type { Metadata } from "next";
import { BlogSection } from "@/components/home/BlogSection";

export const metadata: Metadata = {
  title: "Knowledge & Insights",
  description: "Explore DSS insights on LED fixture manufacturing, enclosure design and solar street lighting.",
  alternates: { canonical: "/insights" },
};

export default function InsightsPage() {
  return <BlogSection archive />;
}
