import React from "react";
import { motion } from "framer-motion";
import { FaArrowUp } from "react-icons/fa";
import styles from "./Footer.module.css";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className={styles.footer}>
      <motion.p
        className={styles.copy}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        © {new Date().getFullYear()} Jeffrin Singh. All Rights Reserved.
      </motion.p>

      <motion.button
        className={styles.scrollTop}
        onClick={scrollToTop}
        whileHover={{ scale: 1.2 }}
        transition={{ type: "spring", stiffness: 300 }}
      >
        <FaArrowUp />
      </motion.button>
    </footer>
  );
};

export default Footer;
