import React from "react";
import { motion } from "framer-motion";
import styles from "./About.module.css";

const skills = [
  { name: "React.js", color: "#61DBFB" },
  { name: "Python", color: "#FFD43B" },
  { name: "Flask", color: "#00FFC3" },
  { name: "HTML5", color: "#E44D26" },
  { name: "CSS3", color: "#264de4" },
  { name: "SQL", color: "#ff00c8" },
];

const About = () => {
  return (
    <section id="about" className={styles.about}>
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        About Me
      </motion.h2>

      <motion.p
        className={styles.description}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: true }}
      >
        I'm a passionate <span>Web Developer</span> skilled in building modern
        and responsive websites. I enjoy working with new technologies and
        creating innovative solutions.
      </motion.p>

      <div className={styles.skillsGrid}>
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            className={styles.skillCard}
            style={{ borderColor: skill.color }}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.4 }}
            viewport={{ once: true }}
          >
            {skill.name}
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default About;
