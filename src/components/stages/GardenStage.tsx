"use client";

import React from "react";
import { motion } from "framer-motion";
import { Flower2, Heart } from "lucide-react";
import { EditorialFrame, LaceDivider } from "@/components/ornaments/FloralOrnaments";
import { SceneWrapper } from "@/components/three/SceneWrapper";
import { Garden3D } from "@/components/three/Garden3D";

interface GardenStageProps {
  onContinue: () => void;
}

function GardenFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center rounded-2xl border border-[#E8D5B5]/70 bg-gradient-to-b from-[#FFF9F2] to-[#F4DCE1]/35">
      <div className="flex flex-col items-center gap-2 text-[#814C5A]/75">
        <Flower2 className="h-10 w-10 text-[#B99A68]" />
        <span className="font-serif italic text-sm">a quiet floral arch</span>
      </div>
    </div>
  );
}

export function GardenStage({ onContinue }: GardenStageProps) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.7 }}
      className="mx-auto flex w-full max-w-2xl flex-col items-center justify-center px-4 py-6"
    >
      <EditorialFrame className="letter-paper px-6 py-9 sm:px-12 sm:py-11 text-center">
        <p className="text-xs uppercase tracking-[0.26em] text-[#B99A68]">
          the flower garden
        </p>

        <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#814C5A]">
          you made it this far...
        </h2>

        <LaceDivider className="my-4" />

        {/* Lightweight 3D Flower Garden Scene */}
        <div className="mx-auto my-2 h-60 sm:h-72 w-full overflow-hidden rounded-2xl border border-[#E8D5B5]/60 bg-gradient-to-b from-[#FFF9F2] via-[#FFF9F2] to-[#F4DCE1]/25">
          <SceneWrapper
            cameraPosition={[0, 0.35, 5.2]}
            fov={42}
            className="h-full w-full"
            fallback={<GardenFallback />}
          >
            <Garden3D />
          </SceneWrapper>
        </div>

        <div className="mx-auto mt-6 max-w-md space-y-2.5 text-sm sm:text-base leading-relaxed text-[#5C4649]">
          <p>
            sebenarnya, dari tadi ada sesuatu yang pengen aku sampein ke kamu.
          </p>
          <p className="text-[#6E5659]">
            dan kali ini, aku pengen kamu baca sampai selesai.
          </p>
        </div>

        <div className="mt-8">
          <button
            type="button"
            onClick={onContinue}
            className="gold-button-primary inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-xs sm:text-sm font-medium uppercase tracking-[0.2em] cursor-pointer"
          >
            <span>continue</span>
            <Heart className="h-4 w-4 fill-current" />
          </button>
        </div>
      </EditorialFrame>
    </motion.section>
  );
}
