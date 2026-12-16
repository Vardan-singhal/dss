"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle2, MailOpen } from "lucide-react";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function FooterNewsletter() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "error" | "success">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmed = email.trim();

    if (!EMAIL_PATTERN.test(trimmed)) {
      setStatus("error");
      setFeedback("Please enter a valid email address.");
      return;
    }

    setStatus("success");
    setFeedback("Thanks for subscribing! Preview mode — no email address is stored.");
    setEmail("");
  };

  return (
    <div className="min-w-0 flex-1">
      <div className="flex flex-col gap-3.5 rounded-[24px] border border-white/18 bg-white/[0.03] px-4 py-3 backdrop-blur-sm sm:px-5 lg:flex-row lg:items-center lg:justify-between lg:rounded-full lg:py-2">
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-3.5">
          <div className="flex shrink-0 items-center gap-2.5">
            <MailOpen className="size-[18px] shrink-0 text-[#00c4ff]" aria-hidden="true" />
            <span className="whitespace-nowrap font-display text-[14.5px] font-bold text-white">Stay Updated</span>
          </div>

          <span className="hidden h-6 w-px shrink-0 bg-white/15 sm:block" aria-hidden="true" />

          <p className="max-w-[215px] text-[12px] leading-[1.4] text-white/75">
            Subscribe to get product updates, new launches and company news.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex w-full items-center rounded-full border border-white/18 bg-[#06094e]/85 p-1 pl-3.5 transition-colors focus-within:border-[#00c4ff]/65 lg:max-w-[335px] xl:max-w-[355px]"
        >
          <label htmlFor="footer-newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="footer-newsletter-email"
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status !== "idle") {
                setStatus("idle");
                setFeedback("");
              }
            }}
            placeholder="Enter your email address"
            className="min-w-0 flex-1 bg-transparent pr-2 text-[12.5px] text-white placeholder:text-white/55 focus:outline-none sm:text-[13px]"
          />
          <button
            type="submit"
            className="group inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-gradient-to-r from-[#0952d6] via-[#0090e3] to-[#12d0ff] px-4 py-2 text-[12.5px] font-semibold text-white shadow-[0_4px_18px_rgba(0,185,237,0.35)] transition-all duration-200 hover:brightness-110 sm:px-4.5 sm:text-[13px]"
          >
            <span>Subscribe</span>
            <ArrowRight className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
          </button>
        </form>
      </div>

      {status !== "idle" && (
        <p
          role="status"
          className={`mt-2 flex items-center gap-1.5 pl-4 text-[12px] ${
            status === "success" ? "text-[#25d3ff]" : "text-amber-300"
          }`}
        >
          {status === "success" && <CheckCircle2 className="size-3.5 shrink-0" aria-hidden="true" />}
          <span>{feedback}</span>
        </p>
      )}
    </div>
  );
}
