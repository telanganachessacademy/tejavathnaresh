"use client";

import { useState } from "react";
import { Chessboard } from "react-chessboard";
import { Trophy, RefreshCw, Lightbulb, CheckCircle2, AlertCircle, Sparkles, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Puzzle {
  id: number;
  title: string;
  level: string;
  fen: string;
  targetMove: { from: string; to: string };
  hint: string;
  description: string;
}

const PUZZLES: Puzzle[] = [
  {
    id: 1,
    title: "Smothered Checkmate Motif",
    level: "Beginner",
    fen: "6rk/5Npp/8/8/8/8/8/7K w - - 0 1",
    targetMove: { from: "f7", to: "h6" },
    hint: "Target the h7 square with your Knight!",
    description: "White to move: Find the winning tactical move!"
  },
  {
    id: 2,
    title: "Back-Rank Mate",
    level: "Intermediate",
    fen: "6k1/5ppp/8/8/8/8/5PPP/1R4K1 w - - 0 1",
    targetMove: { from: "b1", to: "b8" },
    hint: "Use the Rook to strike along the 8th rank!",
    description: "White to move: Deliver back-rank checkmate."
  },
  {
    id: 3,
    title: "f7 Vulnerability Attack",
    level: "Advanced",
    fen: "r1bqk2r/pppp1ppp/2n5/4p3/2B1P3/5Q2/PPPP1PPP/R1B1K2R w KQkq - 0 1",
    targetMove: { from: "f3", to: "f7" },
    hint: "Focus your attack on the vulnerable f7 square!",
    description: "White to move: Execute Scholar's Checkmate pattern."
  }
];

export function InteractiveChessboard() {
  const [currentPuzzleIdx, setCurrentPuzzleIdx] = useState(0);
  const puzzle = PUZZLES[currentPuzzleIdx];
  
  const [status, setStatus] = useState<"idle" | "success" | "wrong">("idle");
  const [showHint, setShowHint] = useState(false);
  const [position, setPosition] = useState(puzzle.fen);

  const handleMove = (sourceSquare: string, targetSquare: string): boolean => {
    if (
      sourceSquare.toLowerCase() === puzzle.targetMove.from.toLowerCase() &&
      targetSquare.toLowerCase() === puzzle.targetMove.to.toLowerCase()
    ) {
      setStatus("success");
      return true;
    } else {
      setStatus("wrong");
      return false;
    }
  };

  const handleReset = () => {
    setPosition(puzzle.fen);
    setStatus("idle");
    setShowHint(false);
  };

  const nextPuzzle = () => {
    const nextIdx = (currentPuzzleIdx + 1) % PUZZLES.length;
    setCurrentPuzzleIdx(nextIdx);
    setPosition(PUZZLES[nextIdx].fen);
    setStatus("idle");
    setShowHint(false);
  };

  return (
    <div className="glass-card rounded-[2.5rem] p-6 sm:p-8 border border-slate-200 shadow-2xl relative overflow-hidden">
      {/* Ambience Glow */}
      <div className="absolute -top-10 -right-10 w-40 h-40 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-bold uppercase tracking-wider mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Interactive Challenge</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-slate-900 tracking-tight">
            {puzzle.title}
          </h3>
          <p className="text-xs sm:text-sm text-slate-500 font-medium">
            {puzzle.description}
          </p>
        </div>

        <button
          onClick={nextPuzzle}
          className="flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-700 bg-indigo-50 px-3 py-2 rounded-xl transition-all border border-indigo-100 shrink-0"
        >
          <span>Next Puzzle ({currentPuzzleIdx + 1}/{PUZZLES.length})</span>
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>

      {/* Board & Control Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
        {/* Chessboard Container */}
        <div className="md:col-span-7 flex justify-center">
          <div className="w-full max-w-[340px] sm:max-w-[380px] aspect-square rounded-2xl overflow-hidden shadow-xl border-4 border-slate-900 relative">
            <Chessboard
              position={position}
              onPieceDrop={handleMove}
              customBoardStyle={{
                borderRadius: "0.75rem",
                boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.3)",
              }}
              customDarkSquareStyle={{ backgroundColor: "#769656" }}
              customLightSquareStyle={{ backgroundColor: "#eeeed2" }}
              boardWidth={360}
            />
          </div>
        </div>

        {/* Challenge Controls & Feedback */}
        <div className="md:col-span-5 flex flex-col justify-between h-full space-y-5">
          {/* Status Feedback Card */}
          {status === "idle" && (
            <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-slate-600 text-xs sm:text-sm leading-relaxed">
              <span className="font-bold text-slate-900 block mb-1">🎮 Your Move!</span>
              Drag and drop White's piece onto the correct target square to solve the tactical puzzle.
            </div>
          )}

          {status === "success" && (
            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm animate-in fade-in zoom-in duration-300">
              <div className="flex items-center gap-2 font-black text-emerald-700 mb-1">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span>EXCELLENT! PUZZLE SOLVED!</span>
              </div>
              <p className="text-xs font-medium text-emerald-700">
                Spot-on calculation! You executed the exact tactical checkmate move.
              </p>
            </div>
          )}

          {status === "wrong" && (
            <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-sm animate-in fade-in zoom-in duration-300">
              <div className="flex items-center gap-2 font-black text-rose-700 mb-1">
                <AlertCircle className="w-5 h-5 text-rose-600" />
                <span>NOT QUITE, TRY AGAIN!</span>
              </div>
              <p className="text-xs font-medium text-rose-700">
                That's not the optimal move. Reset the board or check the hint!
              </p>
            </div>
          )}

          {/* Hint Area */}
          {showHint && (
            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold animate-in fade-in duration-300">
              💡 <strong>Hint:</strong> {puzzle.hint}
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <Button
              onClick={() => setShowHint(!showHint)}
              variant="outline"
              size="sm"
              className="flex-1 border-amber-200 text-amber-700 hover:bg-amber-50 font-bold rounded-xl h-11 text-xs"
            >
              <Lightbulb className="w-4 h-4 mr-1.5" />
              {showHint ? "Hide Hint" : "Get Hint"}
            </Button>
            <Button
              onClick={handleReset}
              variant="outline"
              size="sm"
              className="flex-1 border-slate-200 text-slate-700 hover:bg-slate-100 font-bold rounded-xl h-11 text-xs"
            >
              <RefreshCw className="w-4 h-4 mr-1.5" />
              Reset Board
            </Button>
          </div>

          <div className="pt-2 border-t border-slate-200/80 flex items-center justify-between text-xs text-slate-400">
            <span className="flex items-center gap-1 font-bold text-slate-500">
              <Trophy className="w-3.5 h-3.5 text-amber-500" /> FIDE Level Curriculum
            </span>
            <span className="font-semibold text-slate-400">{puzzle.level}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
