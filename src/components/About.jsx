import Animate from "./Animate";
import { motion } from "framer-motion";

export default function About() {
  const stats = [
    { number: "20+", label: "Projects Completed" },
    { number: "15+", label: "PHP Projects" },
    { number: "5+", label: "Laravel Projects" },
    { number: "100%", label: "Client Satisfaction" },
  ];

  return (
    <section id="about" className="section">
      <div className="container">
        <Animate>
          <div className="section-header">
            <span className="section-tag">About Me</span>
            <h2>Get to Know Me</h2>
          </div>
        </Animate>

        <div className="about-content">
          <Animate delay={0.2}>
            <motion.div
              className="about-text"
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300 }}
            >
              <p>
                Hi, I'm <strong>Parv Zari</strong>, a passionate Full Stack Web Developer 
                specializing in PHP and Laravel development. With extensive experience in 
                building scalable web applications, I've successfully delivered 15+ PHP projects 
                and 5+ Laravel projects, including complex e-commerce solutions.
              </p>
              <p>
                My expertise lies in creating robust backend systems, RESTful APIs, and 
                database-driven applications. I'm passionate about writing clean, maintainable 
                code following best practices and design patterns. Whether it's building custom 
                e-commerce platforms, content management systems, or API integrations, I bring 
                technical excellence and attention to detail to every project.
              </p>
              <p>
                I stay current with the latest PHP and Laravel features, continuously improving 
                my skills to deliver cutting-edge solutions that drive business growth and 
                provide exceptional user experiences.
              </p>
            </motion.div>
          </Animate>

          <Animate delay={0.4}>
            <div className="stats-grid">
              {stats.map((stat, index) => (
                <motion.div
                  key={index}
                  className="stat-card"
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  whileHover={{ y: -5, scale: 1.05 }}
                >
                  <motion.div
                    className="stat-number"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 + 0.2 }}
                  >
                    {stat.number}
                  </motion.div>
                  <div className="stat-label">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </Animate>
        </div>
      </div>
    </section>
  );
}
