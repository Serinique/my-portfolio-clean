import { motion } from "framer-motion";

const skills = [
  { category: "Frontend", items: ["HTML", "CSS", "JavaScript", "React.js", "Tailwind CSS"] },
  { category: "Backend", items: ["Node.js", "Express.js", "Python", "Django", "Flask"] },
  { category: "Database", items: ["MySQL", "MongoDB", "PostgreSQL"] },
  { category: "Tools & Others", items: ["Git", "GitHub", "VS Code", "Postman", "Docker"] },
];

const Skills = () => {
  return (
    <section id="skills" className="py-24 px-6 bg-card">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-12"
        >
          Skills
        </motion.h2>
        <div className="grid md:grid-cols-2 gap-8">
          {skills.map((group, i) => (
            <motion.div
              key={group.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-background rounded-xl p-6 border border-border"
            >
              <h3 className="font-heading font-semibold text-lg text-foreground mb-4">{group.category}</h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((skill) => (
                  <span key={skill} className="bg-secondary text-secondary-foreground px-3 py-1.5 rounded-md text-sm font-body">
                    {skill}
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

export default Skills;
