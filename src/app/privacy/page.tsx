import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Information about the DSS website enquiry previews and contact options.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <section className="container-dss section-space">
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]} />
      <Reveal className="shape-leaf-md mt-10 max-w-3xl bg-mist/85 p-8 sm:p-12 lg:p-16">
        <h1>Privacy Policy</h1>
        <div className="mt-8 space-y-5 text-lead">
          <p>
            The enquiry forms on this website are interactive previews. Information entered into them stays in
            the current page and is not submitted to DSS or saved by the website. Refreshing or leaving the page
            clears the form.
          </p>
          <p>
            To discuss a business or product requirement, call DSS using the number on our Contact page.
            The embedded Google Map is provided by Google and is subject to its privacy policy.
          </p>
          <p className="rounded-full bg-white px-5 py-3 text-[13px] text-mute">
            Working summary — full legal privacy policy text is subject to confirmation by DSS management.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
