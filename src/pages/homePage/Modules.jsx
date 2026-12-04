/* ---------- Module icons (inline SVG, no extra dependencies) ---------- */
function WireIcon() {
  return (
    <svg viewBox="0 0 40 40" className="h-9 w-9" fill="none">
      <line x1="8" y1="13" x2="32" y2="13" stroke="#f97316" strokeWidth="2" strokeLinecap="round" />
      <line x1="8" y1="20" x2="32" y2="20" stroke="#f97316" strokeWidth="2" strokeLinecap="round" />
      <line x1="8" y1="27" x2="32" y2="27" stroke="#3b82f6" strokeWidth="2" strokeLinecap="round" />
      <circle cx="8" cy="13" r="2.5" fill="#f97316" />
      <circle cx="32" cy="13" r="2.5" fill="#f97316" />
      <circle cx="8" cy="20" r="2.5" fill="#f97316" />
      <circle cx="32" cy="20" r="2.5" fill="#f97316" />
      <circle cx="8" cy="27" r="2.5" fill="#3b82f6" />
      <circle cx="32" cy="27" r="2.5" fill="#3b82f6" />
    </svg>
  );
}

function ButtonIcon() {
  return (
    <svg viewBox="0 0 40 40" className="h-9 w-9" fill="none">
      <circle cx="20" cy="20" r="14" fill="#431407" stroke="#f97316" strokeWidth="2" />
      <circle cx="20" cy="20" r="9" fill="#ea580c" />
      <circle cx="17" cy="17" r="3" fill="#fb923c" opacity="0.7" />
    </svg>
  );
}

function SimonIcon() {
  return (
    <svg viewBox="0 0 40 40" className="h-9 w-9">
      <polygon points="20,6 6,20 20,20" fill="#22c55e" />
      <polygon points="20,6 34,20 20,20" fill="#f97316" />
      <polygon points="6,20 20,34 20,20" fill="#3b82f6" />
      <polygon points="34,20 20,34 20,20" fill="#ef4444" />
    </svg>
  );
}

function MemoryIcon() {
  return (
    <svg viewBox="0 0 40 40" className="h-9 w-9" fill="none">
      <rect x="6" y="12" width="28" height="16" rx="3" fill="#1e293b" stroke="#3b82f6" strokeWidth="2" />
      <rect x="10" y="17" width="4" height="6" rx="1" fill="#60a5fa" />
      <rect x="16" y="17" width="4" height="6" rx="1" fill="#60a5fa" />
      <rect x="22" y="17" width="4" height="6" rx="1" fill="#60a5fa" />
      <rect x="28" y="17" width="2" height="6" rx="1" fill="#60a5fa" />
      <line x1="12" y1="32" x2="12" y2="34" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
      <line x1="28" y1="32" x2="28" y2="34" stroke="#64748b" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function MorseIcon() {
  return (
    <svg viewBox="0 0 40 40" className="h-9 w-9" fill="#f97316">
      <circle cx="7" cy="20" r="2.5" />
      <circle cx="14" cy="20" r="2.5" />
      <rect x="20" y="17.5" width="10" height="5" rx="2.5" />
      <circle cx="35" cy="20" r="2.5" />
    </svg>
  );
}

/* ---------- Modules section ---------- */
const modules = [
  {
    number: "01",
    title: "Wire Puzzle",
    icon: WireIcon,
    description: "Analyse the wires and determine which ones to cut.",
  },
  {
    number: "02",
    title: "Big Button",
    icon: ButtonIcon,
    description:
      "Make the right decision based on the button's color and instructions.",
  },
  {
    number: "03",
    title: "Simon Says",
    icon: SimonIcon,
    description: "Observe and repeat sequences of flashing colors.",
  },
  {
    number: "04",
    title: "Memory",
    icon: MemoryIcon,
    description: "Remember information and follow changing rules to progress.",
  },
  {
    number: "05",
    title: "Morse Code",
    icon: MorseIcon,
    description: "Decode signals to identify the correct word.",
  },
];

export default function Modules() {
  return (
    <section id="modules" className="w-full scroll-mt-8 px-8 py-24">
      <div className="mx-auto max-w-6xl">
        {/* Heading row */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.3em] text-primary">
              // Planned Module Set
            </p>
            <h2 className="mt-4 text-5xl font-black uppercase tracking-tight text-white">
              Meet the Puzzle Modules
            </h2>
          </div>
        </div>

        {/* Cards */}
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-5">
          {modules.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.number}
                className="overflow-hidden rounded-2xl border border-white/[0.07] bg-white/[0.02] transition-colors hover:border-primary/40"
              >
                {/* Icon area */}
                <div className="relative flex h-32 items-center justify-center">
                  <span className="absolute left-4 top-3 font-mono text-[10px] text-neutral-600">
                    {item.number}
                  </span>
                  <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
                    <Icon />
                  </div>
                </div>

                {/* Text area */}
                <div className="border-t border-white/[0.07] p-5">
                  <h3 className="text-base font-bold text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-neutral-500">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}