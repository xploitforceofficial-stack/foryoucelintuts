"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Heart, RotateCcw, Sparkles } from "lucide-react";
import { EditorialFrame, LaceDivider } from "@/components/ornaments/FloralOrnaments";

interface MiniGameStageProps {
  onSparkle: () => void;
  onComplete: () => void;
}

const NUMBER_GRID = [
  { value: 7, size: "text-xl", offset: "translate-y-1" },
  { value: 4, size: "text-2xl", offset: "-translate-y-1" },
  { value: 9, size: "text-lg", offset: "translate-y-2" },
  { value: 3, size: "text-3xl", offset: "-translate-y-0.5" },
  { value: 8, size: "text-xl", offset: "translate-y-1" },
  { value: 6, size: "text-2xl", offset: "-translate-y-1.5" },
  { value: 1, size: "text-2xl", offset: "translate-y-0.5" },
  { value: 5, size: "text-lg", offset: "translate-y-1" },
  { value: 2, size: "text-3xl", offset: "-translate-y-1" },
  { value: 0, size: "text-xl", offset: "translate-y-1.5" },
  { value: 8, size: "text-2xl", offset: "-translate-y-0.5" },
  { value: 4, size: "text-lg", offset: "translate-y-1" },
];

const LETTER_GRID = [
  "O", "O", "O", "O",
  "O", "O", "O", "O",
  "O", "Q", "O", "O",
  "O", "O", "O", "O",
];

const SCRAMBLED_TILES = [
  { id: "v", char: "V" },
  { id: "e", char: "E" },
  { id: "l", char: "L" },
  { id: "o", char: "O" },
];

export function MiniGameStage({ onSparkle, onComplete }: MiniGameStageProps) {
  const [round, setRound] = useState<1 | 2 | 3>(1);
  const [game1Solved, setGame1Solved] = useState(false);
  const [game2Solved, setGame2Solved] = useState(false);
  const [hintMsg, setHintMsg] = useState<string | null>(null);

  // Game 3 state (LOVE)
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const formedWord = selectedIds
    .map((id) => SCRAMBLED_TILES.find((t) => t.id === id)?.char ?? "")
    .join("");
  const game3Solved = formedWord === "LOVE";

  const handleNumberPick = (num: number) => {
    if (game1Solved) return;
    if (num === 1) {
      setHintMsg(null);
      setGame1Solved(true);
      onSparkle();
      window.setTimeout(() => {
        setRound(2);
      }, 1350);
    } else {
      setHintMsg("hampir, coba cari angka satu ya.");
    }
  };

  const handleLetterPick = (letter: string) => {
    if (game2Solved) return;
    if (letter === "Q") {
      setHintMsg(null);
      setGame2Solved(true);
      onSparkle();
      window.setTimeout(() => {
        setRound(3);
      }, 1250);
    } else {
      setHintMsg("yang itu masih sama, cari yang sedikit berbeda.");
    }
  };

  const handleTileSelect = (id: string) => {
    if (game3Solved || selectedIds.includes(id)) return;
    const next = [...selectedIds, id];
    setSelectedIds(next);
    const nextWord = next
      .map((tid) => SCRAMBLED_TILES.find((t) => t.id === tid)?.char ?? "")
      .join("");
    if (nextWord === "LOVE") {
      setHintMsg(null);
      onSparkle();
    } else if (next.length === 4) {
      setHintMsg("belum tepat, coba susun jadi kata yang manis.");
    }
  };

  const handleDropOnSlot = (e: React.DragEvent) => {
    e.preventDefault();
    const id = e.dataTransfer.getData("text/plain");
    if (id) handleTileSelect(id);
  };

  const resetWord = () => {
    setSelectedIds([]);
    setHintMsg(null);
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.65 }}
      className="mx-auto flex w-full max-w-xl flex-col items-center justify-center px-4 py-6"
    >
      <EditorialFrame className="letter-paper px-6 py-9 sm:px-10 sm:py-11 text-center">
        <div className="flex items-center justify-center gap-2 text-[11px] uppercase tracking-[0.26em] text-[#B99A68]">
          <span>game 0{round}</span>
          <span>/</span>
          <span>03</span>
        </div>

        <LaceDivider className="my-3" />

        <AnimatePresence mode="wait">
          {round === 1 && (
            <motion.div
              key="game1"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45 }}
            >
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#814C5A]">
                let&apos;s start with something simple.
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#5C4649]">
                coba temukan angka 1 di antara angka-angka ini.
              </p>

              <div className="mt-7 grid grid-cols-4 gap-3 sm:gap-4 max-w-xs mx-auto">
                {NUMBER_GRID.map((item, idx) => {
                  const isTarget = item.value === 1;
                  const active = game1Solved && isTarget;
                  return (
                    <motion.button
                      key={idx}
                      type="button"
                      whileTap={{ scale: 0.92 }}
                      onClick={() => handleNumberPick(item.value)}
                      className={`flex h-14 w-full items-center justify-center rounded-xl border transition-all cursor-pointer font-serif ${item.size} ${item.offset} ${
                        active
                          ? "border-[#B99A68] bg-[#F4DCE1] text-[#814C5A] shadow-md scale-105"
                          : "border-[#E8D5B5]/70 bg-[#FFF9F2]/80 text-[#5C4649] hover:border-[#B99A68] hover:bg-white"
                      }`}
                    >
                      {item.value}
                    </motion.button>
                  );
                })}
              </div>

              {game1Solved && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#B99A68]/50 bg-[#FFF9F2] px-5 py-2 text-sm text-[#814C5A]"
                >
                  <Sparkles className="h-4 w-4 text-[#B99A68]" />
                  <span>good job, celin.</span>
                </motion.div>
              )}
            </motion.div>
          )}

          {round === 2 && (
            <motion.div
              key="game2"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45 }}
            >
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#814C5A]">
                sekarang sedikit lebih sulit...
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#5C4649]">
                coba temukan huruf yang berbeda dari semuanya.
              </p>

              <div className="mt-7 grid grid-cols-4 gap-2.5 sm:gap-3.5 max-w-xs mx-auto">
                {LETTER_GRID.map((letter, idx) => {
                  const active = game2Solved && letter === "Q";
                  return (
                    <motion.button
                      key={idx}
                      type="button"
                      whileTap={{ scale: 0.92 }}
                      onClick={() => handleLetterPick(letter)}
                      className={`flex h-13 w-full items-center justify-center rounded-xl border font-serif text-2xl transition-all cursor-pointer ${
                        active
                          ? "border-[#B99A68] bg-[#F4DCE1] text-[#814C5A] shadow-md scale-105"
                          : "border-[#E8D5B5]/70 bg-[#FFF9F2]/80 text-[#5C4649] hover:border-[#B99A68] hover:bg-white"
                      }`}
                    >
                      {letter}
                    </motion.button>
                  );
                })}
              </div>

              {game2Solved && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.94 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#B99A68]/50 bg-[#FFF9F2] px-5 py-2 text-sm text-[#814C5A]"
                >
                  <Check className="h-4 w-4 text-[#B99A68]" />
                  <span>nice catch, celin.</span>
                </motion.div>
              )}
            </motion.div>
          )}

          {round === 3 && (
            <motion.div
              key="game3"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45 }}
            >
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#814C5A]">
                unlock the word
              </h2>
              <p className="mt-2 text-sm sm:text-base text-[#5C4649]">
                susun huruf-huruf ini menjadi satu kata yang spesial.
              </p>

              {/* Answer Slots (tap or drop) */}
              <div
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleDropOnSlot}
                className="mt-6 flex items-center justify-center gap-2.5 sm:gap-3"
              >
                {[0, 1, 2, 3].map((slotIdx) => {
                  const tileId = selectedIds[slotIdx];
                  const char = tileId
                    ? SCRAMBLED_TILES.find((t) => t.id === tileId)?.char
                    : "";
                  return (
                    <div
                      key={slotIdx}
                      className={`flex h-14 w-14 items-center justify-center rounded-xl border-2 font-serif text-2xl transition-all ${
                        game3Solved
                          ? "border-[#B99A68] bg-[#F4DCE1]/70 text-[#814C5A]"
                          : char
                          ? "border-[#B99A68] bg-white text-[#814C5A]"
                          : "border-dashed border-[#B99A68]/50 bg-[#FFF9F2]/60 text-[#B99A68]"
                      }`}
                    >
                      {char}
                    </div>
                  );
                })}
              </div>

              {/* Letter Tiles */}
              <div className="mt-6 flex items-center justify-center gap-3">
                {SCRAMBLED_TILES.map((tile) => {
                  const used = selectedIds.includes(tile.id);
                  return (
                    <motion.button
                      key={tile.id}
                      type="button"
                      draggable={!used && !game3Solved}
                      onDragStart={(e) => {
                        const de = e as unknown as React.DragEvent;
                        de.dataTransfer?.setData("text/plain", tile.id);
                      }}
                      whileTap={{ scale: 0.93 }}
                      disabled={used || game3Solved}
                      onClick={() => handleTileSelect(tile.id)}
                      className={`flex h-13 w-13 items-center justify-center rounded-xl border font-serif text-xl transition-all ${
                        used
                          ? "border-[#E8D5B5]/40 bg-[#FFF9F2]/40 text-[#B99A68]/35 cursor-default"
                          : "border-[#B99A68] bg-white text-[#814C5A] shadow-sm hover:bg-[#F4DCE1]/40 cursor-pointer"
                      }`}
                    >
                      {tile.char}
                    </motion.button>
                  );
                })}
              </div>

              {!game3Solved && selectedIds.length > 0 && (
                <button
                  type="button"
                  onClick={resetWord}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#814C5A]/80 hover:text-[#814C5A] cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>ulang susunan</span>
                </button>
              )}

              {game3Solved && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-7 space-y-5"
                >
                  <p className="font-serif italic text-lg text-[#814C5A]">
                    looks like someone&apos;s getting closer...
                  </p>
                  <button
                    type="button"
                    onClick={onComplete}
                    className="gold-button-primary inline-flex items-center gap-2 rounded-full px-8 py-3 text-xs sm:text-sm font-medium uppercase tracking-[0.2em] cursor-pointer"
                  >
                    <span>continue</span>
                    <Heart className="h-4 w-4 fill-current" />
                  </button>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {hintMsg && (
          <p className="mt-4 text-xs text-[#814C5A]/80">{hintMsg}</p>
        )}
      </EditorialFrame>
    </motion.section>
  );
}
