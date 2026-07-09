import { motion, AnimatePresence } from "motion/react";
import { Heart } from "lucide-react";
import katex from "katex";

type FooterState = "hidden" | "success" | "failure";

interface QuizFooterProps {
  state: FooterState;
  xpEarned?: number;
  lives?: number;
  explanationLatex?: string;
  onContinue: () => void;
}

function KatexInline({ latex }: { latex: string }) {
  const html = katex.renderToString(latex, { throwOnError: false, displayMode: false });
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}

// Cartoon scientist mascot SVGs
function HappyMascot() {
  return (
    <svg viewBox="0 0 80 80" className="w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0" fill="none">
      {/* Lab coat body */}
      <ellipse cx="40" cy="62" rx="22" ry="14" fill="#e0f2fe" />
      <rect x="24" y="50" width="32" height="18" rx="8" fill="#f0f9ff" />
      {/* Collar */}
      <path d="M34 52 L40 58 L46 52" stroke="#bae6fd" strokeWidth="2" fill="none" />
      {/* Head */}
      <circle cx="40" cy="36" r="18" fill="#fde68a" />
      {/* Hair */}
      <path d="M22 30 Q24 16 40 18 Q56 16 58 30" fill="#92400e" />
      {/* Glasses */}
      <circle cx="33" cy="35" r="5" stroke="#475569" strokeWidth="1.5" fill="white" fillOpacity="0.5" />
      <circle cx="47" cy="35" r="5" stroke="#475569" strokeWidth="1.5" fill="white" fillOpacity="0.5" />
      <line x1="38" y1="35" x2="42" y2="35" stroke="#475569" strokeWidth="1.5" />
      {/* Eyes */}
      <circle cx="33" cy="35" r="2" fill="#1e293b" />
      <circle cx="47" cy="35" r="2" fill="#1e293b" />
      <circle cx="33.8" cy="34.2" r="0.8" fill="white" />
      <circle cx="47.8" cy="34.2" r="0.8" fill="white" />
      {/* Big smile */}
      <path d="M32 43 Q40 50 48 43" stroke="#d97706" strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* Rosy cheeks */}
      <circle cx="28" cy="41" r="3" fill="#fca5a5" fillOpacity="0.5" />
      <circle cx="52" cy="41" r="3" fill="#fca5a5" fillOpacity="0.5" />
      {/* Stars / sparkles */}
      <text x="60" y="20" fontSize="10">✨</text>
      <text x="4" y="28" fontSize="10">⭐</text>
    </svg>
  );
}

function SadMascot() {
  return (
    <svg viewBox="0 0 80 80" className="w-16 h-16 sm:w-20 sm:h-20 flex-shrink-0" fill="none">
      {/* Lab coat body */}
      <ellipse cx="40" cy="62" rx="22" ry="14" fill="#fee2e2" />
      <rect x="24" y="50" width="32" height="18" rx="8" fill="#fef2f2" />
      <path d="M34 52 L40 58 L46 52" stroke="#fecaca" strokeWidth="2" fill="none" />
      {/* Head */}
      <circle cx="40" cy="36" r="18" fill="#fde68a" />
      {/* Hair (slightly messy) */}
      <path d="M22 30 Q23 15 40 18 Q57 15 58 30" fill="#92400e" />
      <line x1="35" y1="18" x2="33" y2="14" stroke="#92400e" strokeWidth="2" strokeLinecap="round" />
      <line x1="44" y1="17" x2="47" y2="13" stroke="#92400e" strokeWidth="2" strokeLinecap="round" />
      {/* Glasses */}
      <circle cx="33" cy="35" r="5" stroke="#475569" strokeWidth="1.5" fill="white" fillOpacity="0.5" />
      <circle cx="47" cy="35" r="5" stroke="#475569" strokeWidth="1.5" fill="white" fillOpacity="0.5" />
      <line x1="38" y1="35" x2="42" y2="35" stroke="#475569" strokeWidth="1.5" />
      {/* Sad eyes */}
      <circle cx="33" cy="36" r="2" fill="#1e293b" />
      <circle cx="47" cy="36" r="2" fill="#1e293b" />
      {/* Worried brow */}
      <path d="M29 30 Q33 27 37 30" stroke="#92400e" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M43 30 Q47 27 51 30" stroke="#92400e" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Sad mouth */}
      <path d="M33 45 Q40 40 47 45" stroke="#d97706" strokeWidth="2" fill="none" strokeLinecap="round" />
      {/* Sweat drop */}
      <path d="M55 25 Q57 22 59 25 Q59 28 57 28 Q55 28 55 25Z" fill="#93c5fd" />
    </svg>
  );
}

export default function QuizFooter({ state, xpEarned = 20, lives = 2, explanationLatex, onContinue }: QuizFooterProps) {
  return (
    <AnimatePresence>
      {state !== "hidden" && (
        <motion.div
          key={state}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "100%", opacity: 0 }}
          transition={{
            type: "spring",
            stiffness: 320,
            damping: 28,
            ...(state === "failure" ? {} : {}),
          }}
          className="fixed bottom-0 left-0 right-0 z-50"
          style={{
            background: state === "success" ? "#dcfce7" : "#fee2e2",
            borderTop: state === "success" ? "3px solid #86efac" : "3px solid #fca5a5",
          }}
        >
          {/* Shake wrapper for failure */}
          <motion.div
            animate={state === "failure" ? { x: [0, -8, 8, -6, 6, -4, 4, 0] } : {}}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center gap-4 sm:gap-6">

              {/* Mascot */}
              <div className="flex-shrink-0">
                {state === "success" ? <HappyMascot /> : <SadMascot />}
              </div>

              {/* Text content */}
              <div className="flex-1 text-center sm:text-left">
                {state === "success" ? (
                  <>
                    <p className="text-xl sm:text-2xl font-black text-emerald-800 leading-tight">
                      Correct! 🎉
                    </p>
                    <div className="flex items-center justify-center sm:justify-start gap-2 mt-1">
                      <span
                        className="inline-flex items-center gap-1 text-sm font-black px-3 py-1 rounded-full"
                        style={{ background: "#bbf7d0", color: "#15803d" }}
                      >
                        ⚡ +{xpEarned} XP
                      </span>
                      <span className="text-sm text-emerald-700 font-semibold">Keep it up!</span>
                    </div>
                  </>
                ) : (
                  <>
                    <p className="text-xl sm:text-2xl font-black text-red-800 leading-tight">
                      Incorrect. Try again next time.
                    </p>
                    <div className="flex items-center justify-center sm:justify-start gap-2 mt-1 flex-wrap">
                      {/* Broken heart */}
                      <span className="flex items-center gap-1 text-sm font-bold text-red-600">
                        <Heart className="w-4 h-4 fill-red-400 text-red-400" />
                        <span>−1 life</span>
                        <span className="text-red-400">·</span>
                        {Array.from({ length: lives }).map((_, i) => (
                          <Heart key={i} className="w-3.5 h-3.5 fill-red-500 text-red-500" />
                        ))}
                      </span>
                    </div>
                    {explanationLatex && (
                      <div className="mt-2 text-sm text-red-700 font-medium flex items-center gap-1.5 flex-wrap justify-center sm:justify-start">
                        <span>Correct formula:</span>
                        <span className="bg-red-100 px-2 py-0.5 rounded text-red-800">
                          <KatexInline latex={explanationLatex} />
                        </span>
                      </div>
                    )}
                  </>
                )}
              </div>

              {/* CTA button */}
              <div className="flex-shrink-0 w-full sm:w-auto">
                <button
                  onClick={onContinue}
                  className="w-full sm:w-auto px-8 py-3 rounded-xl font-black text-base text-white transition-all hover:brightness-110 active:scale-95 uppercase tracking-wide"
                  style={{
                    background: state === "success"
                      ? "linear-gradient(135deg, #16a34a, #15803d)"
                      : "linear-gradient(135deg, #dc2626, #b91c1c)",
                    boxShadow: state === "success"
                      ? "0 4px 16px rgba(22,163,74,0.4)"
                      : "0 4px 16px rgba(220,38,38,0.4)",
                  }}
                >
                  {state === "success" ? "Continue →" : "Got It"}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
