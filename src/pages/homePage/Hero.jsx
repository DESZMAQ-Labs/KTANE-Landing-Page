import logo from "/ktane-logo.png";

export default function Header() {
  return (
    <main className="flex flex-row h-screen w-full">
      <div className="w-1/2 flex justify-center items-center">
        <div className="flex flex-col">
          <h1>REAL WIRES.</h1>
          <h1>REAL TIMER.</h1>
          <h1>REAL PRESSURE.</h1>
        </div>
      </div>

      <div className="w-1/2 flex justify-center items-center">
        {/* Outer card */}
        <div className="relative h-[520px] w-[540px] max-w-[90%] overflow-hidden rounded-2xl border border-orange-900/50 bg-[#1a1a1a] shadow-[0_0_40px_rgba(0,0,0,0.6)]">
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
            <span className="font-bold text-primary">DEVICE CONCEPT / V1.0</span>
            <span className="text-neutral-600">CORE ✦ 05 MODULES</span>
          </div>

          {/* Footer labels (top layer) */}
          <div className="absolute inset-x-0 bottom-0 z-10 grid grid-cols-3 divide-x divide-white/10 border-t border-white/10 bg-base-100/90 font-mono text-xs tracking-widest text-neutral-500 backdrop-blur-sm">
            <div className="py-5 text-center">PHYSICAL INPUTS</div>
            <div className="py-5 text-center">COUNTDOWN</div>
            <div className="py-5 text-center">MODULE BUS</div>
          </div>
        </div>
      </div>
    </main>
  );
}