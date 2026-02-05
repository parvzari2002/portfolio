import Animate from "./Animate";
import { motion } from "framer-motion";

const projects = [
  {
    title: "E-Commerce Platform",
    subtitle: "Laravel E-Commerce Solution",
    description:
      "Full-featured e-commerce platform built with Laravel featuring product management, shopping cart, payment integration, order processing, and admin dashboard. Includes user authentication, inventory management, and real-time order tracking.",
    tags: ["Laravel", "E-commerce", "MySQL", "Payment Gateway", "Admin Panel"],
  },
  {
    title: "Custom CMS System",
    subtitle: "PHP Content Management",
    description:
      "Robust content management system developed with PHP and MySQL. Features include user roles, content editor, media management, SEO optimization, and dynamic page builder. Fully customizable and scalable architecture.",
    tags: ["PHP", "MySQL", "CMS", "Admin Panel", "SEO"],
  },
  {
    title: "RESTful API Backend",
    subtitle: "Laravel API Development",
    description:
      "Comprehensive RESTful API built with Laravel for mobile and web applications. Includes JWT authentication, rate limiting, data validation, and comprehensive documentation. Handles complex business logic and database operations efficiently.",
    tags: ["Laravel", "REST API", "JWT", "Authentication", "Documentation"],
  },
  {
    title: "Business Management System",
    subtitle: "PHP Web Application",
    description:
      "Complete business management solution with inventory tracking, sales reporting, customer management, and analytics dashboard. Built with PHP and MySQL, featuring role-based access control and real-time data processing.",
    tags: ["PHP", "MySQL", "Business Logic", "Reporting", "Dashboard"],
  },
  {
    title: "Multi-vendor Marketplace",
    subtitle: "Laravel E-Commerce Platform",
    description:
      "Advanced multi-vendor marketplace platform allowing multiple sellers to manage their stores. Features include vendor dashboard, commission management, product approval system, and integrated payment processing.",
    tags: ["Laravel", "Multi-vendor", "E-commerce", "Payment Integration"],
  },
];

export default function Projects() {
  return (
    <section id="projects" className="section">
      <div className="container">
        <Animate>
          <div className="section-header">
            <span className="section-tag">Portfolio</span>
            <h2>Featured Projects</h2>
            <p className="section-description">
              Here are some of my recent projects that showcase my skills and
              expertise.
            </p>
          </div>
        </Animate>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <Animate key={index} delay={index * 0.2}>
              <motion.div
                className="project-card"
                whileHover={{ y: -10 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <div className="project-number">0{index + 1}</div>
                <div className="project-content">
                  <h3>{project.title}</h3>
                  <p className="project-subtitle">{project.subtitle}</p>
                  <p className="project-description">{project.description}</p>
                  <div className="project-tags">
                    {project.tags.map((tag, tagIndex) => (
                      <span key={tagIndex} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="project-features">
                    <span className="feature-badge">✓ Production Ready</span>
                    <span className="feature-badge">✓ Scalable Architecture</span>
                  </div>
                </div>
                <div className="project-glow"></div>
              </motion.div>
            </Animate>
          ))}
        </div>
      </div>
    </section>
  );
}
