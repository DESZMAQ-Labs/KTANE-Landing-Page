import { useMemo, useState } from "react";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Cable,
  Check,
  CheckCircle2,
  CircleHelp,
  ClipboardCheck,
  ExternalLink,
  Globe2,
  Monitor,
  Network,
  PackageCheck,
  Power,
  Image as ImageIcon,
  Puzzle,
  Router,
  ShieldAlert,
  Signal,
  Wifi,
  XCircle,
} from "lucide-react";
import TechnicalLabel from "../../components/TechnicalLabel";

const steps = [
  { number: "01", title: "Prepare the system", icon: PackageCheck },
  { number: "02", title: "Connect the hardware", icon: Cable },
  { number: "03", title: "Join the Core AP", icon: Wifi },
  { number: "04", title: "Open the interface", icon: Monitor },
  { number: "05", title: "Optional network setup", icon: Globe2 },
  { number: "06", title: "Verify and start", icon: ClipboardCheck },
];

const equipment = [
  "KTANE Core Module",
  "At least one compatible puzzle module",
  "Project-approved module cables and power supply",
  "A phone, tablet, or computer with Wi-Fi",
];

const statusPresentation = {
  active: {
    label: "Active",
    icon: CheckCircle2,
    className: "border-emerald-500/35 bg-emerald-500/10 text-emerald-300",
  },
  "not-detected": {
    label: "Not detected",
    icon: XCircle,
    className: "border-red-500/35 bg-red-500/10 text-red-300",
  },
  initializing: {
    label: "Initializing",
    icon: Signal,
    className: "border-amber-500/35 bg-amber-500/10 text-amber-200",
  },
  error: {
    label: "Error",
    icon: AlertTriangle,
    className: "border-red-500/35 bg-red-500/10 text-red-300",
  },
};

function InfoRow({ label, value, mono = false }) {
  return (
    <div className="flex flex-col gap-2 border-b border-white/[0.07] py-4 last:border-b-0 sm:flex-row sm:items-center sm:justify-between">
      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500">
        {label}
      </span>
      <span
        className={`break-all text-sm text-neutral-200 sm:text-right ${
          mono ? "font-mono" : ""
        }`}
      >
        {value}
      </span>
    </div>
  );
}

function InstructionLine({ number, title, children }) {
  return (
    <li className="grid grid-cols-[2rem_minmax(0,1fr)] gap-4">
      <span className="flex h-8 w-8 items-center justify-center border border-primary/35 bg-primary/[0.07] font-mono text-xs font-bold text-primary">
        {number}
      </span>
      <div className="min-w-0 pb-5">
        <h3 className="text-sm font-bold uppercase tracking-wide text-white">
          {title}
        </h3>
        <div className="mt-2 text-sm leading-7 text-neutral-400">
          {children}
        </div>
      </div>
    </li>
  );
}

function Notice({ tone = "info", title, children }) {
  const styles = {
    info: "border-sky-500/30 bg-sky-500/[0.06]",
    warning: "border-primary/35 bg-primary/[0.06]",
    danger: "border-red-500/35 bg-red-500/[0.06]",
  };
  const Icon =
    tone === "danger"
      ? ShieldAlert
      : tone === "warning"
        ? AlertTriangle
        : CircleHelp;

  return (
    <div className={`flex gap-3 border p-4 ${styles[tone]}`}>
      <Icon
        className="mt-0.5 h-4 w-4 shrink-0 text-primary"
        aria-hidden="true"
      />
      <div>
        <h3 className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-white">
          {title}
        </h3>
        <div className="mt-2 text-sm leading-6 text-neutral-400">
          {children}
        </div>
      </div>
    </div>
  );
}

function PlaceholderValue({ children }) {
  return (
    <span className="font-mono text-xs uppercase tracking-wider text-amber-200">
      {children}
    </span>
  );
}

function StepContent({
  activeStep,
  coreApSsid,
  localInterfaceUrl,
  modules,
  activeModuleCount,
  onOpenNetworkSettings,
  onStartGame,
  startMessage,
}) {
  switch (activeStep) {
    case 0:
      return (
        <div className="space-y-7">
          <div>
            <TechnicalLabel>01 / Readiness check</TechnicalLabel>
            <h2 className="mt-3 text-3xl font-black uppercase leading-tight tracking-tight text-white sm:text-4xl">
              Prepare the system.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-neutral-400">
              Gather the required hardware and a Wi-Fi-capable device before
              powering up KTANE. Local gameplay does not require internet
              access.
            </p>
          </div>

          <div className="border border-white/10 bg-black/20">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <h3 className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-white">
                Equipment checklist
              </h3>
              <span className="font-mono text-[10px] text-neutral-500">
                REQUIRED ITEMS
              </span>
            </div>
            <ul className="divide-y divide-white/[0.06] px-5">
              {equipment.map((item, index) => (
                <li key={item} className="flex items-start gap-3 py-4">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border border-primary/40 text-primary">
                    <Check className="h-3 w-3" aria-hidden="true" />
                  </span>
                  <span className="text-sm leading-6 text-neutral-300">
                    {item}
                  </span>
                  <span className="ml-auto pl-3 font-mono text-[10px] text-neutral-600">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <InfoRow label="Core computer" value="Orange Pi Zero 3" />
            <InfoRow label="Puzzle controllers" value="Arduino Nano" />
            <InfoRow label="Module communication" value="RS485" />
            <InfoRow label="Game access" value="Browser-based interface" />
          </div>

          <Notice tone="warning" title="Before connecting power">
            The supplied project files do not specify whether modules may be
            connected while powered, nor do they include a complete wiring or
            power-up procedure. Follow the approved KTANE hardware guide and
            confirm the required power-off connection sequence before assembly.
            Do not guess connector pinouts or power ratings.
          </Notice>
        </div>
      );

    case 1:
      return (
        <div className="space-y-7">
          <div>
            <TechnicalLabel>02 / Physical assembly</TechnicalLabel>
            <h2 className="mt-3 text-3xl font-black uppercase leading-tight tracking-tight text-white sm:text-4xl">
              Connect the hardware.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-neutral-400">
              Assemble the Core Module and puzzle modules using the system's
              documented wiring layout. The controller network is described as
              RS485 in the project overview.
            </p>
          </div>

          <ol className="space-y-2">
            <InstructionLine number="01" title="Identify the module ports">
              Check the labels and connector layout on the Core Module and each
              compatible puzzle module. Use the official wiring reference for
              the correct connection points.
            </InstructionLine>
            <InstructionLine number="02" title="Connect the puzzle modules">
              Connect the selected modules to the Core Module according to the
              documented RS485 wiring arrangement. Do not infer the pinout from
              connector appearance alone.
            </InstructionLine>
            <InstructionLine number="03" title="Inspect every connection">
              Check that cables are seated and that the module arrangement
              matches the hardware guide before applying power.
            </InstructionLine>
            <InstructionLine number="04" title="Apply power and allow boot">
              Connect the approved power supply and allow the Core Module to
              initialize. The exact boot duration is not specified in the
              supplied files; wait for the system's documented ready indication.
            </InstructionLine>
          </ol>

          <Notice tone="danger" title="Hardware sequence requires confirmation">
            No wiring diagram, connector pinout, supply rating, or definitive
            power-up sequence was included in the supplied source snapshot.
            Confirm these details against the actual hardware documentation
            before using this guide as an assembly procedure.
          </Notice>
        </div>
      );

    case 2:
      return (
        <div className="space-y-7">
          <div>
            <TechnicalLabel>03 / Direct wireless connection</TechnicalLabel>
            <h2 className="mt-3 text-3xl font-black uppercase leading-tight tracking-tight text-white sm:text-4xl">
              Join the Core AP.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-neutral-400">
              After booting, the Core Module creates its own Wi-Fi access point.
              Connect your phone, tablet, or computer directly to that network
              to reach the local game interface.
            </p>
          </div>

          <ol className="space-y-2">
            <InstructionLine number="01" title="Open Wi-Fi settings">
              On the device you will use to control KTANE, open its available
              wireless networks.
            </InstructionLine>
            <InstructionLine number="02" title="Select the Core Module network">
              Find the access point broadcast by the KTANE Core Module and
              select it. The exact network name must be confirmed from the
              hardware or firmware configuration.
            </InstructionLine>
            <InstructionLine
              number="03"
              title="Connect and remain on the network"
            >
              Enter the Core AP password only if the configured access point
              requires one. Return to the browser after the device reports that
              it is connected.
            </InstructionLine>
          </ol>

          <div className="border border-white/10 bg-black/25 p-5">
            <div className="flex items-center gap-3">
              <Router className="h-5 w-5 text-primary" aria-hidden="true" />
              <h3 className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-white">
                Core access point details
              </h3>
            </div>
            <div className="mt-3">
              <InfoRow
                label="Core AP SSID"
                value={
                  coreApSsid || (
                    <PlaceholderValue>
                      Requires hardware confirmation
                    </PlaceholderValue>
                  )
                }
                mono
              />
              <InfoRow
                label="Core AP password"
                value={
                  <PlaceholderValue>
                    Not supplied / confirm configuration
                  </PlaceholderValue>
                }
                mono
              />
              <InfoRow
                label="Connection type"
                value="Direct Wi-Fi access point"
              />
            </div>
          </div>

          <Notice title="No internet required">
            Your device may report that this Wi-Fi network has no internet
            connection. That is expected for a direct local connection. Choose
            to remain connected to the KTANE network when your device asks.
          </Notice>
        </div>
      );

    case 3:
      return (
        <div className="space-y-7">
          <div>
            <TechnicalLabel>04 / Local browser access</TechnicalLabel>
            <h2 className="mt-3 text-3xl font-black uppercase leading-tight tracking-tight text-white sm:text-4xl">
              Open the game interface.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-neutral-400">
              Once your device is connected to the Core AP, open a browser and
              navigate to the local KTANE interface using the address configured
              for your hardware build.
            </p>
          </div>

          <div className="border border-primary/30 bg-primary/[0.05] p-5 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <Monitor className="h-5 w-5 text-primary" aria-hidden="true" />
                <TechnicalLabel>Local interface address</TechnicalLabel>
              </div>
              <span className="border border-primary/30 px-2 py-1 font-mono text-[9px] uppercase tracking-widest text-primary">
                Configure before release
              </span>
            </div>
            <div className="mt-5 break-all border border-white/10 bg-black/40 px-4 py-4 font-mono text-sm text-white">
              {localInterfaceUrl || "[LOCAL KTANE ADDRESS — TO BE CONFIRMED]"}
            </div>
            {localInterfaceUrl ? (
              <a
                href={localInterfaceUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-4 inline-flex min-h-11 items-center gap-2 border border-primary px-4 py-2 text-sm font-bold text-primary transition-colors hover:bg-primary hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              >
                Open local interface{" "}
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : (
              <p className="mt-3 text-xs leading-6 text-neutral-500">
                The supplied files do not define a local IP address, hostname,
                port, QR code, or discovery method. Replace this placeholder
                only after confirming the actual deployment configuration.
              </p>
            )}
          </div>

          <div>
            <TechnicalLabel>
              Troubleshooting / If the interface does not load
            </TechnicalLabel>
            <div className="mt-3 divide-y divide-white/[0.07] border-y border-white/[0.07]">
              <InfoRow
                label="Core Module still booting"
                value="Wait for the documented ready indication, then retry."
              />
              <InfoRow
                label="Device left the Core AP"
                value="Reconnect to the KTANE access point and remain connected without internet."
              />
              <InfoRow
                label="VPN or private relay active"
                value="Temporarily disable it and retry local access."
              />
              <InfoRow
                label="Mobile data / auto-switching"
                value="Disable automatic network switching or mobile-data fallback during setup."
              />
              <InfoRow
                label="Still unavailable"
                value="Recheck power, cable seating, AP connection, and the confirmed local address."
              />
            </div>
          </div>
        </div>
      );

    case 4:
      return (
        <div className="space-y-7">
          <div>
            <TechnicalLabel>05 / Optional connectivity</TechnicalLabel>
            <h2 className="mt-3 text-3xl font-black uppercase leading-tight tracking-tight text-white sm:text-4xl">
              Configure another network.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-neutral-400">
              This step is optional. The Core Module can host the local game
              interface through its own access point; destination Wi-Fi is only
              needed for network features that depend on another network.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div className="border border-primary/35 bg-primary/[0.05] p-5">
              <Wifi className="h-5 w-5 text-primary" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-black uppercase text-white">
                Core Module AP
              </h3>
              <p className="mt-2 text-sm leading-6 text-neutral-400">
                The direct Wi-Fi network created by KTANE. Use it first to
                connect your phone, tablet, or computer to the local system.
              </p>
              <span className="mt-5 inline-block border border-primary/30 px-2 py-1 font-mono text-[9px] uppercase tracking-widest text-primary">
                Initial connection
              </span>
            </div>
            <div className="border border-white/10 bg-black/20 p-5">
              <Network
                className="h-5 w-5 text-neutral-400"
                aria-hidden="true"
              />
              <h3 className="mt-4 text-lg font-black uppercase text-white">
                Destination Wi-Fi
              </h3>
              <p className="mt-2 text-sm leading-6 text-neutral-400">
                The separate network the Core Module may join after you enter
                its SSID and password in the local interface's network setup.
              </p>
              <span className="mt-5 inline-block border border-white/15 px-2 py-1 font-mono text-[9px] uppercase tracking-widest text-neutral-400">
                Optional configuration
              </span>
            </div>
          </div>

          <ol className="space-y-2">
            <InstructionLine
              number="01"
              title="Open Network Setup in the local interface"
            >
              Use the network configuration area provided by the running KTANE
              interface. This page does not submit network credentials.
            </InstructionLine>
            <InstructionLine
              number="02"
              title="Enter the destination network details"
            >
              Enter the destination Wi-Fi SSID and password in the local
              interface's actual configuration form.
            </InstructionLine>
            <InstructionLine number="03" title="Wait for a confirmed result">
              The Core Module will attempt to join the destination network. Use
              the response from the real system to determine whether it
              connected successfully; do not treat a submitted form as proof of
              connection.
            </InstructionLine>
          </ol>

          {onOpenNetworkSettings ? (
            <button
              type="button"
              onClick={onOpenNetworkSettings}
              className="inline-flex min-h-12 items-center gap-3 bg-primary px-5 py-3 text-sm font-bold text-black transition-colors hover:bg-orange-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              Open Network Setup{" "}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          ) : (
            <Notice title="Network setup integration not connected here">
              No Wi-Fi configuration endpoint or network-setup route was
              included in the supplied files. Configure destination Wi-Fi from
              the local interface only when that real feature is available. This
              guide does not collect, store, or transmit your password.
            </Notice>
          )}

          <Notice tone="warning" title="Offline play remains available">
            Internet access and destination Wi-Fi are not prerequisites for a
            local game. Keep the Core AP and destination Wi-Fi as separate
            concepts when configuring or troubleshooting the system.
          </Notice>
        </div>
      );

    case 5: {
      const moduleListAvailable = Array.isArray(modules);
      const canStartGame = activeModuleCount !== null && activeModuleCount >= 1;

      return (
        <div className="space-y-7">
          <div>
            <TechnicalLabel>06 / System verification</TechnicalLabel>
            <h2 className="mt-3 text-3xl font-black uppercase leading-tight tracking-tight text-white sm:text-4xl">
              Verify. Then start.
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-7 text-neutral-400">
              Check the puzzle module states before beginning. At least one
              active puzzle module is required. Network connectivity is reported
              separately and must not determine whether local gameplay can
              start.
            </p>
          </div>

          <div className="border border-white/10 bg-black/20">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
              <div className="flex items-center gap-3">
                <Puzzle className="h-5 w-5 text-primary" aria-hidden="true" />
                <h3 className="font-mono text-xs font-bold uppercase tracking-[0.18em] text-white">
                  Puzzle module status
                </h3>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">
                {moduleListAvailable
                  ? "LIVE DATA PROVIDED"
                  : "AWAITING INTEGRATION"}
              </span>
            </div>

            {moduleListAvailable && modules.length > 0 ? (
              <ul
                className="divide-y divide-white/[0.06] px-5"
                aria-live="polite"
              >
                {modules.map((module, index) => {
                  const normalizedStatus = String(
                    module.status || "unknown",
                  ).toLowerCase();
                  const status = statusPresentation[normalizedStatus] || {
                    label: "Unknown",
                    icon: CircleHelp,
                    className:
                      "border-white/15 bg-white/[0.04] text-neutral-300",
                  };
                  const StatusIcon = status.icon;
                  return (
                    <li
                      key={module.id ?? `${module.name ?? "module"}-${index}`}
                      className="flex flex-wrap items-center justify-between gap-3 py-4"
                    >
                      <span className="text-sm text-neutral-200">
                        {module.name || `Puzzle module ${index + 1}`}
                      </span>
                      <span
                        className={`inline-flex items-center gap-2 border px-3 py-1.5 font-mono text-[10px] uppercase tracking-wider ${status.className}`}
                      >
                        <StatusIcon
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                        {status.label}
                      </span>
                    </li>
                  );
                })}
              </ul>
            ) : moduleListAvailable ? (
              <p
                className="px-5 py-6 text-sm leading-6 text-neutral-400"
                aria-live="polite"
              >
                No puzzle modules were reported by the connected status source.
              </p>
            ) : (
              <div className="px-5 py-6">
                <p className="text-sm leading-6 text-neutral-300">
                  Live module detection is not connected to this website guide.
                  No hardware status is being assumed.
                </p>
                <p className="mt-2 font-mono text-[10px] uppercase tracking-wider text-neutral-500">
                  Status API: not configured in supplied source
                </p>
              </div>
            )}

            <div className="grid gap-3 border-t border-white/10 px-5 py-4 sm:grid-cols-2">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">
                  Active puzzle modules
                </span>
                <p className="mt-2 text-xl font-black text-white">
                  {activeModuleCount === null ? "—" : activeModuleCount}
                </p>
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">
                  Network requirement
                </span>
                <p className="mt-2 text-sm font-bold text-emerald-300">
                  Not required for local play
                </p>
              </div>
            </div>
          </div>

          <div className="border border-white/10 bg-black/25 p-5 sm:p-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <TechnicalLabel>Ready check</TechnicalLabel>
                <h3 className="mt-2 text-xl font-black uppercase text-white">
                  {canStartGame
                    ? "System meets module requirement"
                    : "Waiting for an active module"}
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-6 text-neutral-400">
                  {canStartGame
                    ? "At least one active puzzle module is reported. The local game can proceed without internet or destination Wi-Fi."
                    : "Start Game stays unavailable until the hardware status source reports at least one active puzzle module."}
                </p>
              </div>
              <button
                type="button"
                disabled={!canStartGame}
                onClick={() => {
                  if (canStartGame && typeof onStartGame === "function") {
                    onStartGame();
                  }
                }}
                className="inline-flex min-h-12 shrink-0 items-center justify-center gap-3 bg-primary px-6 py-3 text-sm font-bold text-black transition-colors hover:bg-orange-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary disabled:cursor-not-allowed disabled:border disabled:border-white/10 disabled:bg-white/[0.04] disabled:text-neutral-600 disabled:hover:bg-white/[0.04]"
              >
                Start Game <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            {startMessage ? (
              <p
                className="mt-4 border-t border-white/10 pt-4 text-sm text-amber-200"
                role="status"
                aria-live="polite"
              >
                {startMessage}
              </p>
            ) : null}
            {!moduleListAvailable ? (
              <p className="mt-4 border-t border-white/10 pt-4 text-xs leading-6 text-neutral-500">
                This route is part of the promotional website snapshot. Connect
                the local game's real module-status source and start-game
                handler before enabling game launch in the separate game
                interface.
              </p>
            ) : null}
          </div>
        </div>
      );
    }

    default:
      return null;
  }
}

/**
 * Reusable KTANE setup guide.
 *
 * Integration props are deliberately optional because the supplied source
 * snapshot does not include the hardware/network API contract.
 *
 * modules: null (not integrated) or [{ id, name, status }]
 *   status values: active | not-detected | initializing | error
 * coreApSsid: confirmed SSID broadcast by the Core Module
 * localInterfaceUrl: confirmed local interface URL, including scheme if needed
 * onOpenNetworkSettings: callback to the real local Network Setup screen
 * onStartGame: callback to the existing Game Customization route/action
 */
export default function GetStartedPage({
  videoSrc = "/media/ktane-preview-test.mp4",
  interfacePreviewSrc = "",
  modules = null,
  coreApSsid = null,
  localInterfaceUrl = null,
  onOpenNetworkSettings,
  onStartGame,
}) {
  const [activeStep, setActiveStep] = useState(0);
  const [startMessage, setStartMessage] = useState("");

  const activeModuleCount = useMemo(() => {
    if (!Array.isArray(modules)) return null;
    return modules.filter(
      (module) => String(module.status || "").toLowerCase() === "active",
    ).length;
  }, [modules]);

  const CurrentIcon = steps[activeStep].icon;
  const progress = ((activeStep + 1) / steps.length) * 100;

  const goToStep = (nextStep) => {
    setActiveStep(Math.max(0, Math.min(steps.length - 1, nextStep)));
    setStartMessage("");
  };

  const handleStartGame = () => {
    if (activeModuleCount === null || activeModuleCount < 1) return;
    if (typeof onStartGame === "function") {
      setStartMessage("");
      onStartGame();
      return;
    }
    setStartMessage(
      "An active module is detected, but this host has not connected its Game Customization launch action.",
    );
  };

  return (
    <main className="relative z-10 mx-5 min-h-screen max-w-[1480px] px-5 pb-24 pt-28 sm:px-8 lg:px-10">
      {/* Reference-inspired product hero: media on the left, headline and details on the right. */}
      <section className="grid items-center gap-12 border-b border-white/[0.08] pb-20 pt-5 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12 xl:gap-16">
        <div className="min-w-0 space-y-4">
          <div className="relative overflow-hidden border border-white/15 bg-black shadow-[0_18px_55px_rgba(0,0,0,0.38)]">
            <div className="pointer-events-none absolute left-4 top-4 z-10 border border-white/20 bg-black/75 px-3 py-2 font-mono text-[9px] font-bold uppercase tracking-[0.18em] text-white backdrop-blur-sm sm:left-5 sm:top-5">
              Device Demonstration / Test Clip
            </div>
            <video
              className="block aspect-video w-full bg-[#101111] object-cover"
              controls
              playsInline
              preload="metadata"
              aria-label="KTANE temporary test video preview"
            >
              <source src={videoSrc} type="video/mp4" />
              Your browser does not support embedded video.
            </video>
          </div>

          <div className="relative aspect-video overflow-hidden border border-white/15 bg-[#151616]">
            {interfacePreviewSrc ? (
              <img
                src={interfacePreviewSrc}
                alt="KTANE game interface preview"
                className="h-full w-full object-cover"
                loading="lazy"
              />
            ) : (
              <div
                className="absolute inset-0 flex flex-col items-center justify-center px-5 text-center"
                style={{
                  backgroundImage:
                    "linear-gradient(rgba(255,255,255,.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.035) 1px, transparent 1px)",
                  backgroundSize: "28px 28px",
                }}
              >
                <div className="flex h-14 w-14 items-center justify-center border border-primary/35 bg-primary/[0.06] text-primary">
                  <ImageIcon className="h-6 w-6" aria-hidden="true" />
                </div>
                <p className="mt-4 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-primary">
                  Game Interface / Image Slot
                </p>
                <p className="mt-2 text-lg font-bold uppercase tracking-wide text-white sm:text-xl">
                  Your screenshot goes here
                </p>
                <p className="mt-2 max-w-md text-xs leading-6 text-neutral-500">
                  This area is intentionally empty until you add your own KTANE
                  interface image.
                </p>
              </div>
            )}
          </div>
          <p className="font-mono text-[9px] uppercase tracking-[0.2em] text-neutral-600 sm:text-[10px]">
            Device Preview / Temporary Test Video / Interface Screenshot Slot
          </p>
        </div>

        <div className="flex min-w-0 flex-col justify-center py-3 lg:py-8">
          <TechnicalLabel>KTANE V1.0 / Physical Game System</TechnicalLabel>
          <h1 className="mt-6 max-w-2xl text-5xl font-black uppercase leading-[0.98] tracking-tight text-white sm:text-6xl xl:text-7xl">
            Cooperative pressure, built for the table.
          </h1>
          <p className="mt-7 max-w-2xl text-base leading-8 text-neutral-400 sm:text-lg">
            KTANE V1.0 is a physical cooperative puzzle device supported by a
            browser-based web interface and bomb manual. One player operates the
            hardware while the other interprets the manual, making clear
            communication the most important tool in the room.
          </p>

          <div className="mt-8 border-y border-white/10 py-6">
            <TechnicalLabel>Product Details</TechnicalLabel>
            <ul className="mt-5 grid gap-x-7 gap-y-4 sm:grid-cols-2">
              {[
                "Physical puzzle device",
                "Five puzzle modules",
                "Bomb manual",
                "Browser-based web interface",
                "Cooperative two-player gameplay",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 text-sm leading-6 text-neutral-300"
                >
                  <span
                    className="mt-2 h-2 w-2 shrink-0 bg-primary"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <button
            type="button"
            onClick={() =>
              document.getElementById("setup-sequence")?.scrollIntoView({
                behavior: window.matchMedia("(prefers-reduced-motion: reduce)")
                  .matches
                  ? "auto"
                  : "smooth",
                block: "start",
              })
            }
            className="mt-8 inline-flex min-h-14 w-full items-center justify-center gap-3 bg-primary px-6 py-4 text-base font-bold text-black transition-colors hover:bg-orange-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary sm:w-fit sm:min-w-[260px] rounded-md"
          >
            Begin System Setup{" "}
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </button>
          <p className="mt-4 text-center text-xs text-neutral-600 sm:text-left">
            Local gameplay is available offline when at least one puzzle module
            is active.
          </p>
        </div>
      </section>

      <section className="grid gap-10 border-b border-white/[0.08] py-20 lg:grid-cols-[0.72fr_1.28fr] lg:items-center lg:gap-14">
        <div>
          <TechnicalLabel>// What to expect</TechnicalLabel>
          <h2 className="mt-5 max-w-xl text-4xl font-black uppercase leading-[1.02] tracking-tight text-white sm:text-5xl">
            Two roles. One device.
          </h2>
        </div>
        <div className="rounded-md grid gap-8 border border-white/[0.08] bg-white/[0.015] p-6 sm:grid-cols-2 sm:p-8 lg:p-10">
          <div>
            <TechnicalLabel>01 / Operator</TechnicalLabel>
            <p className="mt-4 text-sm leading-7 text-neutral-400 sm:text-base">
              Works directly with the physical device, relays visible clues, and
              performs each module action while the countdown is running.
            </p>
          </div>
          <div>
            <TechnicalLabel>02 / Expert</TechnicalLabel>
            <p className="mt-4 text-sm leading-7 text-neutral-400 sm:text-base">
              Uses the bomb manual to interpret those clues and communicate the
              correct defusal procedure without seeing the device.
            </p>
          </div>
        </div>
      </section>

      <section id="setup-sequence" className="scroll-mt-28 pt-20">
        <header className="border-b border-white/10 pb-8">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className="h-2 w-2 animate-pulse bg-primary"
              aria-hidden="true"
            />
            <TechnicalLabel>KTANE V1.0 / SYSTEM INITIALIZATION</TechnicalLabel>
            <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-600">
              DESZMAQ LABS
            </span>
          </div>
          <div className="mt-5 grid gap-6 lg:grid-cols-[minmax(0,1fr)_18rem] lg:items-end">
            <div>
              <h1 className="max-w-4xl text-4xl font-black uppercase leading-[0.98] tracking-tight text-white sm:text-5xl lg:text-6xl">
                Prepare the system.
                <span className="block text-primary">Start the operation.</span>
              </h1>
              <p className="mt-5 max-w-3xl text-sm leading-7 text-neutral-400 sm:text-base">
                A guided setup sequence for the physical KTANE system. Connect
                to the Core Module, open the local interface, and verify your
                puzzle modules. Internet access is optional for local gameplay.
              </p>
            </div>
            <div className="rounded-md  border border-emerald-500/25 bg-emerald-500/[0.04] p-4">
              <div className="flex items-center gap-2">
                <Power
                  className="h-4 w-4 text-emerald-300"
                  aria-hidden="true"
                />
                <span className="font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-200">
                  Local operation
                </span>
              </div>
              <p className="mt-2 text-sm font-bold text-white">
                Offline gameplay supported
              </p>
              <p className="mt-1 text-xs leading-5 text-neutral-500">
                At least one active puzzle module is required to start.
              </p>
            </div>
          </div>
        </header>

        <div className="mt-8 flex items-center justify-between gap-4">
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-500">
            Sequence position / {String(activeStep + 1).padStart(2, "0")} of 06
          </span>
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
            {Math.round(progress)}% sequence
          </span>
        </div>
        <div
          className="mt-3 h-1 overflow-hidden bg-white/[0.07]"
          role="progressbar"
          aria-label="Current setup sequence position"
          aria-valuetext={`Step ${activeStep + 1} of ${steps.length}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={Math.round(progress)}
        >
          <div
            className="h-full bg-primary transition-[width] duration-300 motion-reduce:transition-none"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="mt-8 grid items-start gap-6 lg:grid-cols-[18rem_minmax(0,1fr)]">
          <aside className="space-y-4" aria-label="Setup navigation">
            <div className="rounded-md border border-white/10 bg-[#141414]/90">
              <div className="rounded-md border-b border-white/10 px-5 py-4">
                <TechnicalLabel>Procedure index</TechnicalLabel>
                <h2 className="mt-2 text-sm font-bold uppercase tracking-wider text-white">
                  Initialization steps
                </h2>
              </div>
              <nav className="p-2" aria-label="Get Started steps">
                {steps.map((step, index) => {
                  const StepIcon = step.icon;
                  const isActive = activeStep === index;
                  return (
                    <button
                      key={step.number}
                      type="button"
                      onClick={() => goToStep(index)}
                      aria-current={isActive ? "step" : undefined}
                      className={`group flex min-h-14 w-full items-center gap-3 border-l-2 px-3 py-3 text-left transition-colors motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                        isActive
                          ? "border-primary bg-primary/[0.08]"
                          : "border-transparent hover:border-white/20 hover:bg-white/[0.03]"
                      }`}
                    >
                      <span
                        className={`w-7 shrink-0 font-mono text-xs ${isActive ? "text-primary" : "text-neutral-600"}`}
                      >
                        {step.number}
                      </span>
                      <StepIcon
                        className={`h-4 w-4 shrink-0 ${isActive ? "text-primary" : "text-neutral-500"}`}
                        aria-hidden="true"
                      />
                      <span
                        className={`min-w-0 flex-1 text-xs font-bold uppercase tracking-wide ${isActive ? "text-white" : "text-neutral-400"}`}
                      >
                        {step.title}
                      </span>
                    </button>
                  );
                })}
              </nav>
            </div>

            <div className="border border-white/10 bg-black/25 p-5">
              <div className="flex items-center gap-2">
                <Signal
                  className="h-4 w-4 text-neutral-500"
                  aria-hidden="true"
                />
                <TechnicalLabel>System status</TechnicalLabel>
              </div>
              <div className="mt-4 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs text-neutral-400">
                    Hardware link
                  </span>
                  <span className="font-mono text-[9px] uppercase tracking-wider text-amber-200">
                    {Array.isArray(modules) ? "Data supplied" : "Not connected"}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs text-neutral-400">
                    Active modules
                  </span>
                  <span className="font-mono text-xs text-white">
                    {activeModuleCount === null ? "—" : activeModuleCount}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs text-neutral-400">Internet</span>
                  <span className="font-mono text-[9px] uppercase tracking-wider text-emerald-300">
                    Optional
                  </span>
                </div>
              </div>
              <p className="mt-4 border-t border-white/[0.07] pt-3 text-[11px] leading-5 text-neutral-600">
                Status is only shown as live when a real module data source is
                supplied by the host application.
              </p>
            </div>
          </aside>

          <section
            className="rounded-md min-w-0 border border-white/10 bg-[#141414]/90 p-5 sm:p-7 lg:p-9"
            aria-labelledby="current-setup-heading"
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.07] pb-5">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center border border-primary/30 bg-primary/[0.06]">
                  <CurrentIcon
                    className="h-5 w-5 text-primary"
                    aria-hidden="true"
                  />
                </span>
                <div>
                  <TechnicalLabel>Active procedure</TechnicalLabel>
                  <h2
                    id="current-setup-heading"
                    className="mt-1 text-xs font-bold uppercase tracking-wider text-white"
                  >
                    {steps[activeStep].number} / {steps[activeStep].title}
                  </h2>
                </div>
              </div>
              <span className="border border-white/10 px-2 py-1 font-mono text-[9px] uppercase tracking-widest text-neutral-500">
                KTANE / V1.0
              </span>
            </div>

            <div className="py-7">
              <StepContent
                activeStep={activeStep}
                coreApSsid={coreApSsid}
                localInterfaceUrl={localInterfaceUrl}
                modules={modules}
                activeModuleCount={activeModuleCount}
                onOpenNetworkSettings={onOpenNetworkSettings}
                onStartGame={handleStartGame}
                startMessage={startMessage}
              />
            </div>

            <div className="flex flex-col-reverse gap-3 border-t border-white/[0.07] pt-5 sm:flex-row sm:items-center sm:justify-between">
              <button
                type="button"
                onClick={() => goToStep(activeStep - 1)}
                disabled={activeStep === 0}
                className="inline-flex min-h-11 items-center justify-center gap-2 border border-white/15 px-4 py-2 text-xs font-bold uppercase tracking-wider text-neutral-300 transition-colors hover:border-white/35 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary disabled:cursor-not-allowed disabled:opacity-30 rounded-md"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Previous
              </button>
              {activeStep < steps.length - 1 ? (
                <button
                  type="button"
                  onClick={() => goToStep(activeStep + 1)}
                  className="inline-flex min-h-11 items-center justify-center gap-2 bg-primary px-5 py-2 text-xs font-bold uppercase tracking-wider text-black transition-colors hover:bg-orange-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary rounded-md"
                >
                  Next procedure{" "}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => goToStep(0)}
                  className="inline-flex min-h-11 items-center justify-center gap-2 border border-primary px-5 py-2 text-xs font-bold uppercase tracking-wider text-primary transition-colors hover:bg-primary hover:text-black focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
                >
                  Review setup{" "}
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>
          </section>
        </div>
      </section>

      <footer className="mt-10 flex flex-col gap-2 border-t border-white/[0.07] pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-neutral-600">
          KTANE // Physical cooperative puzzle system
        </p>
        <p className="text-xs text-neutral-600">
          DESZMAQ Labs / Setup reference / V1.0
        </p>
      </footer>
    </main>
  );
}
