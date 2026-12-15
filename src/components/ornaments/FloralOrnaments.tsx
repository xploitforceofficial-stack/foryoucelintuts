"use client";

import React from "react";

interface CornerProps {
  position: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  className?: string;
}

/**
 * Planned botanical corner cluster: layered rose, peony, eucalyptus leaves,
 * baby's breath sprigs, and champagne gold line-art.
 */
export function FloralCorner({ position, className = "" }: CornerProps) {
  const transforms: Record<CornerProps["position"], string> = {
    "top-left": "rotate(0deg)",
    "top-right": "scaleX(-1)",
    "bottom-left": "scaleY(-1)",
    "bottom-right": "scale(-1, -1)",
  };

  return (
    <svg
      viewBox="0 0 220 220"
      fill="none"
      aria-hidden="true"
      style={{ transform: transforms[position] }}
      className={`pointer-events-none select-none ${className}`}
    >
      {/* Champagne gold botanical stems */}
      <path
        d="M14 195 C 18 130, 32 76, 86 38 C 122 14, 165 14, 202 18"
        stroke="#B99A68"
        strokeWidth="1.15"
        strokeOpacity="0.65"
      />
      <path
        d="M22 156 C 46 122, 74 96, 118 82"
        stroke="#B99A68"
        strokeWidth="0.9"
        strokeOpacity="0.45"
      />
      <path
        d="M66 26 C 92 48, 122 52, 160 44"
        stroke="#B99A68"
        strokeWidth="0.9"
        strokeOpacity="0.45"
      />

      {/* Soft sage / champagne leaves */}
      <path
        d="M36 130 C 18 118, 16 96, 36 88 C 46 104, 46 120, 36 130 Z"
        fill="#E8D5B5"
        fillOpacity="0.45"
        stroke="#B99A68"
        strokeWidth="0.8"
      />
      <path
        d="M95 44 C 102 22, 126 20, 134 38 C 118 48, 106 48, 95 44 Z"
        fill="#E8D5B5"
        fillOpacity="0.45"
        stroke="#B99A68"
        strokeWidth="0.8"
      />
      <path
        d="M72 86 C 88 70, 110 74, 114 90 C 98 98, 82 96, 72 86 Z"
        fill="#D9A0A7"
        fillOpacity="0.2"
        stroke="#B99A68"
        strokeWidth="0.75"
      />

      {/* Primary Rose */}
      <g transform="translate(52, 52)">
        <circle cx="0" cy="0" r="26" fill="#F4DCE1" fillOpacity="0.75" />
        <path
          d="M-20 -4 C-22 -20, 0 -28, 16 -16 C28 -4, 22 18, 4 22 C-12 26, -24 14, -20 -4 Z"
          fill="#D9A0A7"
          fillOpacity="0.55"
          stroke="#814C5A"
          strokeOpacity="0.35"
          strokeWidth="0.9"
        />
        <path
          d="M-12 -6 C-12 -16, 4 -18, 12 -8 C16 2, 8 14, -4 12 C-12 10, -14 2, -12 -6 Z"
          fill="#E8B8BE"
          stroke="#814C5A"
          strokeOpacity="0.45"
          strokeWidth="0.85"
        />
        <path
          d="M-5 -2 C-5 -8, 4 -8, 6 -2 C7 4, 1 7, -3 4 C-6 2, -6 0, -5 -2 Z"
          fill="#814C5A"
          fillOpacity="0.55"
        />
      </g>

      {/* Secondary Ivory Peony */}
      <g transform="translate(104, 34)">
        <circle cx="0" cy="0" r="17" fill="#FFFFFF" fillOpacity="0.9" stroke="#E8D5B5" strokeWidth="1" />
        <path
          d="M-11 -3 C-10 -12, 4 -14, 10 -6 C14 2, 6 12, -4 10 C-10 8, -12 2, -11 -3 Z"
          fill="#F4DCE1"
          fillOpacity="0.6"
          stroke="#B99A68"
          strokeOpacity="0.5"
          strokeWidth="0.75"
        />
        <circle cx="0" cy="0" r="3.5" fill="#B99A68" fillOpacity="0.6" />
      </g>

      {/* Dusty Rose Bud */}
      <g transform="translate(28, 104)">
        <ellipse
          cx="0"
          cy="0"
          rx="11"
          ry="14"
          transform="rotate(-25)"
          fill="#F4DCE1"
          stroke="#814C5A"
          strokeOpacity="0.35"
          strokeWidth="0.8"
        />
        <ellipse
          cx="-1"
          cy="-2"
          rx="6"
          ry="9"
          transform="rotate(-25)"
          fill="#D9A0A7"
          fillOpacity="0.7"
        />
      </g>

      {/* Baby's breath tiny pearls */}
      {[
        [142, 26, 2.8],
        [154, 36, 2.2],
        [136, 44, 2.4],
        [168, 22, 2.1],
        [82, 104, 2.6],
        [94, 114, 2.0],
        [24, 146, 2.4],
        [36, 158, 2.0],
      ].map(([cx, cy, r], idx) => (
        <g key={idx}>
          <circle cx={cx} cy={cy} r={r} fill="#FFFFFF" stroke="#B99A68" strokeWidth="0.65" />
        </g>
      ))}
    </svg>
  );
}

/**
 * Delicate lace & champagne gold hairline divider
 */
export function LaceDivider({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 320 28"
      fill="none"
      aria-hidden="true"
      className={`mx-auto h-6 w-56 sm:w-72 ${className}`}
    >
      <path
        d="M8 14 H126 M194 14 H312"
        stroke="#B99A68"
        strokeWidth="0.85"
        strokeOpacity="0.6"
      />
      <path
        d="M132 14 C140 6, 150 6, 160 14 C170 6, 180 6, 188 14 C180 22, 170 22, 160 14 C150 22, 140 22, 132 14 Z"
        stroke="#B99A68"
        strokeWidth="1"
        fill="#F4DCE1"
        fillOpacity="0.35"
      />
      <circle cx="160" cy="14" r="2.5" fill="#814C5A" fillOpacity="0.7" />
      <circle cx="122" cy="14" r="1.5" fill="#B99A68" />
      <circle cx="198" cy="14" r="1.5" fill="#B99A68" />
    </svg>
  );
}

/**
 * Small silk wedding ribbon ornament for the personal love letter
 */
export function RibbonOrnament({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 44"
      fill="none"
      aria-hidden="true"
      className={`mx-auto h-9 w-24 ${className}`}
    >
      <path
        d="M56 20 C42 6, 18 8, 22 22 C25 32, 46 28, 56 20 Z"
        fill="#F4DCE1"
        stroke="#B99A68"
        strokeWidth="0.9"
      />
      <path
        d="M64 20 C78 6, 102 8, 98 22 C95 32, 74 28, 64 20 Z"
        fill="#F4DCE1"
        stroke="#B99A68"
        strokeWidth="0.9"
      />
      <path d="M56 22 L42 40 L51 36 L58 24" fill="#D9A0A7" fillOpacity="0.55" stroke="#B99A68" strokeWidth="0.75" />
      <path d="M64 22 L78 40 L69 36 L62 24" fill="#D9A0A7" fillOpacity="0.55" stroke="#B99A68" strokeWidth="0.75" />
      <circle cx="60" cy="20" r="5" fill="#E8D5B5" stroke="#B99A68" strokeWidth="1" />
    </svg>
  );
}

/**
 * Champagne gold editorial frame wrapper
 */
export function EditorialFrame({
  children,
  className = "",
  showCorners = true,
}: {
  children: React.ReactNode;
  className?: string;
  showCorners?: boolean;
}) {
  return (
    <div className={`relative mx-auto w-full ${className}`}>
      {/* Outer & inner champagne hairlines */}
      <div className="pointer-events-none absolute inset-0 rounded-[28px] border border-[#B99A68]/45" />
      <div className="pointer-events-none absolute inset-2 rounded-[22px] border border-[#E8D5B5]/70" />

      {showCorners && (
        <>
          <FloralCorner
            position="top-left"
            className="absolute -left-2 -top-2 h-24 w-24 sm:h-32 sm:w-32 opacity-90"
          />
          <FloralCorner
            position="top-right"
            className="absolute -right-2 -top-2 h-24 w-24 sm:h-32 sm:w-32 opacity-90"
          />
          <FloralCorner
            position="bottom-left"
            className="absolute -bottom-2 -left-2 h-24 w-24 sm:h-32 sm:w-32 opacity-90"
          />
          <FloralCorner
            position="bottom-right"
            className="absolute -bottom-2 -right-2 h-24 w-24 sm:h-32 sm:w-32 opacity-90"
          />
        </>
      )}

      <div className="relative z-10">{children}</div>
    </div>
  );
}
