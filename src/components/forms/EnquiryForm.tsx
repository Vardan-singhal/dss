"use client";

import { useState, type FormEvent } from "react";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { categoryOptions, validateEnquiry, type EnquiryErrors, type EnquiryType } from "@/lib/enquiry";
import { buttonClass } from "../ui/ButtonLink";

type Props = {
  id: string;
  enquiryType: EnquiryType;
  title: string;
  description: string;
  defaultCategory?: string;
  defaultModel?: string;
  shape?: "leaf" | "flip";
};

type Values = {
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  productCategory: string;
  productModel: string;
  quantity: string;
  requirement: string;
};

const fieldClass = (invalid: boolean) =>
  `h-12 w-full rounded-full border bg-white px-5 text-[14.5px] text-navy placeholder:text-mute/70 transition-all focus:outline-none focus:ring-2 ${
    invalid
      ? "border-navy ring-2 ring-royal/25 focus:border-royal focus:ring-cyan/40"
      : "border-line focus:border-royal focus:ring-cyan/35"
  }`;

function Field({
  id,
  label,
  required = true,
  error,
  hint,
  children,
  className = "",
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label htmlFor={id} className="pl-3 text-[13.5px] font-semibold text-navy">
        {label} {required && <span className="text-ocean" aria-hidden="true">*</span>}
      </label>
      {children}
      {hint && !error && (
        <p id={`${id}-hint`} className="pl-3 text-[12px] text-mute">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="inline-flex items-center gap-1.5 pl-3 text-[12.5px] font-semibold text-royal">
          <AlertCircle className="size-3.5 shrink-0" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  );
}

export function EnquiryForm({
  id,
  enquiryType,
  title,
  description,
  defaultCategory = "",
  defaultModel = "",
  shape = "leaf",
}: Props) {
  const initial: Values = {
    fullName: "",
    companyName: "",
    email: "",
    phone: "",
    productCategory: defaultCategory,
    productModel: defaultModel,
    quantity: "",
    requirement: "",
  };

  const [values, setValues] = useState<Values>(initial);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [message, setMessage] = useState("");
  const [reference, setReference] = useState("");

  const update = (key: keyof Values) => (event: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [key]: event.target.value }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validateEnquiry({ ...values, enquiryType });
    if (Object.keys(result.errors).length > 0) {
      setErrors(result.errors);
      setStatus("error");
      setMessage("Please review and complete the highlighted fields below.");
      const firstKey = Object.keys(result.errors)[0];
      document.getElementById(`${id}-${firstKey}`)?.focus();
      return;
    }

    setStatus("submitting");
    setMessage("");
    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, enquiryType }),
      });
      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        message?: string;
        reference?: string;
        errors?: EnquiryErrors;
      };
      if (!response.ok || !data.ok) {
        setErrors(data.errors ?? {});
        setStatus("error");
        setMessage(data.message ?? "Your enquiry could not be saved. Please try again.");
        return;
      }
      setStatus("success");
      setReference(data.reference ?? "");
      setMessage("Thank you. Your enquiry has been saved for review by the DSS team.");
      setValues(initial);
      setErrors({});
    } catch {
      setStatus("error");
      setMessage("Network error. Your enquiry was not sent. Please check your connection or call us directly.");
    }
  };

  const describedBy = (key: keyof Values, hint?: string) => {
    const parts = [];
    if (errors[key]) parts.push(`${id}-${key}-error`);
    if (hint && !errors[key]) parts.push(`${id}-${key}-hint`);
    return parts.length ? parts.join(" ") : undefined;
  };

  return (
    <form
      id={id}
      onSubmit={onSubmit}
      noValidate
      aria-labelledby={`${id}-title`}
      className={`scroll-mt-32 border border-ocean/15 bg-mist/80 p-7 sm:p-10 lg:p-12 ${
        shape === "leaf" ? "shape-leaf-md" : "shape-leaf-md-flip"
      }`}
    >
      <span className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-1 font-mono text-[11px] uppercase tracking-[0.14em] text-royal">
        <span className="size-1.5 rounded-full bg-cyan" aria-hidden="true" />
        {enquiryType === "product" ? "Model Quotation" : "Corporate & OEM"}
      </span>
      <h2 id={`${id}-title`} className="mt-4 text-h3">
        {title}
      </h2>
      <p className="mt-2.5 max-w-xl text-[15px] text-body">{description}</p>

      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        <Field id={`${id}-fullName`} label="Full name" error={errors.fullName}>
          <input
            id={`${id}-fullName`}
            name="fullName"
            autoComplete="name"
            placeholder="Your full name"
            value={values.fullName}
            onChange={update("fullName")}
            aria-invalid={!!errors.fullName}
            aria-describedby={describedBy("fullName")}
            className={fieldClass(!!errors.fullName)}
          />
        </Field>
        <Field id={`${id}-companyName`} label="Company name" error={errors.companyName}>
          <input
            id={`${id}-companyName`}
            name="companyName"
            autoComplete="organization"
            placeholder="Organisation / firm"
            value={values.companyName}
            onChange={update("companyName")}
            aria-invalid={!!errors.companyName}
            aria-describedby={describedBy("companyName")}
            className={fieldClass(!!errors.companyName)}
          />
        </Field>
        <Field id={`${id}-email`} label="Email address" error={errors.email}>
          <input
            id={`${id}-email`}
            name="email"
            type="email"
            inputMode="email"
            autoComplete="email"
            placeholder="name@company.com"
            value={values.email}
            onChange={update("email")}
            aria-invalid={!!errors.email}
            aria-describedby={describedBy("email")}
            className={fieldClass(!!errors.email)}
          />
        </Field>
        <Field
          id={`${id}-phone`}
          label="Phone number"
          error={errors.phone}
          hint="Include country code for international enquiries."
        >
          <input
            id={`${id}-phone`}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+91 ..."
            value={values.phone}
            onChange={update("phone")}
            aria-invalid={!!errors.phone}
            aria-describedby={describedBy("phone", "hint")}
            className={fieldClass(!!errors.phone)}
          />
        </Field>
        <Field id={`${id}-productCategory`} label="Product category" error={errors.productCategory}>
          <select
            id={`${id}-productCategory`}
            name="productCategory"
            value={values.productCategory}
            onChange={update("productCategory")}
            aria-invalid={!!errors.productCategory}
            aria-describedby={describedBy("productCategory")}
            className={fieldClass(!!errors.productCategory)}
          >
            <option value="">Select a category</option>
            {categoryOptions.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </Field>
        <Field
          id={`${id}-productModel`}
          label="Product model"
          required={false}
          error={errors.productModel}
          hint="Optional if exploring a category."
        >
          <input
            id={`${id}-productModel`}
            name="productModel"
            placeholder="e.g. SL-511 or GM Series"
            value={values.productModel}
            onChange={update("productModel")}
            aria-invalid={!!errors.productModel}
            aria-describedby={describedBy("productModel", "hint")}
            className={fieldClass(!!errors.productModel)}
          />
        </Field>
        <Field
          id={`${id}-quantity`}
          label="Required quantity"
          error={errors.quantity}
          hint="Approximate unit volume is fine."
          className="sm:col-span-2"
        >
          <input
            id={`${id}-quantity`}
            name="quantity"
            placeholder="e.g. 250 units"
            value={values.quantity}
            onChange={update("quantity")}
            aria-invalid={!!errors.quantity}
            aria-describedby={describedBy("quantity", "hint")}
            className={fieldClass(!!errors.quantity)}
          />
        </Field>
        <Field id={`${id}-requirement`} label="Requirement description" error={errors.requirement} className="sm:col-span-2">
          <textarea
            id={`${id}-requirement`}
            name="requirement"
            rows={4}
            placeholder="Share application details, series preferences, timelines or drawing references..."
            value={values.requirement}
            onChange={update("requirement")}
            aria-invalid={!!errors.requirement}
            aria-describedby={describedBy("requirement")}
            className={`w-full rounded-[28px] border bg-white px-5 py-4 text-[14.5px] text-navy placeholder:text-mute/70 transition-all focus:outline-none focus:ring-2 ${
              errors.requirement
                ? "border-navy ring-2 ring-royal/25 focus:border-royal focus:ring-cyan/40"
                : "border-line focus:border-royal focus:ring-cyan/35"
            }`}
          />
        </Field>
      </div>

      <div className="mt-8 flex flex-col gap-5">
        <div>
          <button type="submit" disabled={status === "submitting"} className={buttonClass({ variant: "gradient" })}>
            {status === "submitting" && <Loader2 className="size-4 animate-spin" aria-hidden="true" />}
            {status === "submitting" ? "Sending enquiry..." : "Submit enquiry"}
          </button>
        </div>

        <div role="status" aria-live="polite">
          {message && (
            <div
              className={`flex items-start gap-3 rounded-[26px] border px-5 py-4 text-[14.5px] ${
                status === "success"
                  ? "border-cyan/50 bg-white text-navy shadow-[0_16px_32px_-20px_rgba(0,185,237,0.5)]"
                  : "border-royal/40 bg-haze/75 text-navy"
              }`}
            >
              {status === "success" ? (
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-ocean" aria-hidden="true" />
              ) : (
                <AlertCircle className="mt-0.5 size-5 shrink-0 text-royal" aria-hidden="true" />
              )}
              <div>
                <p className="font-medium">{message}</p>
                {status === "success" && reference && (
                  <p className="mt-1 font-mono text-[12px] uppercase tracking-[0.12em] text-royal">
                    Reference · {reference}
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </form>
  );
}
