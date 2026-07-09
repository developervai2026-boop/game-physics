export type Module = {
  id: string;
  title: string;
  subtitle: string;
  emoji: string;
  xp: number;
  status: "complete" | "active" | "unlocked" | "locked";
  color: string;
  glow: string;
  lessons: number;
  completedLessons: number;
};

export const MODULES: Module[] = [
  { id: "classical-mechanics", title: "Classical Mechanics", subtitle: "Forces & Motion", emoji: "⚙️", xp: 320, status: "complete", color: "#22d3ee", glow: "#22d3ee40", lessons: 8, completedLessons: 8 },
  { id: "electrodynamics", title: "Electrodynamics", subtitle: "Maxwell's Equations", emoji: "⚡", xp: 420, status: "complete", color: "#818cf8", glow: "#818cf840", lessons: 10, completedLessons: 10 },
  { id: "thermodynamics", title: "Thermodynamics", subtitle: "Heat & Entropy", emoji: "🔥", xp: 380, status: "active", color: "#f97316", glow: "#f9731640", lessons: 9, completedLessons: 5 },
  { id: "quantum-mechanics", title: "Quantum Mechanics", subtitle: "Wave Functions & Operators", emoji: "⚛️", xp: 560, status: "unlocked", color: "#a855f7", glow: "#a855f740", lessons: 12, completedLessons: 0 },
  { id: "statistical-mechanics", title: "Statistical Mechanics", subtitle: "Ensembles & Partition Functions", emoji: "📊", xp: 480, status: "locked", color: "#64748b", glow: "#64748b20", lessons: 10, completedLessons: 0 },
  { id: "special-relativity", title: "Special Relativity", subtitle: "Lorentz Transformations", emoji: "🌌", xp: 440, status: "locked", color: "#64748b", glow: "#64748b20", lessons: 8, completedLessons: 0 },
  { id: "nuclear-physics", title: "Nuclear Physics", subtitle: "Decay & Fission", emoji: "☢️", xp: 500, status: "locked", color: "#64748b", glow: "#64748b20", lessons: 9, completedLessons: 0 },
  { id: "particle-physics", title: "Particle Physics", subtitle: "Standard Model", emoji: "🔬", xp: 600, status: "locked", color: "#64748b", glow: "#64748b20", lessons: 11, completedLessons: 0 },
];

export type Question = {
  id: number;
  concept: string;
  question: string;
  latex?: string;
  options: string[];
  correct: number;
  explanation: string;
  explanationLatex?: string;
  xp: number;
};

export const QUESTIONS: Question[] = [
  {
    id: 1,
    concept: "Wave-Particle Duality",
    question: "The time-dependent Schrödinger equation governs quantum state evolution. For a free particle, which condition must Ψ satisfy?",
    latex: "i\\hbar\\frac{\\partial}{\\partial t}\\Psi(\\mathbf{r},t) = \\hat{H}\\Psi(\\mathbf{r},t)",
    options: ["It must be real-valued everywhere", "It must be square-integrable: ∫|Ψ|² dV = 1", "It must vanish at all boundaries", "It must be time-independent"],
    correct: 1,
    explanation: "A valid quantum wavefunction must be normalizable — the probability of finding the particle somewhere must equal 1.",
    xp: 20,
  },
  {
    id: 2,
    concept: "Electrodynamics",
    question: "Faraday's law in differential form states that a changing magnetic field induces a curl in the electric field. What does this imply?",
    latex: "\\nabla \\times \\mathbf{E} = -\\frac{\\partial \\mathbf{B}}{\\partial t}",
    options: ["Electric fields are always conservative", "A time-varying B field creates a rotational E field", "Magnetic monopoles exist", "E and B fields are always parallel"],
    correct: 1,
    explanation: "∇ × E = −∂B/∂t means that wherever the magnetic field changes in time, a circulating (non-conservative) electric field is induced.",
    explanationLatex: "\\nabla \\times \\mathbf{E} = -\\frac{\\partial \\mathbf{B}}{\\partial t}",
    xp: 20,
  },
  {
    id: 3,
    concept: "Thermodynamics",
    question: "The entropy change for a reversible process is defined as follows. For an irreversible process, this quantity:",
    latex: "dS = \\frac{\\delta Q_{\\text{rev}}}{T}",
    options: ["Is negative", "Equals zero", "Is greater than δQ/T", "Equals δQ/T exactly"],
    correct: 2,
    explanation: "The Clausius inequality states dS ≥ δQ/T. For irreversible processes the inequality is strict — entropy is generated internally.",
    xp: 20,
  },
  {
    id: 4,
    concept: "Special Relativity",
    question: "The relativistic energy-momentum relation for a particle of rest mass m₀ is given. For a massless photon (m₀ = 0), this reduces to:",
    latex: "E^2 = (pc)^2 + (m_0 c^2)^2",
    options: ["E = mc²", "E = pc", "E = p²/2m", "E = hf only"],
    correct: 1,
    explanation: "With m₀ = 0, E² = (pc)², so E = pc. This is consistent with E = hf since p = h/λ and c = fλ.",
    xp: 25,
  },
  {
    id: 5,
    concept: "Quantum Mechanics",
    question: "Heisenberg's uncertainty principle gives a fundamental lower bound on measurement precision. Which pair of observables does it NOT directly constrain?",
    latex: "\\Delta x \\, \\Delta p \\geq \\frac{\\hbar}{2}",
    options: ["Position and momentum", "Energy and time", "Charge and number of particles", "Angle and angular momentum"],
    correct: 2,
    explanation: "The canonical uncertainty relation constrains conjugate pairs like (x, p) and (E, t). Charge and particle number are not a canonically conjugate pair in standard QM.",
    xp: 25,
  },
];

export const USER = {
  name: "Alex Chen",
  avatar: "AC",
  tier: "Quantum Master",
  tierColor: "#a855f7",
  totalXP: 2840,
  xpToNext: 4000,
  rank: 142,
  streak: 7,
  modulesUnlocked: 4,
  totalModules: 8,
  joinDate: "Sep 2024",
  streakDays: [true, true, true, true, false, true, true],
  xpHistory: [
    { day: "Mon", xp: 120 },
    { day: "Tue", xp: 280 },
    { day: "Wed", xp: 200 },
    { day: "Thu", xp: 450 },
    { day: "Fri", xp: 310 },
    { day: "Sat", xp: 520 },
    { day: "Sun", xp: 640 },
  ],
};
