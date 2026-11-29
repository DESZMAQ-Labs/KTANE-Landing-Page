import { useMemo } from "react";
import Particles, { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

const init = async (engine) => {
  await loadSlim(engine);
};

export default function ParticleBackground() {
  const options = useMemo(
    () => ({
      background: {
        color: {
          value: "#091319",
        },
      },
      fullScreen: {
        enable: true,
        zIndex: -1,
      },
      fpsLimit: 120,
      interactivity: {
        events: {
          onHover: { enable: false },
          onClick: { enable: false },
        },
      },
      particles: {
        number: { value: 80, density: { enable: true } },
        color: {
          value: ["#ea580c", "#f97316", "#fb923c", "#9ca3af", "#6b7280"],
        },
        shape: { type: "circle" },
        opacity: {
          value: { min: 0.65, max: 0.95 },
        },
        size: { value: { min: 2, max: 4 } },
        links: {
          enable: false,
        },
        move: {
          enable: true,
          speed: 0.8,
          direction: "none",
          random: false,
          straight: false,
          outModes: { default: "out" },
        },
      },
      detectRetina: true,
    }),
    [],
  );

  return (
    <ParticlesProvider init={init}>
      <Particles id="tsparticles" key="orange-gray-dots" options={options} />
    </ParticlesProvider>
  );
}
