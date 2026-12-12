import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Darshan Singh Auto Pvt. Ltd. handles information submitted through its enquiry forms.",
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
            Enquiries submitted through the DSS website are used solely to respond to your business or product
            requirement. Details provided—including name, company, email address, phone number and requirement
            description—are stored securely in our enquiry database.
          </p>
          <p>
            We do not sell or share enquiry data with third-party marketers. To request a correction or deletion of
            your details, please contact Darshan Singh Auto Pvt. Ltd. using the details listed on our Contact page.
          </p>
          <p className="rounded-full bg-white px-5 py-3 text-[13px] text-mute">
            Working summary — full legal privacy policy text is subject to confirmation by DSS management.
          </p>
        </div>
      </Reveal>
    </section>
  );
}
