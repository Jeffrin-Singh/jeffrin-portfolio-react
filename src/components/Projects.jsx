import React from "react";
import { motion } from "framer-motion";
import styles from "./Projects.module.css";

const projects = [
  {
    title: "Razorpay Payment Integration",
    description:
      "A secure payment gateway integration using Razorpay API with React & Flask backend.",
    link: "https://razorpay.com/",
    color: "#00ffc3",
  },
  {
    title: "Telegram Bot",
    description:
      "An automated Telegram bot built with Python that responds to user commands and fetches real-time data.",
    link: "https://core.telegram.org/bots",
    color: "#0088cc",
  },
  {
    title: "React Portfolio Website",
    description:
      "A modern, animated, responsive portfolio built with React, Vite, and Framer Motion.",
    link: "#",
    color: "#ff00c8",
  },
  {
    title: "Flask Web App",
    description:
      "A full-stack web application with user authentication and SQL Server database.",
    link: "#",
    color: "#61DBFB",
  },
];

const Projects = () => {
  return (
    <section id="projects" className={styles.projects}>
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        My Projects
      </motion.h2>

      <div className={styles.projectGrid}>
        {projects.map((project, index) => (
          <motion.div
            key={index}
            className={styles.card}
            style={{ borderColor: project.color }}
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            whileHover={{
              scale: 1.05,
              boxShadow: `0 0 20px ${project.color}`,
            }}
            transition={{ duration: 0.4 }}
            viewport={{ once: true }}
          >
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <a href={project.link} target="_blank" rel="noopener noreferrer">
              View Project
            </a>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
