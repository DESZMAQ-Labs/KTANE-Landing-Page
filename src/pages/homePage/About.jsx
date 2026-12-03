const specs = [
  { label: "Core Module", value: "Orange Pi Zero 3" },
  { label: "Puzzle Controllers", value: "Arduino Nano" },
  { label: "Module Communication", value: "RS485" },
  { label: "Web Connectivity", value: "Wi-Fi" },
  { label: "Interface", value: "Browser-based web system" },
  { label: "Planned Puzzle Modules", value: "At least five", badge: "Planned" },
];

export default function About() {
  return (
    <>
      <section id="about" className="w-full scroll-mt-8 px-8 py-24 bg-black/25">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-2 lg:gap-16 ">
          {/* Left: text */}
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.3em] text-primary">
              // Project Overview
            </p>
            <h2 className="mt-4 text-5xl font-black uppercase tracking-tight text-white">
              About KTANE V1.0
            </h2>

            <p className="mt-8 text-lg leading-8 text-neutral-400">
              KTANE V1.0 is a university IoT project developed by DESZMAQ Labs.
              Inspired by cooperative bomb-defusal games, it brings the
              challenge into the physical world through a central controller
              and Arduino puzzle modules. An Arduino-OrangePi based puzzle with
              a web interface connects the physical challenge to game setup,
              status, and results.
            </p>

            <div className="mt-8 border-l-2 border-primary/60 pl-6">
              <p className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-primary">
                Project Objective
              </p>
              <p className="mt-3 text-base leading-7 text-neutral-400">
                The system is designed to connect physical hardware with
                gameplay configuration, time and strike tracking, and a
                leaderboard for recording game performance. The project aims to
                make cooperative puzzle gameplay customizable through
                selectable puzzle modules and adjustable game settings.
              </p>
            </div>
          </div>

          {/* Right: technical concept card */}
          <div className="overflow-hidden rounded-2xl border border-primary/40 bg-white/[0.02] shadow-[0_0_40px_rgba(0,0,0,0.4)]">
            <div className="flex items-start justify-between px-8 py-6">
              <div>
                <p className="font-mono text-sm font-bold uppercase tracking-[0.25em] text-primary">
                  Technical Concept
                </p>
                <p className="mt-1 text-sm text-neutral-500">
                  Proposed architecture and project targets
                </p>
              </div>
              <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary" />
            </div>

            {specs.map((spec) => (
              <div
                key={spec.label}
                className="flex items-center justify-between gap-4 border-t border-white/[0.07] px-8 py-5"
              >
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-neutral-600">
                  {spec.label}
                </span>
                <span className="flex items-center gap-3 text-right text-white">
                  {spec.value}
                  {spec.badge && (
                    <span className="rounded border border-primary/50 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest text-primary">
                      {spec.badge}
                    </span>
                  )}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer bar (no button) */}
      <footer className="w-full border-t border-white/[0.07] px-8 py-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-neutral-600">
            KTANE // Bomb Defusal System
          </p>
          <p className="text-sm text-neutral-600">
            Arduino-OrangePi powered cooperative play
          </p>
        </div>
      </footer>
    </>
  );
}