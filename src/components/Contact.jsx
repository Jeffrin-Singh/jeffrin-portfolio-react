import React from "react";
import { motion } from "framer-motion";
import { FaWhatsapp, FaTelegramPlane, FaGithub, FaLinkedin } from "react-icons/fa";
import styles from "./Contact.module.css";

const Contact = () => {
  return (
    <section id="contact" className={styles.contact}>
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        Contact Me
      </motion.h2>

      <motion.p
        className={styles.description}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: true }}
      >
        Let's connect! Feel free to reach out to me through any of the platforms below.
      </motion.p>

      <div className={styles.icons}>
        <motion.a
          href="https://wa.me/919876543210"
          target="_blank"
          whileHover={{ scale: 1.2 }}
          style={{ color: "#25D366" }}
        >
          <FaWhatsapp size={40} />
        </motion.a>

        <motion.a
          href="https://t.me/yourusername"
          target="_blank"
          whileHover={{ scale: 1.2 }}
          style={{ color: "#0088cc" }}
        >
          <FaTelegramPlane size={40} />
        </motion.a>

        <motion.a
          href="https://github.com/yourgithub"
          target="_blank"
          whileHover={{ scale: 1.2 }}
          style={{ color: "#fff" }}
        >
          <FaGithub size={40} />
        </motion.a>

        <motion.a
          href="https://linkedin.com/in/yourlinkedin"
          target="_blank"
          whileHover={{ scale: 1.2 }}
          style={{ color: "#0e76a8" }}
        >
          <FaLinkedin size={40} />
        </motion.a>
      </div>
    </section>
  );
};

export default Contact;
