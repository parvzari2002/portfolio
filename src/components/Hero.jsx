import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [dimensions, setDimensions] = useState({ width: 1000, height: 800 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    const handleResize = () => {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    
    handleResize();
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  return (
    <section id="hero" className="hero">
      <div className="particles">
        {[...Array(50)].map((_, i) => {
          const randomX = Math.random() * dimensions.width;
          const randomY = Math.random() * dimensions.height;
          const randomDuration = Math.random() * 3 + 2;
          return (
            <motion.div
              key={i}
              className="particle"
              initial={{
                x: randomX,
                y: randomY,
              }}
              animate={{
                y: [randomY, randomY + dimensions.height, randomY],
                opacity: [0.3, 0.7, 0.3],
              }}
              transition={{
                duration: randomDuration,
                repeat: Infinity,
                ease: "linear",
              }}
            />
          );
        })}
      </div>

      {dimensions.width > 768 && (
        <motion.div
          className="cursor-glow"
          animate={{
            x: mousePosition.x - 15,
            y: mousePosition.y - 15,
          }}
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        />
      )}

      <div className="container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="hero-content"
        >
          <motion.div variants={itemVariants} className="hero-badge">
            <span>👋 Welcome to My Portfolio</span>
          </motion.div>

          <motion.h1 variants={itemVariants}>
            Full Stack Web Developer
            <br />
            <span className="gradient-text">PHP & Laravel Specialist</span>
            <br />
            Building Scalable Solutions
          </motion.h1>

          <motion.p variants={itemVariants} className="hero-description">
            I develop robust, scalable web applications using PHP and Laravel. 
            With 15+ PHP projects and 5+ Laravel projects including e-commerce solutions, 
            I transform complex requirements into efficient, maintainable code.
          </motion.p>

          <motion.div variants={itemVariants} className="buttons">
            <motion.a
              href="#projects"
              className="btn primary"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              <span>View My Work</span>
              <motion.span
                className="btn-shine"
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.6 }}
              />
            </motion.a>
            <motion.a
              href="#contact"
              className="btn secondary"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.95 }}
            >
              Contact Me
            </motion.a>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="scroll-indicator"
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <span>Scroll Down</span>
            <motion.svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path d="M6 9l6 6 6-6" />
            </motion.svg>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
