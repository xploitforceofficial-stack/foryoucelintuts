"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Sparkles } from "lucide-react";
import { EditorialFrame, LaceDivider } from "@/components/ornaments/FloralOrnaments";
import { SceneWrapper } from "@/components/three/SceneWrapper";
import { Envelope3D } from "@/components/three/Envelope3D";

interface OpeningStageProps {
  onOpen: () => void;
}

function EnvelopeFallback({ isOpening }: { isOpening: boolean }) {
  return (
    <div className="flex h-full w-full items-center justify-center">
      <motion.div
        animate={isOpening ? { scale: 1.06, y: -10, opacity: 0.85 } : { y: [0, -6, 0] }}
        transition={
          isOpening
            ? { duration: 0.8 }
            : { duration: 4, repeat: Infinity, ease: "easeInOut" }
        }
        className="relative flex h-44 w-64 items-center justify-center rounded-xl border border-[#B99A68] bg-[#FDF5EA] shadow-lg"
      >
        <div className="absolute inset-2 rounded-lg border border-[#E8D5B5]" />
        <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#814C5A] text-[#FFF9F2] shadow-md">
          <Mail className="h-5 w-5" />
        </div>
      </motion.div>
    </div>
  );
}

export function OpeningStage({ onOpen }: OpeningStageProps) {
  const [isOpening, setIsOpening] = useState(false);

  const handleTriggerOpen = () => {
    if (isOpening) return;
    setIsOpening(true);
    window.setTimeout(() => {
      onOpen();
    }, 1150);
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="mx-auto flex w-full max-w-2xl flex-col items-center justify-center px-4 py-6 sm:py-10"
    >
      <EditorialFrame className="letter-paper px-6 py-10 sm:px-12 sm:py-12 text-center">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.15, duration: 0.7 }}
          className="text-xs uppercase tracking-[0.28em] text-[#B99A68]"
        >
          to my favorite person
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.7 }}
          className="mt-3 font-script text-5xl sm:text-6xl text-[#814C5A]"
        >
          hi, celin.
        </motion.h1>

        <LaceDivider className="my-4" />

        {/* Interactive 3D Envelope */}
        <div
          onClick={handleTriggerOpen}
          role="button"
          tabIndex={0}
          aria-label="Open 3D invitation envelope"
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              handleTriggerOpen();
            }
          }}
          className="mx-auto my-2 h-56 w-full max-w-[340px] sm:h-64 cursor-pointer focus:outline-none"
        >
          <SceneWrapper
            cameraPosition={[0, 0.15, 4.4]}
            fov={38}
            className="h-full w-full"
            fallback={<EnvelopeFallback isOpening={isOpening} />}
          >
            <Envelope3D isOpening={isOpening} onClick={handleTriggerOpen} />
          </SceneWrapper>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="mx-auto max-w-md space-y-2 text-sm sm:text-base leading-relaxed text-[#5C4649]"
        >
          <p>aku punya sesuatu yang pengen aku tunjukin ke kamu.</p>
          <p className="text-[#6E5659]">
            tapi sebelum itu, mau ikut permainan kecil dariku?
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55, duration: 0.6 }}
          className="mt-8"
        >
          <button
            type="button"
            onClick={handleTriggerOpen}
            disabled={isOpening}
            className="gold-button inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-xs sm:text-sm font-medium uppercase tracking-[0.2em] cursor-pointer disabled:opacity-70"
          >
            <Sparkles className="h-4 w-4 text-[#B99A68]" />
            <span>{isOpening ? "opening..." : "open your invitation"}</span>
          </button>
        </motion.div>
      </EditorialFrame>
    </motion.section>
  );
}
