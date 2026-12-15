"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import { EditorialFrame, LaceDivider } from "@/components/ornaments/FloralOrnaments";
import { SceneWrapper } from "@/components/three/SceneWrapper";
import { WeddingStage3D } from "@/components/three/WeddingStage3D";
import { ConfessionAnswer, submitConfessionResponse } from "@/lib/supabase";

interface ConfessionStageProps {
  onRespond: (answer: ConfessionAnswer) => void;
}

function WeddingStageFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center rounded-2xl border border-[#B99A68]/40 bg-gradient-to-b from-[#FFF9F2] to-[#F4DCE1]/40">
      <div className="flex flex-col items-center gap-2 text-[#814C5A]">
        <Sparkles className="h-9 w-9 text-[#B99A68]" />
        <span className="font-serif italic text-sm">under the floral arch</span>
      </div>
    </div>
  );
}

export function ConfessionStage({ onRespond }: ConfessionStageProps) {
  const [submitting, setSubmitting] = useState<ConfessionAnswer | null>(null);

  const handleChoice = async (answer: ConfessionAnswer, label: string) => {
    if (submitting) return;
    setSubmitting(answer);
    await submitConfessionResponse(answer, label);
    onRespond(answer);
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.9 }}
      className="mx-auto flex w-full max-w-3xl flex-col items-center justify-center px-4 py-6 sm:py-8"
    >
      <EditorialFrame className="letter-paper px-5 py-8 sm:px-12 sm:py-12 text-center">
        {/* 3D Wedding Ceremony Stage Focal Point */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto h-64 sm:h-80 w-full overflow-hidden rounded-2xl border border-[#B99A68]/45 bg-gradient-to-b from-[#FFF9F2] via-[#FFF9F2] to-[#F4DCE1]/30 shadow-inner"
        >
          <SceneWrapper
            cameraPosition={[0, 0.35, 5.4]}
            fov={42}
            className="h-full w-full"
            fallback={<WeddingStageFallback />}
          >
            <WeddingStage3D />
          </SceneWrapper>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.65, duration: 0.7 }}
          className="mt-7 text-xs sm:text-sm uppercase tracking-[0.26em] text-[#B99A68]"
        >
          there&apos;s something i&apos;ve been wanting to ask you...
        </motion.p>

        <LaceDivider className="my-4" />

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.95, duration: 0.8 }}
        >
          <p className="font-serif text-xl sm:text-2xl tracking-[0.28em] text-[#814C5A]">
            CELIN,
          </p>
          <h1 className="mt-2 font-serif text-4xl sm:text-6xl font-semibold tracking-tight text-[#814C5A]">
            will you be mine?
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.25, duration: 0.8 }}
          className="mx-auto mt-6 max-w-lg space-y-3 text-sm sm:text-base leading-relaxed text-[#4E3B3E]"
        >
          <p>
            aku suka kamu. bukan cuma sebagai teman, tapi sebagai seseorang yang
            pengen aku kenal lebih dekat, aku perhatiin, dan aku bahagiain.
          </p>
          <p className="font-medium text-[#814C5A]">
            mau nggak kita coba jalanin sesuatu yang lebih dari sekadar pertemanan?
          </p>
        </motion.div>

        {/* Two stationary, respectful choices */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.55, duration: 0.7 }}
          className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-5"
        >
          <button
            type="button"
            disabled={submitting !== null}
            onClick={() => handleChoice("yes", "YES, I'D LOVE TO")}
            className="gold-button-primary w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full px-8 py-4 text-xs sm:text-sm font-medium uppercase tracking-[0.18em] cursor-pointer disabled:opacity-75"
          >
            <Heart className="h-4 w-4 fill-current" />
            <span>
              {submitting === "yes" ? "saving..." : "YES, I'D LOVE TO"}
            </span>
          </button>

          <button
            type="button"
            disabled={submitting !== null}
            onClick={() => handleChoice("think_about_it", "I WANT TO THINK ABOUT IT")}
            className="gold-button w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full px-7 py-4 text-xs sm:text-sm font-medium uppercase tracking-[0.16em] cursor-pointer disabled:opacity-75"
          >
            <span>
              {submitting === "think_about_it"
                ? "saving..."
                : "I WANT TO THINK ABOUT IT"}
            </span>
          </button>
        </motion.div>
      </EditorialFrame>
    </motion.section>
  );
}
