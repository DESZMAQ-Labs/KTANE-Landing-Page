export default function Footer() {
  return (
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
  );
}
