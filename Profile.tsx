import { motion } from "motion/react";
import {
  Flame,
  Zap,
  BookOpen,
  Trophy,
  Star,
  TrendingUp,
  Calendar,
} from "lucide-react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { USER, MODULES } from "./data";

// ── Streak Calendar ────────────────────────────────────────────────────────────
const DAY_LABELS = ["M", "T", "W", "T", "F", "S", "S"];

function StreakCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="rounded-2xl border border-border p-5 flex flex-col gap-4 h-full"
      style={{ background: "#16161f" }}
    >
      <div className="flex items-center gap-2">
        <Flame className="w-5 h-5 text-orange-400 fill-orange-400" />
        <h3 className="font-bold text-foreground text-sm">Current Streak</h3>
      </div>

      {/* Big streak number */}
      <div className="flex items-end gap-2">
        <span
          className="text-5xl font-black"
          style={{
            fontFamily: "Outfit, sans-serif",
            background: "linear-gradient(135deg, #f97316, #fbbf24)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          {USER.streak}
        </span>
        <span className="text-muted-foreground mb-2 text-sm">days 🔥</span>
      </div>

      {/* 7-day calendar */}
      <div className="flex gap-2">
        {USER.streakDays.map((active, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
            <span className="text-[10px] font-mono text-muted-foreground">{DAY_LABELS[i]}</span>
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.15 + i * 0.05 }}
              className="w-full aspect-square rounded-lg flex items-center justify-center text-sm relative"
              style={{
                background: active
                  ? "linear-gradient(135deg, #f97316, #fbbf24)"
                  : "rgba(255,255,255,0.05)",
                border: active ? "none" : "1px solid rgba(255,255,255,0.07)",
                boxShadow: active ? "0 2px 12px rgba(249,115,22,0.4)" : "none",
              }}
            >
              {active ? (
                <span className="text-xs">🔥</span>
              ) : (
                <span className="w-1.5 h-1.5 rounded-full bg-white/15 block" />
              )}
            </motion.div>
          </div>
        ))}
      </div>

      <p className="text-xs text-muted-foreground">
        {USER.streakDays.filter(Boolean).length} / 7 days this week · Keep going!
      </p>
    </motion.div>
  );
}

// ── XP Chart ────────────────────────────────────────────────────────────────────
function XPCard() {
  const total = USER.xpHistory.reduce((s, d) => s + d.xp, 0);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
      className="rounded-2xl border border-border p-5 flex flex-col gap-4 h-full"
      style={{ background: "#16161f" }}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Zap className="w-5 h-5 text-accent fill-accent" />
          <h3 className="font-bold text-foreground text-sm">Total XP Earned</h3>
        </div>
        <span className="text-xs font-mono text-muted-foreground">This week</span>
      </div>

      <div className="flex items-end gap-2">
        <span
          className="text-4xl font-black"
          style={{
            fontFamily: "Outfit, sans-serif",
            background: "linear-gradient(135deg, #f59e0b, #fde68a)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          {USER.totalXP.toLocaleString()}
        </span>
        <span className="text-muted-foreground mb-1.5 text-sm">XP total</span>
      </div>

      <div className="flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
        <TrendingUp className="w-3.5 h-3.5" />
        +{total} XP this week
      </div>

      {/* Area chart */}
      <div className="h-28 -mx-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={USER.xpHistory} margin={{ top: 4, right: 8, left: -24, bottom: 0 }}>
            <defs>
              <linearGradient id="xpGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.02} />
              </linearGradient>
            </defs>
            <XAxis dataKey="day" tick={{ fontSize: 10, fill: "#6b6b82" }} axisLine={false} tickLine={false} />
            <YAxis tick={{ fontSize: 9, fill: "#6b6b82" }} axisLine={false} tickLine={false} />
            <Tooltip
              contentStyle={{ background: "#1e1e2a", border: "1px solid rgba(255,255,255,0.08)", borderRadius: 10, fontSize: 12 }}
              labelStyle={{ color: "#eeeef5", fontWeight: 700 }}
              itemStyle={{ color: "#f59e0b" }}
            />
            <Area
              type="monotone"
              dataKey="xp"
              stroke="#f59e0b"
              strokeWidth={2}
              fill="url(#xpGrad)"
              dot={{ r: 3, fill: "#f59e0b", strokeWidth: 0 }}
              activeDot={{ r: 5, fill: "#fde68a" }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  );
}

// ── Modules Card ────────────────────────────────────────────────────────────────
function ModulesCard() {
  const unlocked = MODULES.filter((m) => m.status !== "locked").length;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="rounded-2xl border border-border p-5 flex flex-col gap-4 h-full"
      style={{ background: "#16161f" }}
    >
      <div className="flex items-center gap-2">
        <BookOpen className="w-5 h-5 text-primary" />
        <h3 className="font-bold text-foreground text-sm">Unlocked Modules</h3>
      </div>

      <div className="flex items-end gap-2">
        <span
          className="text-5xl font-black"
          style={{
            fontFamily: "Outfit, sans-serif",
            background: "linear-gradient(135deg, #7c3aed, #c084fc)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          {unlocked}
        </span>
        <span className="text-muted-foreground mb-2 text-sm">/ {MODULES.length} modules</span>
      </div>

      {/* Module pills */}
      <div className="flex flex-col gap-2">
        {MODULES.map((mod) => (
          <div key={mod.id} className="flex items-center gap-2.5">
            <div
              className="w-1.5 h-1.5 rounded-full flex-shrink-0"
              style={{
                background:
                  mod.status === "complete"
                    ? "#22d3ee"
                    : mod.status === "active"
                    ? "#f97316"
                    : mod.status === "unlocked"
                    ? "#a855f7"
                    : "rgba(255,255,255,0.1)",
              }}
            />
            <span
              className="text-xs flex-1 truncate"
              style={{ color: mod.status === "locked" ? "#3f3f52" : "#a1a1b5" }}
            >
              {mod.title}
            </span>
            {mod.status !== "locked" && (
              <span className="text-[10px] font-mono text-muted-foreground">
                {mod.status === "complete" ? "✓" : mod.status === "active" ? "~" : "·"}
                {" "}{mod.xp} XP
              </span>
            )}
          </div>
        ))}
      </div>
    </motion.div>
  );
}

// ── Achievements ────────────────────────────────────────────────────────────────
const ACHIEVEMENTS = [
  { icon: "⚡", label: "First Spark", desc: "Complete your first quiz", earned: true },
  { icon: "🔥", label: "On Fire", desc: "5-day streak", earned: true },
  { icon: "⚛️", label: "Quantum Leap", desc: "Unlock Quantum Mechanics", earned: true },
  { icon: "🏆", label: "Top 200", desc: "Reach rank #200 globally", earned: true },
  { icon: "💯", label: "Perfect Run", desc: "Score 100% on a quiz", earned: false },
  { icon: "🌌", label: "Relativist", desc: "Complete Special Relativity", earned: false },
];

function AchievementsCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.4 }}
      className="rounded-2xl border border-border p-5 h-full"
      style={{ background: "#16161f" }}
    >
      <div className="flex items-center gap-2 mb-4">
        <Star className="w-5 h-5 text-accent fill-accent" />
        <h3 className="font-bold text-foreground text-sm">Achievements</h3>
        <span className="ml-auto text-xs font-mono text-muted-foreground">
          {ACHIEVEMENTS.filter((a) => a.earned).length} / {ACHIEVEMENTS.length}
        </span>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {ACHIEVEMENTS.map((a) => (
          <div
            key={a.label}
            className="flex flex-col items-center gap-1.5 p-3 rounded-xl text-center transition-all"
            style={{
              background: a.earned ? "rgba(255,255,255,0.04)" : "rgba(255,255,255,0.02)",
              border: `1px solid ${a.earned ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.03)"}`,
              opacity: a.earned ? 1 : 0.35,
            }}
          >
            <span className="text-2xl">{a.icon}</span>
            <span className="text-[10px] font-bold text-foreground leading-tight">{a.label}</span>
            <span className="text-[9px] text-muted-foreground leading-tight hidden sm:block">{a.desc}</span>
          </div>
        ))}
      </div>
    </motion.div>
  );
}

// ── Rank Card ────────────────────────────────────────────────────────────────────
function RankCard() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 }}
      className="rounded-2xl border p-5 relative overflow-hidden"
      style={{
        background: "linear-gradient(135deg, #1a1030 0%, #16161f 100%)",
        border: "1.5px solid rgba(168,85,247,0.2)",
      }}
    >
      <div
        className="absolute -top-8 -right-8 w-32 h-32 rounded-full opacity-15 pointer-events-none"
        style={{ background: "radial-gradient(circle, #a855f7, transparent)" }}
      />
      <div className="flex items-center gap-2 mb-4">
        <Trophy className="w-5 h-5 text-primary" />
        <h3 className="font-bold text-foreground text-sm">Global Rank</h3>
      </div>
      <div className="flex items-end gap-2 mb-1">
        <span
          className="text-5xl font-black"
          style={{
            fontFamily: "Outfit, sans-serif",
            background: "linear-gradient(135deg, #7c3aed, #c084fc)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
          }}
        >
          #{USER.rank}
        </span>
      </div>
      <p className="text-xs text-muted-foreground">Top 15% of all learners</p>
      <div className="mt-4 h-1.5 rounded-full bg-white/6 overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ background: "linear-gradient(90deg, #7c3aed, #a855f7)" }}
          initial={{ width: 0 }}
          animate={{ width: "85%" }}
          transition={{ delay: 0.6, duration: 0.8 }}
        />
      </div>
    </motion.div>
  );
}

// ── Main Profile Page ─────────────────────────────────────────────────────────
export default function Profile() {
  return (
    <div
      className="max-w-6xl mx-auto px-4 sm:px-6 py-8"
      style={{ fontFamily: "Nunito, sans-serif" }}
    >
      {/* Profile hero */}
      <motion.div
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col sm:flex-row items-center sm:items-start gap-5 mb-10 p-6 rounded-2xl border border-border relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #1a1030 0%, #16161f 50%, #0d0d14 100%)" }}
      >
        {/* Ambient glow */}
        <div
          className="absolute -top-12 -left-12 w-48 h-48 rounded-full opacity-10 pointer-events-none"
          style={{ background: "radial-gradient(circle, #a855f7, transparent)" }}
        />

        {/* Avatar */}
        <div className="relative flex-shrink-0">
          <div
            className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl flex items-center justify-center text-3xl font-black border-2"
            style={{
              background: `${USER.tierColor}20`,
              border: `2px solid ${USER.tierColor}60`,
              color: USER.tierColor,
              fontFamily: "Outfit, sans-serif",
            }}
          >
            {USER.avatar}
          </div>
          {/* Tier ring */}
          <div
            className="absolute -bottom-2 left-1/2 -translate-x-1/2 px-3 py-0.5 rounded-full text-[10px] font-black whitespace-nowrap"
            style={{ background: USER.tierColor, color: "#fff" }}
          >
            {USER.tier}
          </div>
        </div>

        {/* Info */}
        <div className="text-center sm:text-left relative z-10">
          <h1 className="text-2xl sm:text-3xl font-black text-foreground" style={{ fontFamily: "Outfit, sans-serif" }}>
            {USER.name}
          </h1>
          <p className="text-muted-foreground text-sm mt-0.5">Member since {USER.joinDate} · B.Sc. Physics</p>

          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 mt-3">
            {[
              { icon: Zap, label: `${USER.totalXP.toLocaleString()} XP`, color: "#f59e0b" },
              { icon: Trophy, label: `Rank #${USER.rank}`, color: "#a855f7" },
              { icon: Flame, label: `${USER.streak}d streak`, color: "#f97316" },
              { icon: BookOpen, label: `${USER.modulesUnlocked} modules`, color: "#22d3ee" },
            ].map(({ icon: Icon, label, color }) => (
              <div
                key={label}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold"
                style={{ background: `${color}12`, border: `1px solid ${color}30`, color }}
              >
                <Icon className="w-3.5 h-3.5 fill-current" />
                {label}
              </div>
            ))}
          </div>
        </div>

        {/* XP progress to next tier */}
        <div className="sm:ml-auto flex flex-col items-center sm:items-end gap-1 min-w-[140px] relative z-10">
          <p className="text-xs text-muted-foreground">Next tier</p>
          <div className="w-full h-2 rounded-full bg-white/6 overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ background: `linear-gradient(90deg, ${USER.tierColor}, #e879f9)` }}
              initial={{ width: 0 }}
              animate={{ width: `${(USER.totalXP / USER.xpToNext) * 100}%` }}
              transition={{ delay: 0.5, duration: 0.8 }}
            />
          </div>
          <p className="text-xs font-mono text-muted-foreground">
            {USER.totalXP.toLocaleString()} / {USER.xpToNext.toLocaleString()} XP
          </p>
        </div>
      </motion.div>

      {/* ── Masonry-style stats grid ── */}
      {/* Desktop: 3 columns, varied heights via row-span */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-auto">

        {/* Row 1: Streak (tall), XP Chart (medium), Rank (short) */}
        <div className="sm:row-span-1">
          <StreakCard />
        </div>
        <div className="sm:row-span-1">
          <XPCard />
        </div>
        <div>
          <RankCard />
        </div>

        {/* Row 2: Modules (medium), Achievements (spans 2 on lg) */}
        <div>
          <ModulesCard />
        </div>
        <div className="lg:col-span-2">
          <AchievementsCard />
        </div>

        {/* Row 3: Quick stats strip */}
        {[
          { label: "Quizzes Completed", value: "34", icon: "📝" },
          { label: "Perfect Scores", value: "11", icon: "💯" },
          { label: "Hours Studied", value: "47h", icon: "⏱️" },
        ].map((stat) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45 }}
            className="rounded-2xl border border-border p-4 flex items-center gap-4"
            style={{ background: "#16161f" }}
          >
            <span className="text-3xl">{stat.icon}</span>
            <div>
              <p className="text-2xl font-black text-foreground" style={{ fontFamily: "Outfit, sans-serif" }}>
                {stat.value}
              </p>
              <p className="text-xs text-muted-foreground">{stat.label}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
