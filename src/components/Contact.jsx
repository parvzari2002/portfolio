import { motion } from "framer-motion";
import Animate from "./Animate";

const socialLinks = [
  {
    name: "Email",
    href: "mailto:parvzari2002@gmail.com",
    icon: "✉️",
    color: "#EA4335",
  },
  {
    name: "GitHub",
    href: "https://github.com/parvzari2002",
    icon: "💻",
    color: "#333",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/parvzari2002/",
    icon: "💼",
    color: "#0077B5",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="section">
      <div className="container">
        <Animate>
          <div className="section-header">
            <span className="section-tag">Contact</span>
            <h2>Get In Touch</h2>
            <p className="section-description">
              Looking for a professional website? Contact me for projects,
              collaborations, or job opportunities. I'd love to hear from you!
            </p>
          </div>
        </Animate>

        <Animate delay={0.2}>
          <div className="contact-links">
            {socialLinks.map((link, index) => (
              <motion.a
                key={index}
                href={link.href}
                target={link.href.startsWith("http") ? "_blank" : "_self"}
                rel={
                  link.href.startsWith("http")
                    ? "noopener noreferrer"
                    : undefined
                }
                className="contact-link"
                whileHover={{ scale: 1.1, y: -5 }}
                whileTap={{ scale: 0.95 }}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <motion.div
                  className="contact-icon"
                  style={{ backgroundColor: link.color }}
                  whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                  transition={{ duration: 0.5 }}
                >
                  <span>{link.icon}</span>
                </motion.div>
                <span>{link.name}</span>
              </motion.a>
            ))}
          </div>
        </Animate>

        <Animate delay={0.4}>
          <motion.div
            className="contact-cta"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <p>Ready to start your project?</p>
            <motion.a
              href="mailto:parvzari2002@gmail.com"
              className="btn primary"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Let's Talk
            </motion.a>
          </motion.div>
        </Animate>
      </div>
    </section>
  );
}
