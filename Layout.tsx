import { NavLink, Outlet } from "react-router";
import { Map, Brain, User, Zap } from "lucide-react";

export default function Layout() {
  return (
    <div
      className="min-h-screen bg-background text-foreground"
      style={{ fontFamily: "Nunito, sans-serif" }}
    >
      {/* Top nav */}
      <header
        className="sticky top-0 z-40 border-b border-border flex items-center gap-3 px-4 sm:px-6 py-3"
        style={{ background: "rgba(13,13,20,0.92)", backdropFilter: "blur(12px)" }}
      >
        <div className="flex items-center gap-2 mr-auto">
          <div className="w-7 h-7 rounded-lg bg-primary flex items-center justify-center">
            <Zap className="w-4 h-4 text-white fill-white" />
          </div>
          <span className="font-black text-foreground text-sm tracking-wide" style={{ fontFamily: "Outfit, sans-serif" }}>
            PhysicsLab
          </span>
        </div>

        <nav className="flex items-center gap-1">
          {[
            { to: "/", icon: Map, label: "Path" },
            { to: "/quiz", icon: Brain, label: "Quiz" },
            { to: "/profile", icon: User, label: "Profile" },
          ].map(({ to, icon: Icon, label }) => (
            <NavLink
              key={to}
              to={to}
              end
              className={({ isActive }) =>
                `flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-semibold transition-all duration-150 ${
                  isActive
                    ? "bg-primary/15 text-primary"
                    : "text-muted-foreground hover:text-foreground hover:bg-white/6"
                }`
              }
            >
              <Icon className="w-4 h-4" />
              <span className="hidden sm:inline">{label}</span>
            </NavLink>
          ))}
        </nav>

        {/* XP chip */}
        <div
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold"
          style={{ background: "rgba(245,158,11,0.12)", border: "1px solid rgba(245,158,11,0.25)", color: "#f59e0b" }}
        >
          <Zap className="w-3.5 h-3.5 fill-current" />
          2,840 XP
        </div>
      </header>

      <main>
        <Outlet />
      </main>
    </div>
  );
}
