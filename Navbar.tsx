import { motion } from "framer-motion";

const About = () => {
  return (
    <section id="about" className="py-24 px-6 bg-background">
      <div className="max-w-4xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-heading font-bold text-foreground mb-8"
        >
          About Me
        </motion.h2>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="grid md:grid-cols-2 gap-12"
        >
          <div>
            <p className="text-lg text-muted-foreground font-body leading-relaxed mb-6">
              I'm Kaviya R, currently in my 3rd year of Integrated M.Tech in Software Engineering. I'm passionate about crafting clean, efficient code and building applications that make a real impact.
            </p>
            <p className="text-lg text-muted-foreground font-body leading-relaxed">
              My journey in software engineering has equipped me with a strong foundation in full-stack development, database management, and modern web technologies. I love turning complex problems into simple, beautiful solutions.
            </p>
          </div>
          <div className="space-y-4">
            <InfoItem label="Name" value="Kaviya R" />
            <InfoItem label="Degree" value="Integrated M.Tech" />
            <InfoItem label="Specialization" value="Software Engineering" />
            <InfoItem label="Year" value="3rd Year" />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const InfoItem = ({ label, value }: { label: string; value: string }) => (
  <div className="flex items-center gap-4 py-3 border-b border-border">
    <span className="text-sm font-heading font-medium text-muted-foreground uppercase tracking-wider w-32">{label}</span>
    <span className="text-foreground font-body font-medium">{value}</span>
  </div>
);

export default About;
