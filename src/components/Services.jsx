import { motion } from "framer-motion";
import Animate, { AnimateContainer } from "./Animate";

const services = [
  {
    icon: "🛒",
    title: "E-Commerce Development",
    description:
      "Custom e-commerce solutions built with Laravel featuring payment integration, inventory management, and admin dashboards.",
  },
  {
    icon: "⚙️",
    title: "Laravel Application Development",
    description:
      "Scalable web applications built with Laravel framework following best practices and modern architecture patterns.",
  },
  {
    icon: "🔧",
    title: "PHP Backend Development",
    description:
      "Robust backend systems and APIs developed with PHP, focusing on performance, security, and maintainability.",
  },
  {
    icon: "📊",
    title: "Custom CMS Development",
    description:
      "Tailored content management systems built from scratch to meet your specific business requirements.",
  },
  {
    icon: "🔌",
    title: "RESTful API Development",
    description:
      "Well-documented RESTful APIs for mobile and web applications with authentication and data validation.",
  },
  {
    icon: "💾",
    title: "Database Design & Optimization",
    description:
      "Efficient database schemas, query optimization, and data management solutions using MySQL.",
  },
];

export default function Services() {
  return (
    <section id="services" className="section light">
      <div className="container">
        <Animate>
          <div className="section-header">
            <span className="section-tag">Services</span>
            <h2>What I Offer</h2>
            <p className="section-description">
              Full-stack development services specializing in PHP and Laravel to 
              build scalable, efficient, and maintainable web applications.
            </p>
          </div>
        </Animate>

        <AnimateContainer>
          <div className="services-grid">
            {services.map((service, index) => (
              <motion.div
                key={index}
                className="service-card"
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    transition: { delay: index * 0.1 },
                  },
                }}
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <motion.div
                  className="service-icon"
                  whileHover={{ rotate: 360, scale: 1.2 }}
                  transition={{ duration: 0.6 }}
                >
                  {service.icon}
                </motion.div>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </motion.div>
            ))}
          </div>
        </AnimateContainer>
      </div>
    </section>
  );
}
