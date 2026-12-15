"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface PetalSpec {
  id: number;
  left: string;
  size: number;
  delay: number;
  duration: number;
  drift: number;
  color: string;
}

const PETALS: PetalSpec[] = [
  { id: 1, left: "8%", size: 12, delay: 0, duration: 12, drift: 26, color: "#F4DCE1" },
  { id: 2, left: "21%", size: 10, delay: 2.5, duration: 14, drift: -22, color: "#D9A0A7" },
  { id: 3, left: "37%", size: 14, delay: 1.2, duration: 13, drift: 18, color: "#F4DCE1" },
  { id: 4, left: "54%", size: 11, delay: 4.0, duration: 15, drift: -28, color: "#E8D5B5" },
  { id: 5, left: "71%", size: 13, delay: 0.8, duration: 12.5, drift: 24, color: "#F4DCE1" },
  { id: 6, left: "86%", size: 10, delay: 3.1, duration: 14.5, drift: -18, color: "#D9A0A7" },
  { id: 7, left: "93%", size: 12, delay: 5.0, duration: 13.5, drift: -20, color: "#F4DCE1" },
];

export function FloatingPetals({ intense = false }: { intense?: boolean }) {
  const prefersReduced = useReducedMotion();
  if (prefersReduced) return null;

  const list = intense ? [...PETALS, ...PETALS.map((p) => ({ ...p, id: p.id + 20, delay: p.delay + 1.5, left: `${(parseInt(p.left, 10) + 7) % 95}%` }))] : PETALS;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {list.map((p) => (
        <motion.div
          key={p.id}
          initial={{ y: -30, x: 0, opacity: 0, rotate: 0 }}
          animate={{
            y: ["0vh", "105vh"],
            x: [0, p.drift, -p.drift * 0.5, p.drift * 0.4],
            opacity: [0, 0.72, 0.72, 0],
            rotate: [0, 140, 260],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{ left: p.left, width: p.size, height: p.size * 1.35 }}
          className="absolute -top-8"
        >
          <svg viewBox="0 0 20 26" className="h-full w-full drop-shadow-xs">
            <path
              d="M10 1 C17 6, 19 16, 10 25 C1 16, 3 6, 10 1 Z"
              fill={p.color}
              fillOpacity="0.82"
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
