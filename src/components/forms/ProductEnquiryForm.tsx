"use client";

import { useSearchParams } from "next/navigation";
import { categories, products } from "@/lib/products";
import { EnquiryForm } from "./EnquiryForm";

export function ProductEnquiryForm({ compact = false }: { compact?: boolean }) {
  const searchParams = useSearchParams();
  const category = searchParams.get("category") ?? "";
  const model = searchParams.get("model") ?? "";
  const validCategory = categories.some((item) => item.slug === category) ? category : "";
  const product = products.find((item) => item.category === validCategory && (item.slug === model || item.model === model));
  const validModel = product?.model ?? "";

  return (
    <EnquiryForm
      key={`${validCategory}:${validModel}`}
      id="contact-product-enquiry-form"
      enquiryType="product"
      title="Product enquiry"
      description="Preview a product enquiry with your preferred category, model and quantity. Call DSS to discuss your requirements."
      defaultCategory={validCategory}
      defaultModel={validModel}
      shape="flip"
      compact={compact}
      hidePreviewNotice
    />
  );
}
