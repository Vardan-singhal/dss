import { NextResponse } from "next/server";
import { db } from "@/db";
import { enquiries } from "@/db/schema";
import { validateEnquiry } from "@/lib/enquiry";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request body." }, { status: 400 });
  }

  const { values, errors } = validateEnquiry(body);
  if (Object.keys(errors).length > 0) {
    return NextResponse.json(
      { ok: false, message: "Please correct the highlighted fields.", errors },
      { status: 400 },
    );
  }

  try {
    const [row] = await db
      .insert(enquiries)
      .values({
        enquiryType: values.enquiryType,
        fullName: values.fullName,
        companyName: values.companyName,
        email: values.email,
        phone: values.phone,
        productCategory: values.productCategory,
        productModel: values.productModel || null,
        quantity: values.quantity,
        requirement: values.requirement,
      })
      .returning({ id: enquiries.id });

    return NextResponse.json({ ok: true, reference: `DSS-${row.id}` }, { status: 201 });
  } catch (error) {
    console.error("Enquiry could not be saved", error);
    return NextResponse.json(
      { ok: false, message: "We could not save your enquiry. Please try again or call us directly." },
      { status: 500 },
    );
  }
}
