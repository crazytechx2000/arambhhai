"use client";

import { MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/config";

export function WhatsAppButton() {
  return (
    <a
      href={siteConfig.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Enquire on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-[14px] font-semibold text-white shadow-[0_12px_30px_-8px_rgba(37,211,102,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1ebe5d] active:scale-95"
    >
      <MessageCircle size={20} className="shrink-0" />
      <span className="hidden sm:inline">WhatsApp Enquiry</span>
    </a>
  );
}
