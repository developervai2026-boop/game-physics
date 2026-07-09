import { motion } from "motion/react";
import { Link } from "react-router";
import { Lock, CheckCircle2, Zap, Flame, Star, ChevronRight, Trophy, BookOpen, Target } from "lucide-react";
import { MODULES, USER } from "./data";

function ModuleNode({ mod, index }: { mod: (typeof MODULES)[0]; index: number }) {
  const isLeft = index % 2 === 0;
  const isLocked = mod.status === "locked";
  const isComplete = mod.status === "complete";
  const isActive = mod.status === "active";

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4, ease: "easeOut" }}
      className="relative flex items-center"
      style={{ justifyContent: isLeft ? "flex-start" : "flex-end" }}
    >
      {/* Connector line */}
      {index > 0 && (
        <div
          className="absolute top-0 left-1/2 -translate-x-px w-0.5 -translate-y-full"
          style={{
            height: 48,
            background: isLocked
              ? "rgba(255,255,255,0.06)"
              : `linear-gradient(to bottom, ${MODULES[index - 1].color}60, ${mod.color}60)`,
          }}
        />
      )}

      {/* Card */}
      <div
        className={`relative group w-full max-w-[280px] sm:max-w-[320px] rounded-2xl p-4 border transition-all duration-300 ${
          isLocked ? "cursor-not-allowed opacity-50" : "cursor-pointer hover:scale-[1.02]"
        }`}
        style={{
          background: isLocked
            ? "rgba(255,255,255,0.03)"
            : `linear-gradient(135deg, ${mod.glow}, rgba(13,13,20,0.9))`,
          border: `1.5px solid ${isLocked ? "rgba(255,255,255,0.06)" : mod.color + "50"}`,
          boxShadow: !isLocked ? `0 0 24px ${mod.glow}` : "none",
        }}
      >
        {/* Active pulse ring */}
        {isActive && (
          <span
            className="absolute -inset-px rounded-2xl pointer-events-none animate-pulse"
            style={{ background: `${mod.color}15`, border: `2px solid ${mod.color}80` }}
          />
        )}

        <div className="flex items-start gap-3">
          {/* Emoji / lock node */}
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0 relative"
            style={{
              background: isLocked ? "rgba(255,255,255,0.05)" : `${mod.color}20`,
              border: `2px solid ${isLocked ? "rgba(255,255,255,0.08)" : mod.color + "60"}`,
            }}
          >
            {isLocked ? (
              <Lock className="w-5 h-5 text-white/30" />
            ) : (
              <span>{mod.emoji}</span>
            )}
            {isComplete && (
              <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 flex items-center justify-center">
                <CheckCircle2 className="w-3.5 h-3.5 text-white fill-white stroke-0" />
              </div>
            )}
          </div>

          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 flex-wrap">
              <h3
                className="font-bold text-sm leading-tight"
                style={{ color: isLocked ? "#6b6b82" : "#eeeef5" }}
              >
                {mod.title}
              </h3>
              {isActive && (
                <span
                  className="text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-full"
                  style={{ background: `${mod.color}25`, color: mod.color }}
                >
                  Active
                </span>
              )}
            </div>
            <p className="text-xs text-muted-foreground mt-0.5 mb-2 truncate">{mod.subtitle}</p>

            {/* Progress bar for active */}
            {(isActive || isComplete) && (
              <div className="h-1 rounded-full bg-white/8 mb-2 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(mod.completedLessons / mod.lessons) * 100}%` }}
                  transition={{ delay: index * 0.08 + 0.3, duration: 0.6 }}
                  className="h-full rounded-full"
                  style={{ background: mod.color }}
                />
              </div>
            )}

            <div className="flex items-center justify-between">
              <span className="text-xs text-muted-foreground font-mono">
                {isLocked ? `${mod.lessons} lessons` : `${mod.completedLessons}/${mod.lessons} lessons`}
              </span>

              {/* XP badge — hover reveal for locked, always visible for unlocked */}
              <motion.div
                className={`flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-bold transition-all ${
                  isLocked ? "opacity-0 group-hover:opacity-100" : "opacity-100"
                }`}
                style={{
                  background: isLocked ? "rgba(245,158,11,0.1)" : "rgba(245,158,11,0.15)",
                  border: "1px solid rgba(245,158,11,0.25)",
                  color: "#f59e0b",
                }}
              >
                <Zap className="w-3 h-3 fill-current" />
                +{mod.xp} XP
              </motion.div>
            </div>
          </div>
        </div>

        {/* Continue / Start arrow */}
        {!isLocked && (
          <Link
            to="/quiz"
            className="absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full flex items-center justify-center transition-all opacity-0 group-hover:opacity-100 group-hover:translate-x-0 translate-x-2"
            style={{ background: mod.color }}
          >
            <ChevronRight className="w-4 h-4 text-white" />
          </Link>
        )}
      </div>
    </motion.div>
  );
}

function RightWidget() {
  const pct = (USER.totalXP / USER.xpToNext) * 100;

  return (
    <div className="flex flex-col gap-4">
      {/* Rank card */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2 }}
        className="rounded-2xl p-5 border border-border"
        style={{ background: "#16161f" }}
      >
        <div className="flex items-center gap-3 mb-4">
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center text-xl font-black"
            style={{ background: `${USER.tierColor}20`, border: `2px solid ${USER.tierColor}50`, color: USER.tierColor }}
          >
            {USER.avatar}
          </div>
          <div>
            <p className="font-bold text-foreground text-sm">{USER.name}</p>
            <span
              className="text-xs font-bold px-2 py-0.5 rounded-full"
              style={{ background: `${USER.tierColor}20`, color: USER.tierColor }}
            >
              {USER.tier}
            </span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 mb-4">
          {[
            { label: "Global Rank", value: `#${USER.rank}`, icon: Trophy },
            { label: "Streak", value: `${USER.streak}d 🔥`, icon: Flame },
          ].map(({ label, value, icon: Icon }) => (
            <div key={label} className="rounded-xl p-3 text-center" style={{ background: "#0d0d14" }}>
              <Icon className="w-4 h-4 text-muted-foreground mx-auto mb-1" />
              <p className="text-base font-black text-foreground">{value}</p>
              <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{label}</p>
            </div>
          ))}
        </div>

        {/* XP bar */}
        <div>
          <div className="flex justify-between text-xs mb-1.5">
            <span className="text-muted-foreground font-mono">{USER.totalXP} XP</span>
            <span className="text-muted-foreground font-mono">{USER.xpToNext} XP</span>
          </div>
          <div className="h-2 rounded-full bg-white/6 overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ background: "linear-gradient(90deg, #7c3aed, #a855f7)" }}
              initial={{ width: 0 }}
              animate={{ width: `${pct}%` }}
              transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
            />
          </div>
          <p className="text-[10px] text-muted-foreground mt-1">{USER.xpToNext - USER.totalXP} XP to next tier</p>
        </div>
      </motion.div>

      {/* Daily challenge */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.35 }}
        className="rounded-2xl p-5 border relative overflow-hidden"
        style={{
          background: "linear-gradient(135deg, #1e1530 0%, #16161f 100%)",
          border: "1.5px solid rgba(168,85,247,0.25)",
        }}
      >
        <div
          className="absolute -top-8 -right-8 w-24 h-24 rounded-full opacity-20"
          style={{ background: "radial-gradient(circle, #a855f7, transparent)" }}
        />
        <div className="flex items-center gap-2 mb-3">
          <Target className="w-4 h-4 text-primary" />
          <span className="text-xs font-black uppercase tracking-widest text-primary">Daily Challenge</span>
          <span
            className="ml-auto text-[10px] font-bold px-2 py-0.5 rounded-full"
            style={{ background: "rgba(245,158,11,0.15)", color: "#f59e0b" }}
          >
            +50 XP bonus
          </span>
        </div>
        <p className="text-sm font-semibold text-foreground mb-1 leading-snug">
          Derive the commutation relation [x̂, p̂] = iℏ
        </p>
        <p className="text-xs text-muted-foreground mb-4">Quantum Mechanics · Advanced</p>
        <Link
          to="/quiz"
          className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl text-sm font-black text-white transition-all hover:brightness-110 active:scale-98"
          style={{ background: "linear-gradient(135deg, #7c3aed, #a855f7)" }}
        >
          <Star className="w-4 h-4 fill-white" /> Start Challenge
        </Link>
      </motion.div>

      {/* Modules summary */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5 }}
        className="rounded-2xl p-5 border border-border"
        style={{ background: "#16161f" }}
      >
        <div className="flex items-center gap-2 mb-3">
          <BookOpen className="w-4 h-4 text-muted-foreground" />
          <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Modules</span>
        </div>
        <div className="flex items-end gap-1 mb-2">
          <span className="text-3xl font-black text-foreground">{USER.modulesUnlocked}</span>
          <span className="text-muted-foreground text-sm mb-1">/ {USER.totalModules} unlocked</span>
        </div>
        <div className="flex gap-1">
          {MODULES.map((m) => (
            <div
              key={m.id}
              className="flex-1 h-1.5 rounded-full"
              style={{
                background:
                  m.status === "complete"
                    ? "#22d3ee"
                    : m.status === "active"
                    ? "#f97316"
                    : m.status === "unlocked"
                    ? "#a855f7"
                    : "rgba(255,255,255,0.08)",
              }}
            />
          ))}
        </div>
      </motion.div>
    </div>
  );
}

export default function LearningPath() {
  return (
    <div className="px-4 sm:px-6 py-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <p className="text-xs font-mono uppercase tracking-widest text-muted-foreground mb-1">B.Sc. Physics</p>
        <h1 className="text-3xl sm:text-4xl font-black text-foreground" style={{ fontFamily: "Outfit, sans-serif" }}>
          Learning Path
        </h1>
        <p className="text-muted-foreground mt-1">Complete modules to unlock advanced topics</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8 items-start">
        {/* Path */}
        <div className="relative">
          {/* Central spine */}
          <div
            className="absolute left-1/2 top-0 bottom-0 w-0.5 -translate-x-px pointer-events-none"
            style={{ background: "linear-gradient(to bottom, #7c3aed20, #7c3aed10, #7c3aed05)" }}
          />

          <div className="flex flex-col gap-12 relative">
            {MODULES.map((mod, i) => (
              <ModuleNode key={mod.id} mod={mod} index={i} />
            ))}
          </div>

          {/* End marker */}
          <div className="flex flex-col items-center mt-12 gap-2 opacity-30">
            <div className="w-0.5 h-8 bg-white/10" />
            <div className="w-4 h-4 rounded-full border-2 border-white/20" />
            <p className="text-xs text-muted-foreground font-mono">Degree Complete</p>
          </div>
        </div>

        {/* Right widget — stacks below on mobile */}
        <div className="lg:sticky lg:top-24">
          <RightWidget />
        </div>
      </div>
    </div>
  );
}
