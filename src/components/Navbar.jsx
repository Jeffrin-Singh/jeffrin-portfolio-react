import React, { useState } from "react";
import { motion } from "framer-motion";
import styles from "./Navbar.module.css";
import { FiMenu, FiX } from "react-icons/fi"; // icons

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const menuItems = ["Home", "About", "Projects", "Contact"];

  return (
    <motion.nav
      className={styles.navbar}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className={styles.logo}>
        Jeffrin<span>Singh</span>
      </div>

      {/* Hamburger Icon */}
      <div className={styles.hamburger} onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? <FiX size={28} /> : <FiMenu size={28} />}
      </div>

      {/* Menu Links */}
      <ul className={`${styles.navLinks} ${isOpen ? styles.active : ""}`}>
        {menuItems.map((item, index) => (
          <motion.li
            key={index}
            whileHover={{ scale: 1.1 }}
            transition={{ type: "spring", stiffness: 300 }}
            onClick={() => setIsOpen(false)}
          >
            <a href={`#${item.toLowerCase()}`} className={styles.link}>
              {item}
              <span className={styles.underline}></span>
            </a>
          </motion.li>
        ))}
      </ul>
    </motion.nav>
  );
};

export default Navbar;
