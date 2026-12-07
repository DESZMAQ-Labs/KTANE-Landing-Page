import logo from "/ktane-logo.png";
import { Link } from "react-router";
import {
  SlidersHorizontal,
  MessagesSquare,
  ClipboardCheck,
} from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Set up the game",
    icon: SlidersHorizontal,
    description:
      "Use the web interface to configure the game, including the time limit, strike limit, and available puzzle modules.",
  },
  {
    number: "02",
    title: "Communicate and solve",
    icon: MessagesSquare,
    description:
      "One player operates the bomb while the other reads the manual to guide them—neither can defuse it without clear communication.",
  },
  {
    number: "03",
    title: "Defuse",
    icon: ClipboardCheck,
    description:
      "Solve the required puzzles and complete the defusal before time runs out. Incorrect actions can add strikes, so the team must coordinate carefully.",
  },
];

function HowItWorks() {
  return (
    <section
      id="how-it-works"
      className="w-full scroll-mt-8 bg-black/25 px-8 pt-16 pb-28"
    >
      <div className="mx-auto max-w-6xl">
        <p className="font-mono text-xs font-bold uppercase tracking-[0.3em] text-primary">
          // Gameplay Protocol
        </p>
        <h2 className="mt-4 text-5xl font-black uppercase tracking-tight text-white">
          How It Works
        </h2>

        <div className="mt-16 grid gap-10 md:grid-cols-3">
          {steps.map((step, i) => {
            const Icon = step.icon;
            const isLast = i === steps.length - 1;

            return (
              <div
                key={step.number}
                className="relative rounded-2xl border border-white/10 bg-white/[0.02] p-8 transition-colors hover:border-primary/40"
              >
                {!isLast && (
                  <span className="absolute -right-10 top-10 hidden h-px w-10 bg-primary/60 md:block" />
                )}

                <div className="flex items-center justify-between">
                  <span className="font-mono text-sm font-bold text-primary">
                    {step.number}
                  </span>
                  <Icon
                    className="h-5 w-5 text-neutral-500"
                    strokeWidth={1.5}
                  />
                </div>

                <h3 className="mt-7 text-2xl font-bold uppercase tracking-tight text-white">
                  {step.title}
                </h3>
                <p className="mt-3 text-base leading-7 text-neutral-400">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default function Header() {
  const scrollToHowItWorks = () => {
    document
      .getElementById("how-it-works")
      ?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <main className="flex flex-row h-screen w-full">
        <div className="w-1/2 flex justify-center items-center px-8">
          <div className="flex flex-col gap-8 max-w-xl">
            {/* Eyebrow with line */}
            <div className="flex items-center gap-4 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-primary">
              <span className="flex items-center gap-2">
                <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
                KTANE V1.0
              </span>
              <span className="text-neutral-600">/</span>
              <span className="whitespace-nowrap">
                Cooperative Hardware Puzzle
              </span>
              <span className="h-px flex-1 bg-gradient-to-r from-primary/60 to-transparent" />
            </div>

            {/* Headline */}
            <h1 className="space-y-1 text-6xl xl:text-7xl font-black leading-[0.95] tracking-tight text-white">
              <span className="block">REAL WIRES.</span>
              <span className="block">REAL TIMER.</span>
              <span className="block text-primary">REAL PRESSURE.</span>
            </h1>

            {/* Description */}
            <div className="space-y-2 text-lg leading-relaxed text-neutral-400">
              <p>One player faces the device. The other reads the manual.</p>
              <p>
                <span className="text-white">Communicate</span>, solve every
                module, and beat the countdown.
              </p>
            </div>

            {/* Buttons */}
            <div className="flex flex-row gap-3 pt-2">
              <Link to="/get-started" className="btn btn-primary px-8">
                Get Started →
              </Link>
              <button
                onClick={scrollToHowItWorks}
                className="btn btn-outline btn-primary border-2 px-8"
              >
                How it Works
              </button>
            </div>

            {/* Stats */}
            <div className="mt-4 flex gap-10 border-t border-white/10 pt-8">
              {[
                { value: "02", label: "Player Roles" },
                { value: "05", label: "Modules" },
                { value: "01", label: "Shared Goal" },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col gap-1">
                  <span className="font-mono text-2xl font-bold text-primary">
                    {stat.value}
                  </span>
                  <span className="text-xs uppercase tracking-widest text-neutral-500">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="w-1/2 flex justify-center items-center pb-9">
          {/* Outer card */}
          <div className="relative h-[520px] w-[540px] max-w-[90%] overflow-hidden rounded-2xl border border-primary/45 bg-[#1a1a1a] shadow-[0_0_40px_rgba(0,0,0,0.6)]">
            {/* Iframe fills the whole card (bottom layer) */}
            <iframe
              title="3D Model"
              className="absolute inset-0 z-0 h-full w-full"
              src="https://sketchfab.com/models/3f8a27d105694fc69bf1a71b881dd390/embed?autostart=1&ui_hint=0&dnt=1&ui_infos=0&ui_controls=0&ui_stop=0"
              style={{ border: 0 }}
              allow="autoplay; fullscreen; xr-spatial-tracking"
              allowFullScreen
            />

            {/* Header bar (top layer) */}
            <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between border-b border-white/10 bg-base-100/90 px-6 py-4 font-mono text-xs tracking-widest backdrop-blur-sm">
              <span className="font-bold text-primary">
                DEVICE CONCEPT / V1.0
              </span>
              <span className="text-neutral-600">CORE ✦ 05 MODULES</span>
            </div>

            {/* Footer labels (top layer) */}
            <div className="absolute inset-x-0 bottom-0 z-10 grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 bg-base-100/90 font-mono text-xs tracking-widest text-neutral-500 backdrop-blur-sm">
              <div className="py-5 text-center">
                UNOFFICIAL PHYSICAL ADAPTATION
              </div>
              <div className="py-5 text-center">INSPIRED BY KTANE</div>
              <div className="py-5 text-center">
                ENGINEERED BY DESZMAQ SOLUTIONS
              </div>
            </div>
          </div>
        </div>
      </main>

      <HowItWorks />
    </>
  );
}
