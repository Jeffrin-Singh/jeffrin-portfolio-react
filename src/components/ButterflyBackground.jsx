import React from "react";
import Particles from "react-tsparticles";
import { loadAll } from "tsparticles";

export default function ButterflyBackground() {
  const particlesInit = async (engine) => {
    await loadAll(engine); // ✅ Works in latest tsparticles
  };

  return (
    <Particles
      id="tsparticles"
      init={particlesInit}
      options={{
        background: { color: "transparent" },
        particles: {
          number: { value: 15, density: { enable: true, area: 800 } },
          shape: {
            type: "image",
            image: [
              {
                src: "https://cdn-icons-png.flaticon.com/512/616/616408.png",
                width: 32,
                height: 32,
              },
            ],
          },
          opacity: { value: 0.8 },
          size: { value: 24, random: true },
          move: {
            enable: true,
            speed: 2,
            random: true,
            outModes: { default: "out" },
          },
        },
        detectRetina: true,
      }}
    />
  );
}
