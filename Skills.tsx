import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-accent via-accent/95 to-accent/90" />
      <div className="absolute top-20 right-20 w-96 h-96 rounded-full bg-primary/20 blur-3xl" />
      <div className="absolute bottom-20 left-20 w-72 h-72 rounded-full bg-primary/10 blur-3xl" />

      <div className="relative z-10 max-w-4xl text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-primary font-heading text-lg tracking-widest uppercase mb-4"
        >
          Hello, I'm
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-6xl md:text-8xl font-heading font-bold text-primary-foreground mb-6 leading-tight"
        >
          Kaviya R
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-xl md:text-2xl text-primary-foreground/70 font-body font-light max-w-2xl mx-auto mb-10"
        >
          3rd Year Integrated M.Tech in Software Engineering — passionate about building elegant, scalable software solutions.
        </motion.p>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="flex gap-4 justify-center"
        >
          <a href="#projects" className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-heading font-medium hover:opacity-90 transition-opacity">
            View Projects
          </a>
          <a href="#contact" className="border border-primary-foreground/30 text-primary-foreground px-8 py-3 rounded-lg font-heading font-medium hover:bg-primary-foreground/10 transition-colors">
            Contact Me
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
