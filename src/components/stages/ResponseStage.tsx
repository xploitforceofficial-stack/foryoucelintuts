"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, Check, Heart, Send, Sparkles } from "lucide-react";
import { EditorialFrame, LaceDivider } from "@/components/ornaments/FloralOrnaments";
import { SceneWrapper } from "@/components/three/SceneWrapper";
import { WeddingStage3D } from "@/components/three/WeddingStage3D";
import { ConfessionAnswer, submitConfessionResponse } from "@/lib/supabase";

interface ResponseStageProps {
  answer: ConfessionAnswer;
  onBackToConfession: () => void;
}

export function ResponseStage({
  answer,
  onBackToConfession,
}: ResponseStageProps) {
  const isYes = answer === "yes";
  const [note, setNote] = useState("");
  const [noteSent, setNoteSent] = useState(false);
  const [sendingNote, setSendingNote] = useState(false);

  const handleSendNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!note.trim() || sendingNote || noteSent) return;
    setSendingNote(true);
    await submitConfessionResponse(
      answer,
      isYes ? "YES, I'D LOVE TO (NOTE)" : "I WANT TO THINK ABOUT IT (NOTE)",
      note
    );
    setSendingNote(false);
    setNoteSent(true);
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
      className="mx-auto flex w-full max-w-3xl flex-col items-center justify-center px-4 py-6 sm:py-8"
    >
      <EditorialFrame className="letter-paper px-6 py-9 sm:px-12 sm:py-12 text-center">
        {/* 3D Celebration / Warm Stage */}
        <div className="mx-auto h-56 sm:h-72 w-full overflow-hidden rounded-2xl border border-[#B99A68]/45 bg-gradient-to-b from-[#FFF9F2] via-[#FFF9F2] to-[#F4DCE1]/35">
          <SceneWrapper
            cameraPosition={[0, 0.35, isYes ? 5.0 : 5.4]}
            fov={42}
            className="h-full w-full"
            fallback={
              <div className="flex h-full w-full items-center justify-center">
                <Sparkles className="h-10 w-10 text-[#B99A68]" />
              </div>
            }
          >
            <WeddingStage3D celebrating={isYes} warmMode={!isYes} />
          </SceneWrapper>
        </div>

        <LaceDivider className="my-5" />

        {isYes ? (
          <div className="mx-auto max-w-lg space-y-4">
            <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#814C5A]">
              you just made my day.
            </h1>

            <p className="text-sm sm:text-base leading-relaxed text-[#4E3B3E]">
              terima kasih udah mau ngasih aku kesempatan.
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-[#4E3B3E]">
              semoga ini jadi awal dari banyak cerita indah yang bisa kita buat
              bareng-bareng.
            </p>

            <p className="pt-3 inline-flex items-center gap-2 font-script text-3xl sm:text-4xl text-[#814C5A]">
              <span>with love, vinzee.</span>
              <Heart className="h-5 w-5 fill-[#814C5A] text-[#814C5A]" />
            </p>

            <p className="pt-2 text-[11px] uppercase tracking-[0.26em] text-[#B99A68]">
              made with love, especially for celin.
            </p>
          </div>
        ) : (
          <div className="mx-auto max-w-lg space-y-4">
            <h1 className="font-serif text-3xl sm:text-5xl font-medium text-[#814C5A]">
              it&apos;s okay, celin.
            </h1>

            <p className="text-sm sm:text-base leading-relaxed text-[#4E3B3E]">
              kamu nggak perlu buru-buru jawab.
            </p>
            <p className="text-sm sm:text-base leading-relaxed text-[#4E3B3E]">
              aku cuma pengen jujur tentang apa yang aku rasain. apa pun jawaban
              kamu, aku tetap menghargai kamu.
            </p>

            <div className="pt-4">
              <button
                type="button"
                onClick={onBackToConfession}
                className="gold-button inline-flex items-center gap-2 rounded-full px-7 py-3 text-xs sm:text-sm font-medium uppercase tracking-[0.18em] cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4 text-[#B99A68]" />
                <span>kembali</span>
              </button>
            </div>
          </div>
        )}

        {/* Optional personal note to Vinzee (saved to Supabase) */}
        <form
          onSubmit={handleSendNote}
          className="mx-auto mt-8 max-w-md border-t border-[#E8D5B5]/70 pt-6"
        >
          <label
            htmlFor="celin-note"
            className="block text-xs uppercase tracking-[0.2em] text-[#B99A68]"
          >
            mau titip pesan buat vinzee? (opsional)
          </label>
          <div className="mt-3 flex flex-col sm:flex-row gap-2.5">
            <input
              id="celin-note"
              type="text"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              disabled={noteSent}
              placeholder="tulis apa aja di sini..."
              className="flex-1 rounded-full border border-[#B99A68]/60 bg-white/90 px-4 py-2.5 text-sm text-[#3D2C2E] placeholder:text-[#9A8588] focus:border-[#814C5A] focus:outline-none"
            />
            <button
              type="submit"
              disabled={!note.trim() || sendingNote || noteSent}
              className="gold-button inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs uppercase tracking-[0.16em] cursor-pointer disabled:opacity-60"
            >
              {noteSent ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#814C5A]" />
                  <span>terkirim</span>
                </>
              ) : (
                <>
                  <Send className="h-3.5 w-3.5 text-[#B99A68]" />
                  <span>{sendingNote ? "mengirim..." : "kirim"}</span>
                </>
              )}
            </button>
          </div>
        </form>
      </EditorialFrame>
    </motion.section>
  );
}
