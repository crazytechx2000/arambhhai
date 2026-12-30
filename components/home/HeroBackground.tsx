"use client";

import { motion } from "framer-motion";
import { useTheme } from "@/app/theme-provider";

export function HeroBackground() {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Architectural grid with smooth radial fade */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: isDark
            ? "linear-gradient(to right, rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.045) 1px, transparent 1px)"
            : "linear-gradient(to right, rgba(0,114,255,0.055) 1px, transparent 1px), linear-gradient(to bottom, rgba(0,114,255,0.055) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
          maskImage:
            "radial-gradient(ellipse 85% 80% at 68% 45%, black 25%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 80% at 68% 45%, black 25%, transparent 100%)",
        }}
      />

      {/* Flowing abstract gradient ribbons & layered glassmorphic prism geometry */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1440 720"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="heroWaveA" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00c6ff" stopOpacity={isDark ? "0.28" : "0.20"} />
            <stop offset="50%" stopColor="#0072ff" stopOpacity={isDark ? "0.18" : "0.13"} />
            <stop offset="100%" stopColor="#4f46e5" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="heroWaveB" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4f46e5" stopOpacity={isDark ? "0.30" : "0.18"} />
            <stop offset="55%" stopColor="#0ea5e9" stopOpacity={isDark ? "0.16" : "0.10"} />
            <stop offset="100%" stopColor="#0072ff" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="heroStrokeA" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#0072ff" stopOpacity="0" />
            <stop offset="45%" stopColor="#00c6ff" stopOpacity={isDark ? "0.55" : "0.42"} />
            <stop offset="100%" stopColor="#4f46e5" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="heroGlassStroke" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#00c6ff" stopOpacity={isDark ? "0.45" : "0.32"} />
            <stop offset="100%" stopColor="#4f46e5" stopOpacity={isDark ? "0.18" : "0.12"} />
          </linearGradient>
        </defs>

        {/* Layered flowing ribbons */}
        <path
          d="M480 -40 C740 130, 860 360, 1480 190 L1480 -40 Z"
          fill="url(#heroWaveA)"
        />
        <path
          d="M400 760 C720 510, 990 400, 1480 550 L1480 760 Z"
          fill="url(#heroWaveB)"
        />

        {/* Crisp curved vector contours */}
        <path
          d="M500 690 C760 450, 1010 320, 1460 110"
          fill="none"
          stroke="url(#heroStrokeA)"
          strokeWidth="1.6"
        />
        <path
          d="M580 725 C820 490, 1070 375, 1460 195"
          fill="none"
          stroke="url(#heroStrokeA)"
          strokeWidth="1.25"
        />
        <path
          d="M670 745 C900 535, 1130 435, 1460 285"
          fill="none"
          stroke="url(#heroStrokeA)"
          strokeWidth="1"
        />

        {/* Layered floating glassmorphic frames on the right */}
        <motion.g
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
        >
          {/* Back depth frame */}
          <g transform="translate(1150 370) rotate(-8)">
            <rect
              x="-140"
              y="-95"
              width="280"
              height="190"
              rx="26"
              fill={isDark ? "rgba(79,70,229,0.08)" : "rgba(79,70,229,0.06)"}
              stroke="url(#heroGlassStroke)"
              strokeWidth="1"
            />
          </g>

          {/* Front primary glass frame */}
          <g transform="translate(1065 305) rotate(-14)">
            <rect
              x="-145"
              y="-100"
              width="290"
              height="200"
              rx="26"
              fill={isDark ? "rgba(11,15,25,0.45)" : "rgba(255,255,255,0.58)"}
              stroke="url(#heroGlassStroke)"
              strokeWidth="1.4"
            />
            {/* Minimal abstract UI bar hints inside glass frame */}
            <rect
              x="-110"
              y="-64"
              width="76"
              height="10"
              rx="5"
              fill={isDark ? "rgba(56,189,248,0.32)" : "rgba(0,114,255,0.22)"}
            />
            <rect
              x="-110"
              y="-38"
              width="190"
              height="14"
              rx="7"
              fill={isDark ? "rgba(255,255,255,0.14)" : "rgba(15,17,23,0.10)"}
            />
            <rect
              x="-110"
              y="-14"
              width="135"
              height="10"
              rx="5"
              fill={isDark ? "rgba(255,255,255,0.08)" : "rgba(15,17,23,0.06)"}
            />
            <rect
              x="-110"
              y="20"
              width="98"
              height="46"
              rx="12"
              fill={isDark ? "rgba(0,198,255,0.10)" : "rgba(0,114,255,0.08)"}
              stroke={isDark ? "rgba(56,189,248,0.22)" : "rgba(0,114,255,0.15)"}
              strokeWidth="1"
            />
            <rect
              x="2"
              y="20"
              width="98"
              height="46"
              rx="12"
              fill={isDark ? "rgba(129,140,248,0.10)" : "rgba(79,70,229,0.07)"}
              stroke={isDark ? "rgba(129,140,248,0.22)" : "rgba(79,70,229,0.14)"}
              strokeWidth="1"
            />
          </g>
        </motion.g>
      </svg>
    </div>
  );
}
