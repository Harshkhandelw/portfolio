import { useEffect, useRef, useState } from 'react';
import { MapPin, GraduationCap, Briefcase, Calendar, ChevronRight } from 'lucide-react';
import { motion, useInView } from 'framer-motion';

const AboutSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { margin: "-10%" });

  const stats = [
    { value: '1+', label: 'Years Experience' },
    { value: '12+', label: 'Projects Completed' },
    { value: '15+', label: 'Happy Clients' },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 100, damping: 20 } as const
    },
  };

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-32 relative overflow-hidden bg-transparent"
    >
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid lg:grid-cols-2 gap-20 items-start"
        >
          {/* Left - Narrative */}
          <div className="space-y-10">
            <motion.div variants={itemVariants} className="space-y-4">
              <span className="text-primary font-bold tracking-widest uppercase text-xs">Origin Story</span>
              <h2 className="text-4xl md:text-7xl font-display font-black leading-tight tracking-tighter">
                Crafting <span className="text-primary italic">purpose</span> <br className="hidden md:block" />
                through code.
              </h2>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-6 text-xl text-muted-foreground/80 font-light leading-relaxed">
              <p>
                I am a technical architect focused on building <span className="text-foreground font-medium underline decoration-primary/30 underline-offset-8">high-fidelity</span> user interfaces. My approach merges engineering precision with an obsessive attention to aesthetic detail.
              </p>
              <p className="font-serif italic text-xl md:text-2xl text-foreground/90 pl-6 border-l-2 border-primary/40">
                "Design is not just what it looks like and feels like. Design is how it works."
              </p>
              <p>
                With a BCA from the University of Kota and hands-on experience as a Frontend Intern at Zidio Development, I've mastered the art of balancing complex logic with seamless user interactions.
              </p>
            </motion.div>

            <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {stats.map((stat, index) => (
                <div key={index} className="p-5 md:p-6 rounded-3xl bg-white/[0.02] border border-white/5 group hover:border-primary/30 transition-colors">
                  <div className="text-3xl md:text-4xl font-display font-bold text-primary mb-1 group-hover:scale-110 transition-transform origin-left">{stat.value}</div>
                  <div className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right - Details/Experience */}
          <div className="space-y-8">
            <motion.div variants={itemVariants} className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-[2.5rem] blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
              <div className="relative glass p-10 rounded-[2rem] border-white/10">
                <h3 className="text-2xl font-display font-bold mb-8 flex items-center gap-3">
                  <Briefcase className="text-primary" size={24} />
                  Professional Path
                </h3>

                <div className="space-y-8">
                  {[
                    {
                      role: 'Web Developer Intern',
                      company: 'Zidio Development',
                      period: 'Feb 2025 - May 2025',
                      desc: 'Collaborated on high-scale React applications focusing on performance optimization.'
                    },
                    {
                      role: 'BCA Graduate',
                      company: 'University of Kota',
                      period: '2020 - 2023',
                      desc: 'Foundation in computer science, algorithms, and technical architecture.'
                    }
                  ].map((exp, i) => (
                    <div key={i} className="relative pl-8 border-l border-white/10 group/item">
                      <div className="absolute left-[-5px] top-1.5 w-2.5 h-2.5 rounded-full bg-primary group-hover/item:scale-150 transition-transform shadow-[0_0_10px_rgba(168,85,247,0.5)]" />
                      <h4 className="font-bold text-lg mb-1">{exp.role}</h4>
                      <p className="text-primary text-sm font-semibold mb-2">{exp.company} • {exp.period}</p>
                      <p className="text-muted-foreground text-sm leading-relaxed">{exp.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="glass p-8 rounded-[2rem] border-white/10 flex items-center justify-between group cursor-pointer hover:bg-white/5 transition-colors">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="font-bold">Ahmedabad, Gujarat</p>
                  <p className="text-sm text-muted-foreground">Currently based in India</p>
                </div>
              </div>
              <ChevronRight className="text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
