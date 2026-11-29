import { useMemo } from "react";
import Particles from "@tsparticles/react";

export default function ParticleBackground() {
  const options = useMemo(
    () => ({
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
          value: ["#ff6b00", "#ff8c00", "#9ca3af", "#6b7280"],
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
    <Particles id="tsparticles" key="orange-gray-dots" options={options} />
  );
}
