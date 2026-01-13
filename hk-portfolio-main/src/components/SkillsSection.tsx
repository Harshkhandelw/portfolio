import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Atom,
  ShieldCheck,
  Palette,
  Server,
  Code2,
  Zap,
  Database,
  GitBranch,
  Flame
} from 'lucide-react';

const techStack = [
  { name: 'React', level: 'Architecture', icon: Atom },
  { name: 'TypeScript', level: 'Systems', icon: ShieldCheck },
  { name: 'Tailwind CSS', level: 'Design', icon: Palette },
  { name: 'Node.js', level: 'Backend', icon: Server },
  { name: 'JavaScript', level: 'Logic', icon: Code2 },
  { name: 'Framer Motion', level: 'Motion', icon: Zap },
  { name: 'PostgreSQL', level: 'Data', icon: Database },
  { name: 'Git', level: 'Workflow', icon: GitBranch },
  { name: 'Firebase', level: 'Cloud', icon: Flame },
];

const SkillsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { margin: "-10%" });

  return (
    <section id="skills" ref={sectionRef} className="py-40 relative overflow-hidden bg-transparent">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mb-24"
        >
          <span className="text-primary font-bold tracking-widest uppercase text-xs mb-4 inline-block">Stack</span>
          <h2 className="text-4xl md:text-8xl font-display font-black leading-tight tracking-tighter mb-8">
            Technical <span className="text-primary italic">Arsenal</span>.
          </h2>
          <p className="text-xl text-muted-foreground font-light leading-relaxed">
            I specialize in the modern web ecosystem, building scalable applications with a focus on type-safety, performance, and aesthetic precision.
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {techStack.map((tech, index) => (
            <motion.div
              key={tech.name}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: index * 0.05, type: 'spring', stiffness: 100 }}
              className="group p-5 md:p-8 rounded-2xl md:rounded-3xl bg-white/[0.02] border border-white/5 hover:border-primary/40 transition-all duration-500 cursor-default"
            >
              <div className="mb-4 md:mb-6 text-foreground/20 group-hover:text-primary transition-colors duration-500">
                <tech.icon size={24} className="md:w-8 md:h-8" strokeWidth={1.5} />
              </div>
              <div className="text-lg md:text-xl font-display font-bold text-foreground/60 group-hover:text-foreground transition-colors mb-1">
                {tech.name}
              </div>
              <div className="text-[10px] uppercase tracking-widest font-bold text-muted-foreground/40 group-hover:text-primary transition-colors">
                {tech.level}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Marquee Accent */}
        <div className="mt-32 relative py-10 border-y border-white/5 overflow-hidden">
          <div className="flex whitespace-nowrap animate-marquee">
            {[...techStack, ...techStack].map((tech, i) => (
              <span key={i} className="text-6xl md:text-8xl font-display font-black tracking-tighter px-10 text-white/[0.03] hover:text-primary/10 transition-colors cursor-default">
                {tech.name}
              </span>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
      `}</style>
    </section>
  );
};

export default SkillsSection;
