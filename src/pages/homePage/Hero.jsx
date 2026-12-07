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

  const stats = [
    { value: "02", label: "Player Roles" },
    { value: "05", label: "Modules" },
    { value: "01", label: "Shared Goal" },
  ];

  return (
    <>
      <main className="flex min-h-screen w-full flex-col lg:flex-row">
        {/* Left Content */}
        <div className="flex w-full items-center justify-center px-5 py-16 sm:px-8 sm:py-20 lg:w-1/2 lg:px-10 lg:py-12">
          <div className="flex w-full max-w-xl flex-col gap-7 sm:gap-8">
            {/* Eyebrow */}
            <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-primary sm:gap-4 sm:text-xs sm:tracking-[0.25em]">
              <span className="flex shrink-0 items-center gap-2">
                <span className="h-2 w-2 animate-pulse rounded-full bg-primary" />
                KTANE V1.0
              </span>

              <span className="text-neutral-600">/</span>

              <span className="whitespace-nowrap">
                Cooperative Hardware Puzzle
              </span>

              <span className="hidden h-px flex-1 bg-gradient-to-r from-primary/60 to-transparent sm:block" />
            </div>

            {/* Headline */}
            <h1 className="text-5xl font-black leading-[0.95] tracking-tight text-white sm:text-6xl xl:text-7xl">
              <span className="block">REAL WIRES.</span>
              <span className="block">REAL TIMER.</span>
              <span className="block text-primary">REAL PRESSURE.</span>
            </h1>

            {/* Description */}
            <div className="space-y-2 text-base leading-relaxed text-neutral-400 sm:text-lg">
              <p>One player faces the device. The other reads the manual.</p>

              <p>
                <span className="text-white">Communicate</span>, solve every
                module, and beat the countdown.
              </p>
            </div>

            {/* Buttons */}
            <div className="flex flex-col gap-3 pt-1 sm:flex-row">
              <Link
                to="/get-started"
                className="btn btn-primary w-full px-8 sm:w-auto"
              >
                Get Started →
              </Link>

              <button
                onClick={scrollToHowItWorks}
                className="btn btn-outline btn-primary w-full border-2 px-8 sm:w-auto"
              >
                How it Works
              </button>
            </div>

            {/* Stats */}
            <div className="mt-3 grid grid-cols-3 gap-3 border-t border-white/10 pt-6 sm:mt-4 sm:gap-10 sm:pt-8">
              {stats.map((stat) => (
                <div key={stat.label} className="flex flex-col gap-1">
                  <span className="font-mono text-2xl font-bold text-primary sm:text-3xl">
                    {stat.value}
                  </span>

                  <span className="text-[9px] uppercase tracking-wider text-neutral-500 sm:text-xs sm:tracking-widest">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Content / 3D Model */}
        <div className="flex w-full items-center justify-center px-5 pb-16 sm:px-8 lg:w-1/2 lg:px-6 lg:pb-12">
          <div className="relative h-[380px] w-full max-w-[540px] overflow-hidden rounded-2xl border border-primary/45 bg-[#1a1a1a] shadow-[0_0_40px_rgba(0,0,0,0.6)] sm:h-[460px] lg:h-[520px]">
            {/* 3D Model */}
            <iframe
              title="3D Model"
              className="absolute inset-0 z-0 h-full w-full"
              src="https://sketchfab.com/models/3f8a27d105694fc69bf1a71b881dd390/embed?autostart=1&ui_hint=0&dnt=1&ui_infos=0&ui_controls=0&ui_stop=0"
              style={{ border: 0 }}
              allow="autoplay; fullscreen; xr-spatial-tracking"
              allowFullScreen
            />

            {/* Header Bar */}
            <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-between gap-2 border-b border-white/10 bg-base-100/90 px-3 py-3 font-mono text-[9px] tracking-wider backdrop-blur-sm sm:px-6 sm:py-4 sm:text-xs sm:tracking-widest">
              <span className="font-bold text-primary">
                DEVICE CONCEPT / V1.0
              </span>

              <span className="whitespace-nowrap text-neutral-600">
                CORE ✦ 05 MODULES
              </span>
            </div>

            {/* Footer */}
            <div className="absolute inset-x-0 bottom-0 z-10 grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 bg-base-100/90 font-mono text-[7px] leading-relaxed tracking-wide text-neutral-500 backdrop-blur-sm sm:text-[9px] sm:tracking-wider md:text-[10px]">
              <div className="flex items-center justify-center px-1 py-3 text-center sm:py-5">
                UNOFFICIAL PHYSICAL ADAPTATION
              </div>

              <div className="flex items-center justify-center px-1 py-3 text-center sm:py-5">
                INSPIRED BY KTANE
              </div>

              <div className="flex items-center justify-center px-1 py-3 text-center sm:py-5">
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
