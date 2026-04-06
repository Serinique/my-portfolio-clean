import { motion } from "framer-motion";
import { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you for your message! I'll get back to you soon.");
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="py-24 px-6 bg-accent">
      <div className="max-w-2xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-heading font-bold text-accent-foreground mb-4"
        >
          Get In Touch
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-accent-foreground/60 font-body mb-10"
        >
          Have a project in mind or just want to say hello? Drop me a message!
        </motion.p>
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="space-y-5"
        >
          <input
            type="text"
            placeholder="Your Name"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            className="w-full bg-accent-foreground/10 border border-accent-foreground/20 rounded-lg px-5 py-3 text-accent-foreground placeholder:text-accent-foreground/40 font-body focus:outline-none focus:border-primary"
          />
          <input
            type="email"
            placeholder="Your Email"
            required
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            className="w-full bg-accent-foreground/10 border border-accent-foreground/20 rounded-lg px-5 py-3 text-accent-foreground placeholder:text-accent-foreground/40 font-body focus:outline-none focus:border-primary"
          />
          <textarea
            placeholder="Your Message"
            required
            rows={5}
            value={formData.message}
            onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            className="w-full bg-accent-foreground/10 border border-accent-foreground/20 rounded-lg px-5 py-3 text-accent-foreground placeholder:text-accent-foreground/40 font-body focus:outline-none focus:border-primary resize-none"
          />
          <button type="submit" className="bg-primary text-primary-foreground px-8 py-3 rounded-lg font-heading font-medium hover:opacity-90 transition-opacity">
            Send Message
          </button>
        </motion.form>
      </div>
    </section>
  );
};

export default Contact;
