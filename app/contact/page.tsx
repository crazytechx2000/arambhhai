import type { Metadata } from "next";
import { MessageCircle } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ContactForm } from "@/components/contact/ContactForm";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Contact — Get a Quote",
  description:
    "Tell ArambhHai about your static website or web application design project and get a clear quote.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <section className="relative bg-background py-14 sm:py-24">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(circle, rgba(0,114,255,0.14) 1px, transparent 1px)",
          backgroundSize: "28px 28px",
        }}
      />

      <Container className="relative max-w-3xl">
        <div className="rounded-[var(--radius-lg)] border border-border bg-surface/90 p-6 shadow-[0_20px_60px_-15px_rgba(0,0,0,0.08)] backdrop-blur sm:p-10">
          <div className="text-center">
            <h1 className="text-[28px] font-bold leading-[1.2] tracking-tight text-text sm:text-[36px]">
              Have an idea? Let&apos;s give it a strong beginning.
            </h1>
            <p className="mt-3 text-[16px] leading-relaxed text-text-muted sm:text-[17px]">
              Send an enquiry below or message us directly on WhatsApp or{" "}
              <a
                href={`mailto:${siteConfig.email}`}
                className="font-medium text-brand-primary hover:underline"
              >
                {siteConfig.email}
              </a>
              .
            </p>

            <div className="mt-6 flex justify-center">
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-[14px] font-semibold text-white shadow-[0_10px_24px_-8px_rgba(37,211,102,0.5)] transition-all hover:-translate-y-0.5 hover:bg-[#1ebe5d]"
              >
                <MessageCircle size={18} />
                Quick WhatsApp Enquiry (+91 89290 27729)
              </a>
            </div>
          </div>

          <div className="mt-10">
            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
