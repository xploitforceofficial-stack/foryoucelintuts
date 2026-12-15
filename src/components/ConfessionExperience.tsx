"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Music2, Volume2, VolumeX } from "lucide-react";
import { audioEngine } from "@/lib/audio";
import { ConfessionAnswer } from "@/lib/supabase";
import { FloatingPetals } from "@/components/ornaments/FloatingPetals";
import { OpeningStage } from "@/components/stages/OpeningStage";
import { MiniGameStage } from "@/components/stages/MiniGameStage";
import { GardenStage } from "@/components/stages/GardenStage";
import { LoveLetterStage } from "@/components/stages/LoveLetterStage";
import { ConfessionStage } from "@/components/stages/ConfessionStage";
import { ResponseStage } from "@/components/stages/ResponseStage";

type Stage =
  | "opening"
  | "minigame"
  | "garden"
  | "letter"
  | "confession"
  | "response";

const STAGE_ORDER: Stage[] = [
  "opening",
  "minigame",
  "garden",
  "letter",
  "confession",
  "response",
];

export function ConfessionExperience() {
  const [stage, setStage] = useState<Stage>("opening");
  const [answer, setAnswer] = useState<ConfessionAnswer>("yes");
  const [isMuted, setIsMuted] = useState(false);
  const [audioStarted, setAudioStarted] = useState(false);

  useEffect(() => {
    return () => {
      audioEngine.dispose();
    };
  }, []);

  const ensureAudioOnInteraction = () => {
    if (!audioStarted) {
      audioEngine.startMusic();
      setAudioStarted(true);
    }
  };

  const handleToggleAudio = () => {
    if (!audioStarted) {
      audioEngine.startMusic();
      setAudioStarted(true);
      setIsMuted(false);
      return;
    }
    const muted = audioEngine.toggleMute();
    setIsMuted(muted);
  };

  const goToStage = (next: Stage, sfx: "open" | "transition" | "celebrate" = "transition") => {
    ensureAudioOnInteraction();
    if (sfx === "open") {
      audioEngine.playEnvelopeOpen();
    } else if (sfx === "celebrate") {
      audioEngine.playCelebration();
    } else {
      audioEngine.playTransition();
    }
    setStage(next);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const currentIdx = STAGE_ORDER.indexOf(stage);

  return (
    <main className="paper-texture relative min-h-screen w-full flex flex-col justify-between overflow-x-hidden">
      <FloatingPetals intense={stage === "response" && answer === "yes"} />

      {/* Minimal Top Editorial Bar */}
      <header className="relative z-20 mx-auto flex w-full max-w-4xl items-center justify-between px-5 pt-5 sm:px-8 sm:pt-7">
        <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[#B99A68]">
          <span>vinzee</span>
          <span>&amp;</span>
          <span>celin</span>
        </div>

        {/* Subtle Chapter Progress Dots */}
        <div
          aria-label="Story progress"
          className="hidden sm:flex items-center gap-2"
        >
          {STAGE_ORDER.map((s, idx) => (
            <span
              key={s}
              className={`h-1.5 rounded-full transition-all duration-500 ${
                idx === currentIdx
                  ? "w-6 bg-[#814C5A]"
                  : idx < currentIdx
                  ? "w-1.5 bg-[#B99A68]"
                  : "w-1.5 bg-[#E8D5B5]"
              }`}
            />
          ))}
        </div>

        {/* Optional Audio Toggle */}
        <button
          type="button"
          onClick={handleToggleAudio}
          aria-label={isMuted ? "Unmute background music" : "Mute background music"}
          className="inline-flex items-center gap-2 rounded-full border border-[#B99A68]/50 bg-[#FFF9F2]/90 px-3.5 py-1.5 text-[11px] uppercase tracking-[0.18em] text-[#814C5A] shadow-xs transition-colors hover:border-[#814C5A] cursor-pointer"
        >
          <Music2 className="h-3.5 w-3.5 text-[#B99A68]" />
          <span className="hidden sm:inline">
            {!audioStarted ? "sound" : isMuted ? "muted" : "playing"}
          </span>
          {isMuted ? (
            <VolumeX className="h-3.5 w-3.5" />
          ) : (
            <Volume2 className="h-3.5 w-3.5" />
          )}
        </button>
      </header>

      {/* Active Story Stage */}
      <div className="relative z-10 flex flex-1 items-center justify-center py-4">
        <AnimatePresence mode="wait">
          {stage === "opening" && (
            <OpeningStage
              key="opening"
              onOpen={() => goToStage("minigame", "open")}
            />
          )}

          {stage === "minigame" && (
            <MiniGameStage
              key="minigame"
              onSparkle={() => {
                ensureAudioOnInteraction();
                audioEngine.playSparkle();
              }}
              onComplete={() => goToStage("garden", "transition")}
            />
          )}

          {stage === "garden" && (
            <GardenStage
              key="garden"
              onContinue={() => goToStage("letter", "transition")}
            />
          )}

          {stage === "letter" && (
            <LoveLetterStage
              key="letter"
              onContinue={() => goToStage("confession", "transition")}
            />
          )}

          {stage === "confession" && (
            <ConfessionStage
              key="confession"
              onRespond={(chosen) => {
                setAnswer(chosen);
                goToStage(
                  "response",
                  chosen === "yes" ? "celebrate" : "transition"
                );
              }}
            />
          )}

          {stage === "response" && (
            <ResponseStage
              key="response"
              answer={answer}
              onBackToConfession={() => goToStage("confession", "transition")}
            />
          )}
        </AnimatePresence>
      </div>

      {/* Subtle Editorial Footer */}
      <footer className="relative z-10 pb-5 text-center text-[10px] uppercase tracking-[0.26em] text-[#B99A68]/80">
        a letter for celin
      </footer>
    </main>
  );
}
