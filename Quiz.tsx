import { useState, useEffect, useRef } from "react";
import { Link } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, Heart, Zap, Flame } from "lucide-react";
import katex from "katex";
import { QUESTIONS } from "./data";
import QuizFooter from "./QuizFooter";

function KatexBlock({ latex, display = true }: { latex: string; display?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (ref.current) {
      ref.current.innerHTML = katex.renderToString(latex, {
        throwOnError: false,
        displayMode: display,
      });
    }
  }, [latex, display]);
  return <div ref={ref} className={display ? "overflow-x-auto py-1" : "inline"} />;
}

type FooterState = "hidden" | "success" | "failure";

export default function Quiz() {
  const [qIndex, setQIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [footerState, setFooterState] = useState<FooterState>("hidden");
  const [lives, setLives] = useState(3);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);

  const question = QUESTIONS[qIndex];
  const progress = ((qIndex) / QUESTIONS.length) * 100;
  const progressAfter = ((qIndex + (selected !== null ? 1 : 0)) / QUESTIONS.length) * 100;

  function handleSelect(idx: number) {
    if (footerState !== "hidden") return;
    setSelected(idx);
    const correct = idx === question.correct;
    if (correct) {
      setScore((s) => s + question.xp);
      setStreak((s) => s + 1);
      setFooterState("success");
    } else {
      setStreak(0);
      setLives((l) => Math.max(0, l - 1));
      setFooterState("failure");
    }
  }

  function handleContinue() {
    setFooterState("hidden");
    setSelected(null);
    if (qIndex + 1 < QUESTIONS.length) {
      setQIndex((i) => i + 1);
    } else {
      setQIndex(0);
      setScore(0);
      setLives(3);
      setStreak(0);
    }
  }

  const optionLabels = ["A", "B", "C", "D"];

  return (
    <div
      className="min-h-screen bg-background pb-32"
      style={{ fontFamily: "Nunito, sans-serif" }}
    >
      {/* Sub-header */}
      <div
        className="sticky top-[53px] z-30 border-b border-border px-4 sm:px-6 py-3"
        style={{ background: "rgba(13,13,20,0.95)", backdropFilter: "blur(10px)" }}
      >
        <div className="max-w-3xl mx-auto flex items-center gap-4">
          {/* Back */}
          <Link
            to="/"
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors flex-shrink-0"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Learning Path</span>
          </Link>

          {/* Progress bar */}
          <div className="flex-1 flex flex-col gap-1">
            <div className="h-2.5 rounded-full bg-white/6 overflow-hidden relative">
              <motion.div
                className="absolute inset-y-0 left-0 rounded-full"
                style={{ background: "linear-gradient(90deg, #7c3aed, #a855f7, #c084fc)" }}
                animate={{ width: `${progressAfter}%` }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />
            </div>
            <div className="flex justify-between text-[10px] font-mono text-muted-foreground">
              <span>{qIndex + 1} / {QUESTIONS.length}</span>
              <span>{Math.round(progressAfter)}%</span>
            </div>
          </div>

          {/* Lives */}
          <div className="flex items-center gap-1 flex-shrink-0">
            {[0, 1, 2].map((i) => (
              <motion.div
                key={i}
                animate={i === lives && lives < 3 ? { scale: [1, 1.6, 0.7, 1] } : {}}
                transition={{ duration: 0.4 }}
              >
                <Heart
                  className={`w-5 h-5 transition-all ${i < lives ? "fill-red-500 text-red-500" : "fill-transparent text-white/15"}`}
                  strokeWidth={i < lives ? 0 : 1.5}
                />
              </motion.div>
            ))}
          </div>

          {/* Score + streak */}
          <div className="flex items-center gap-2 flex-shrink-0">
            {streak >= 2 && (
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="hidden sm:flex items-center gap-1 text-xs font-bold px-2.5 py-1 rounded-full"
                style={{ background: "rgba(249,115,22,0.15)", color: "#f97316" }}
              >
                <Flame className="w-3.5 h-3.5 fill-current" />
                {streak}×
              </motion.div>
            )}
            <div className="flex items-center gap-1 text-xs font-bold text-accent">
              <Zap className="w-3.5 h-3.5 fill-current" />
              {score}
            </div>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={`q-${qIndex}`}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            {/* Concept label */}
            <div className="flex items-center gap-2 mb-5">
              <span
                className="text-xs font-black uppercase tracking-widest px-3 py-1.5 rounded-full"
                style={{ background: "rgba(124,58,237,0.15)", border: "1px solid rgba(124,58,237,0.25)", color: "#a78bfa" }}
              >
                {question.concept}
              </span>
              <span className="text-xs text-muted-foreground font-mono">
                +{question.xp} XP {streak >= 3 ? "🔥 bonus active" : ""}
              </span>
            </div>

            {/* Question card */}
            <div
              className="rounded-2xl border p-6 mb-6 relative overflow-hidden"
              style={{
                background: "linear-gradient(135deg, #1a1730 0%, #16161f 100%)",
                border: "1.5px solid rgba(124,58,237,0.2)",
                boxShadow: "0 0 40px rgba(124,58,237,0.08)",
              }}
            >
              {/* Decorative blur blob */}
              <div
                className="absolute -top-10 -right-10 w-32 h-32 rounded-full pointer-events-none opacity-20"
                style={{ background: "radial-gradient(circle, #7c3aed, transparent)" }}
              />

              <p
                className="text-lg sm:text-xl text-foreground leading-snug mb-5 font-semibold relative z-10"
                style={{ fontFamily: "Outfit, sans-serif" }}
              >
                {question.question}
              </p>

              {/* KaTeX equation */}
              {question.latex && (
                <div
                  className="rounded-xl p-4 border relative z-10"
                  style={{
                    background: "rgba(255,255,255,0.03)",
                    border: "1px solid rgba(124,58,237,0.2)",
                  }}
                >
                  <KatexBlock latex={question.latex} />
                </div>
              )}
            </div>

            {/* Answer options */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {question.options.map((opt, idx) => {
                const isSelected = selected === idx;
                const isCorrect = idx === question.correct;
                const answered = footerState !== "hidden";

                let borderColor = "rgba(255,255,255,0.1)";
                let bg = "rgba(255,255,255,0.03)";
                let textColor = "#eeeef5";
                let shadow = "none";
                let translateY = "0px";

                if (!answered && isSelected) {
                  borderColor = "#7c3aed";
                  bg = "rgba(124,58,237,0.12)";
                  shadow = "0 4px 0 #5b21b6, 0 0 20px rgba(124,58,237,0.3)";
                  translateY = "-2px";
                } else if (answered) {
                  if (isCorrect) {
                    borderColor = "#22c55e";
                    bg = "rgba(34,197,94,0.1)";
                    textColor = "#86efac";
                    shadow = "0 4px 0 #16a34a";
                  } else if (isSelected) {
                    borderColor = "#ef4444";
                    bg = "rgba(239,68,68,0.1)";
                    textColor = "#fca5a5";
                    shadow = "0 4px 0 #b91c1c";
                  } else {
                    borderColor = "rgba(255,255,255,0.05)";
                    bg = "rgba(255,255,255,0.015)";
                    textColor = "#6b6b82";
                  }
                }

                return (
                  <motion.button
                    key={idx}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0, translateY }}
                    transition={{ delay: idx * 0.07, duration: 0.25 }}
                    onClick={() => handleSelect(idx)}
                    disabled={answered}
                    className="flex items-center gap-4 px-5 py-4 rounded-2xl text-left transition-all duration-150 active:translate-y-0"
                    style={{
                      background: bg,
                      border: `3px solid ${borderColor}`,
                      color: textColor,
                      boxShadow: shadow,
                      cursor: answered ? "default" : "pointer",
                    }}
                  >
                    {/* Letter badge — flat 3D style */}
                    <span
                      className="w-9 h-9 rounded-xl flex items-center justify-center text-sm font-black flex-shrink-0"
                      style={{
                        background: answered && isCorrect
                          ? "#22c55e"
                          : answered && isSelected
                          ? "#ef4444"
                          : isSelected
                          ? "#7c3aed"
                          : "rgba(255,255,255,0.08)",
                        color: (answered || isSelected) ? "#fff" : "#a1a1b5",
                        fontFamily: "DM Mono, monospace",
                      }}
                    >
                      {answered && isCorrect ? "✓" : answered && isSelected && !isCorrect ? "✗" : optionLabels[idx]}
                    </span>

                    <span className="text-sm sm:text-base font-semibold leading-snug flex-1">
                      {opt}
                    </span>

                    {answered && isCorrect && (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: "spring", stiffness: 260 }}
                        className="text-xs font-black flex-shrink-0"
                        style={{ color: "#f59e0b" }}
                      >
                        +{question.xp} XP
                      </motion.span>
                    )}
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Sticky footer */}
      <QuizFooter
        state={footerState}
        xpEarned={question.xp}
        lives={lives}
        explanationLatex={footerState === "failure" ? question.explanationLatex : undefined}
        onContinue={handleContinue}
      />
    </div>
  );
}
