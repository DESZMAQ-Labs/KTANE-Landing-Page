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
        number: {
          value: 160,
          density: {
            enable: true,
          },
        },
        color: {
          value: ["#ea580c", "#f97316", "#fb923c", "#9ca3af", "#6b7280"],
          animation: {
            enable: false,
          },
        },
        shape: {
          type: "circle",
        },
        opacity: {
          value: {
            min: 0.15,
            max: 0.4,
          },
        },
        size: {
          value: {
            min: 1.5,
            max: 3.5,
          },
        },
        links: {
          enable: true,
          distance: 150,
          color: "#f97316",
          opacity: 0.3,
          width: 1,
        },
        move: {
          enable: true,
          speed: 1,
          direction: "none",
          random: true,
          straight: false,
          outModes: {
            default: "out",
          },
        },
      },
      detectRetina: true,
    }),
    [],
  );

  return (
    <ParticlesProvider init={init}>
      <Particles id="tsparticles" key="orange-gray-network" options={options} />
    </ParticlesProvider>
  );
}
