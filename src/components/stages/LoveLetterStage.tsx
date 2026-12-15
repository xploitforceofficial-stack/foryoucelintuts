"use client";

import React from "react";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import {
  EditorialFrame,
  LaceDivider,
  RibbonOrnament,
} from "@/components/ornaments/FloralOrnaments";

interface LoveLetterStageProps {
  onContinue: () => void;
}

const LETTER_PARAGRAPHS = [
  "mungkin selama ini kita cuma sering bercanda, ngobrol random, saling ngeselin, dan nemenin satu sama lain ketika lagi bosan.",
  "tapi tanpa aku sadari, ada sesuatu yang berubah dari cara aku melihat kamu.",
  "aku mulai ngerasa nyaman setiap kali ngobrol sama kamu. hal-hal sederhana yang kita lakuin ternyata bisa jadi sesuatu yang bikin hari aku lebih menyenangkan.",
  "aku nggak tahu sejak kapan perasaan ini muncul, tapi satu hal yang aku tahu, aku seneng bisa kenal kamu.",
  "dan sekarang, aku rasa udah waktunya aku jujur.",
  "ada satu hal lagi yang pengen aku tanyain...",
];

export function LoveLetterStage({ onContinue }: LoveLetterStageProps) {
  return (
    <motion.section
      initial={{ opacity: 0, scaleY: 0.86, y: 20 }}
      animate={{ opacity: 1, scaleY: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      style={{ transformOrigin: "top center" }}
      className="mx-auto flex w-full max-w-2xl flex-col items-center justify-center px-4 py-6 sm:py-10"
    >
      <EditorialFrame className="letter-paper px-7 py-10 sm:px-14 sm:py-14">
        <RibbonOrnament className="mb-3" />

        <p className="text-center text-[11px] uppercase tracking-[0.28em] text-[#B99A68]">
          a personal letter
        </p>

        <LaceDivider className="my-4" />

        <div className="mx-auto max-w-lg text-left">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25, duration: 0.7 }}
            className="font-script text-4xl sm:text-5xl text-[#814C5A]"
          >
            hai celin,
          </motion.p>

          <div className="mt-6 space-y-5 font-serif text-lg sm:text-[20px] leading-[1.78] text-[#3D2C2E]">
            {LETTER_PARAGRAPHS.map((paragraph, idx) => (
              <motion.p
                key={idx}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 + idx * 0.16, duration: 0.65 }}
              >
                {paragraph}
              </motion.p>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.35, duration: 0.6 }}
          className="mt-10 flex justify-center"
        >
          <button
            type="button"
            onClick={onContinue}
            className="gold-button inline-flex items-center gap-2 rounded-full px-8 py-3.5 text-xs sm:text-sm font-medium uppercase tracking-[0.2em] cursor-pointer"
          >
            <span>one last thing...</span>
            <ChevronRight className="h-4 w-4 text-[#B99A68]" />
          </button>
        </motion.div>
      </EditorialFrame>
    </motion.section>
  );
}
