"use client";

import { Suspense, useSyncExternalStore } from "react";
import { buttonClass } from "../ui/ButtonLink";
import { EnquiryForm } from "./EnquiryForm";
import { ProductEnquiryForm } from "./ProductEnquiryForm";

const options = [
  { anchor: "business-enquiry", formId: "contact-business-enquiry-form", label: "Business Enquiry" },
  { anchor: "product-enquiry", formId: "contact-product-enquiry-form", label: "Product Enquiry" },
] as const;

function subscribeToLocation(onChange: () => void) {
  const navigation = (window as Window & { navigation?: EventTarget }).navigation;
  window.addEventListener("hashchange", onChange);
  window.addEventListener("popstate", onChange);
  navigation?.addEventListener("currententrychange", onChange);

  return () => {
    window.removeEventListener("hashchange", onChange);
    window.removeEventListener("popstate", onChange);
    navigation?.removeEventListener("currententrychange", onChange);
  };
}

export function ContactEnquiryForms() {
  const productSelected = useSyncExternalStore(
    subscribeToLocation,
    () => window.location.hash === "#product-enquiry",
    () => false,
  );
  const selectedAnchor = productSelected ? "product-enquiry" : "business-enquiry";

  return (
    <div className="min-w-0 overflow-hidden rounded-[26px] border border-line bg-mist sm:rounded-[34px]">
      <nav aria-label="Enquiry type" className="flex flex-wrap gap-2.5 border-b border-line bg-white/80 p-4 sm:px-7">
        {options.map(({ anchor, formId, label }) => (
          <a
            key={anchor}
            id={anchor}
            href={`#${anchor}`}
            aria-controls={formId}
            aria-current={selectedAnchor === anchor ? "location" : undefined}
            className={buttonClass({ size: "sm", variant: selectedAnchor === anchor ? "primary" : "secondary" })}
          >
            {label}
          </a>
        ))}
      </nav>
      <div hidden={productSelected}>
        <EnquiryForm
          id="contact-business-enquiry-form"
          enquiryType="business"
          title="Business enquiry"
          description="Outline your OEM, distributor or project requirements."
          compact
          hidePreviewNotice
        />
      </div>
      <div hidden={!productSelected}>
        <Suspense fallback={<p className="bg-mist p-6 text-body">Loading product enquiry preview…</p>}>
          <ProductEnquiryForm compact />
        </Suspense>
      </div>
    </div>
  );
}
