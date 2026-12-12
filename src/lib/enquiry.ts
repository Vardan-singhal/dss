import { categories } from "./products";

export const categoryOptions = [
  ...categories.map((c) => ({ value: c.slug, label: c.name })),
  { value: "multiple", label: "Multiple categories / not sure" },
];

export type EnquiryType = "business" | "product";

export type EnquiryValues = {
  enquiryType: EnquiryType;
  fullName: string;
  companyName: string;
  email: string;
  phone: string;
  productCategory: string;
  productModel: string;
  quantity: string;
  requirement: string;
};

export type EnquiryField = Exclude<keyof EnquiryValues, "enquiryType">;
export type EnquiryErrors = Partial<Record<EnquiryField, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_PATTERN = /^\+?[0-9\s()-]{7,20}$/;

// Shared by the browser form (inline errors) and the API route (server-side enforcement).
export function validateEnquiry(input: unknown): { values: EnquiryValues; errors: EnquiryErrors } {
  const raw = (typeof input === "object" && input !== null ? input : {}) as Record<string, unknown>;
  const read = (key: string) => (typeof raw[key] === "string" ? (raw[key] as string).trim() : "");

  const values: EnquiryValues = {
    enquiryType: read("enquiryType") === "product" ? "product" : "business",
    fullName: read("fullName"),
    companyName: read("companyName"),
    email: read("email"),
    phone: read("phone"),
    productCategory: read("productCategory"),
    productModel: read("productModel"),
    quantity: read("quantity"),
    requirement: read("requirement"),
  };

  const errors: EnquiryErrors = {};

  if (values.fullName.length < 2) errors.fullName = "Enter your full name (at least 2 characters).";
  else if (values.fullName.length > 120) errors.fullName = "Name must be 120 characters or fewer.";

  if (values.companyName.length < 2) errors.companyName = "Enter your company name.";
  else if (values.companyName.length > 160) errors.companyName = "Company name must be 160 characters or fewer.";

  if (!EMAIL_PATTERN.test(values.email) || values.email.length > 254)
    errors.email = "Enter a valid email address, for example name@company.com.";

  if (!PHONE_PATTERN.test(values.phone) || values.phone.replace(/\D/g, "").length < 7)
    errors.phone = "Enter a valid phone number. Include the country code for international numbers.";

  if (!categoryOptions.some((o) => o.value === values.productCategory))
    errors.productCategory = "Select a product category.";

  if (values.productModel.length > 80) errors.productModel = "Model number must be 80 characters or fewer.";

  if (!values.quantity) errors.quantity = "Enter the required quantity, for example 200 units.";
  else if (values.quantity.length > 60) errors.quantity = "Quantity must be 60 characters or fewer.";

  if (values.requirement.length < 10) errors.requirement = "Describe your requirement in at least 10 characters.";
  else if (values.requirement.length > 2000) errors.requirement = "Requirement must be 2000 characters or fewer.";

  return { values, errors };
}
