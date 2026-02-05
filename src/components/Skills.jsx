import { motion } from "framer-motion";
import Animate, { AnimateContainer } from "./Animate";

const skills = [
  { name: "PHP", level: 92, color: "#777BB4" },
  { name: "Laravel", level: 88, color: "#FF2D20" },
  { name: "JavaScript", level: 85, color: "#F7DF1E" },
  { name: "MySQL", level: 87, color: "#4479A1" },
  { name: "HTML5", level: 95, color: "#E34F26" },
  { name: "CSS3", level: 90, color: "#1572B6" },
  { name: "Bootstrap", level: 88, color: "#7952B3" },
  { name: "Tailwind CSS", level: 85, color: "#06B6D4" },
  { name: "Git & GitHub", level: 85, color: "#F05032" },
  { name: "RESTful APIs", level: 83, color: "#00D9FF" },
  { name: "E-commerce", level: 85, color: "#FF6B35" },
];

export default function Skills() {
  return (
    <section id="skills" className="section light">
      <div className="container">
        <Animate>
          <div className="section-header">
            <span className="section-tag">Skills</span>
            <h2>Technologies I Work With</h2>
          </div>
        </Animate>

        <AnimateContainer>
          <div className="skills-grid">
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                className="skill-card"
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { delay: index * 0.1 },
                  },
                }}
                whileHover={{ y: -8, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="skill-header">
                  <span className="skill-name">{skill.name}</span>
                  <span className="skill-percentage">{skill.level}%</span>
                </div>
                <div className="skill-bar">
                  <motion.div
                    className="skill-progress"
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: index * 0.1 }}
                    style={{ backgroundColor: skill.color }}
                  />
                </div>
              </motion.div>
            ))}
          </div>
        </AnimateContainer>
      </div>
    </section>
  );
}
