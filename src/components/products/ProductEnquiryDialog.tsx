"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import type { Product } from "@/lib/products";
import { EnquiryForm } from "../forms/EnquiryForm";

const formId = "catalogue-product-enquiry";

export function ProductEnquiryDialog({ product, onClose }: { product: Product; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (dialog && !dialog.open) dialog.showModal();
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={`${formId}-title`}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      className="fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-[42rem] overflow-hidden rounded-[24px] border border-line bg-mist p-0 shadow-2xl backdrop:bg-deep/60 backdrop:backdrop-blur-sm"
    >
      <button
        type="button"
        aria-label="Close enquiry form"
        onClick={() => dialogRef.current?.close()}
        className="absolute top-3 right-3 z-10 inline-flex size-10 items-center justify-center rounded-full border border-line bg-white text-navy shadow-sm hover:bg-haze focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-royal"
      >
        <X className="size-5" aria-hidden="true" />
      </button>
      <div className="max-h-[calc(100dvh-2rem-2px)] overflow-y-auto overscroll-contain">
        <EnquiryForm
          id={formId}
          enquiryType="product"
          title={`Enquire about ${product.title}`}
          description="Enter your contact details, quantity and requirements to preview this enquiry."
          defaultCategory={product.category}
          defaultModel={product.model}
          compact
        />
      </div>
    </dialog>
  );
}
