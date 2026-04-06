import { motion } from "framer-motion";

const projects = [
  {
    title: "E-Commerce Platform",
    description: "A full-stack online store with product catalog, cart functionality, and payment integration using React and Node.js.",
    tech: ["React", "Node.js", "MongoDB", "Stripe"],
  },
  {
    title: "Task Management App",
    description: "A collaborative task tracker with real-time updates, user authentication, and role-based access control.",
    tech: ["React", "Express.js", "PostgreSQL", "Socket.io"],
  },
  {
    title: "Weather Dashboard",
    description: "A responsive weather application with location-based forecasts, interactive charts, and data caching.",
    tech: ["JavaScript", "REST API", "CSS", "Chart.js"],
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 px-6 bg-background">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-12"
        >
          Projects
        </motion.h2>
        <div className="space-y-6">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card rounded-xl p-8 border border-border hover:border-primary/30 transition-colors group"
            >
              <div className="flex items-start justify-between mb-3">
                <h3 className="text-xl font-heading font-semibold text-foreground group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <span className="text-muted-foreground text-sm font-heading">0{i + 1}</span>
              </div>
              <p className="text-muted-foreground font-body mb-4 leading-relaxed">{project.description}</p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span key={t} className="text-xs font-heading font-medium text-primary bg-primary/10 px-2.5 py-1 rounded-md">
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
