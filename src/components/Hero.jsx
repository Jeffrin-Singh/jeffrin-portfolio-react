import React from "react";
import { ReactTyped } from "react-typed";
import { motion } from "framer-motion";
import Particles from "react-tsparticles";
import { loadFull } from "tsparticles";
import Lottie from "lottie-react";
import styles from "./Hero.module.css";
import developerAnimation from "../assets/developer.json";

const Hero = () => {
  const particlesInit = async (main) => {
    await loadFull(main);
  };

  return (
    <div className={styles.hero}>
      <Lottie
        animationData={developerAnimation}
        loop
        className={styles.lottieBg}
      />
      {/* Background GIF */}
      {/* Background Particles */}
      <Particles
        id="tsparticles"
        init={particlesInit}
        className={styles.particles}
        options={{
          background: { color: { value: "transparent" } }, // transparent so GIF shows
          particles: {
            number: { value: 50 },
            size: { value: 3 },
            move: { speed: 2 },
            links: { enable: true, color: "#ffffff" },
          },
        }}
      />

      {/* Hero Content */}
      <motion.div
        className={styles.content}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      >
        <h1>Hi, I'm Jeffrin singh </h1>
        <ReactTyped
          strings={[
            "Full Stack Developer",
            "React Enthusiast",
            "Data Scientist",
          ]}
          typeSpeed={40}
          backSpeed={50}
          loop
        />
      </motion.div>
      <motion.p
        className={styles.par}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 1 }}
      >
        <b>
          I’m a passionate Full Stack Developer with a love for crafting modern,
          responsive, and user-friendly applications. With expertise in React,
          Node.js, and data-driven solutions, I enjoy turning complex problems
          into elegant, functional code. Whether it’s building seamless
          front-end experiences, architecting robust back-end systems, or diving
          into data science, I’m always eager to learn, innovate, and push the
          boundaries of what’s possible in tech.
        </b>
      </motion.p>
    </div>
  );
};

export default Hero;
