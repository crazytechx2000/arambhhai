"use client";

import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { HeroBackground } from "@/components/home/HeroBackground";
import { useTheme } from "@/app/theme-provider";

export function Hero() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <section
      className={
        isDark
          ? "relative isolate flex min-h-[580px] items-center overflow-hidden bg-surface-dark py-20 sm:min-h-[640px] sm:py-24 lg:min-h-[700px]"
          : "relative isolate flex min-h-[580px] items-center overflow-hidden bg-gradient-to-br from-white via-blue-50/40 to-indigo-50/50 py-20 sm:min-h-[640px] sm:py-24 lg:min-h-[700px]"
      }
    >
      <HeroBackground />

      <Container className="relative">
        <div className="max-w-xl">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="flex items-center gap-3"
          >
            <span className="h-px w-8 bg-brand-primary/70" />
            <span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-brand-primary">
              ArambhHai — Web Studio
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: "easeOut" }}
            className="mt-5 text-[34px] font-bold leading-[1.12] tracking-tight text-text sm:text-[48px] lg:text-[58px]"
          >
            A strong beginning for your digital presence.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: "easeOut" }}
            className="mt-5 text-[16px] leading-relaxed text-text-muted sm:text-[18px]"
          >
            Modern static websites, business &amp; personal portfolios, landing
            pages, website redesigns, and web app UI — built mobile-first.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease: "easeOut" }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <Button href="/contact" variant="accent" size="lg" className="w-full sm:w-auto">
              Let&apos;s Get Started
            </Button>
            <Button
              href="/#work"
              variant="secondary"
              size="lg"
              className="w-full sm:w-auto"
            >
              View Our Work <ArrowRight size={18} />
            </Button>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
