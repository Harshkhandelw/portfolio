import { useRef, useState } from 'react';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';
import { motion, useInView } from 'framer-motion';

const projects = [
  {
    title: 'Orfy Backend',
    description: 'A robust server-side architecture for design management, engineered with Node.js and Express to handle Figma-to-code workflows and relational data persistence.',
    tech: ['Node.js', 'Express.js', 'PostgreSQL', 'API Design'],
    image: 'https://images.unsplash.com/photo-1558494949-ef8b565b1cd5?w=1000&q=80',
    github: 'https://github.com/Harshkhandelw',
    live: 'https://orfybackend.onrender.com/',
    featured: true,
  },
  {
    title: 'Hotel Reception System',
    description: 'A performance-optimized reception interface built with React.js, featuring real-time state management and seamless navigation architecture.',
    tech: ['React.js', 'React Router', 'JSON Server'],
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1000&q=80',
    github: 'https://github.com/Harshkhandelw',
    live: '#',
    featured: false,
  },
  {
    title: 'CommercialWeb',
    description: 'High-fidelity commercial replication for service bookings. Engineered for rapid transactions and accessibility-first user workflows.',
    tech: ['React.js', 'Node.js', 'Express.js', 'JavaScript'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=1000&q=80',
    github: 'https://github.com/Harshkhandelw',
    live: 'https://commercial-murex.vercel.app/',
    featured: true,
  },
  {
    title: 'Relational CRUD Core',
    description: 'A server-side architecture built with Node.js and Express.js, implementing robust relational data models and secure RESTful endpoints.',
    tech: ['Node.js', 'Express.js', 'PostgreSQL'],
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1000&q=80',
    github: 'https://github.com/Harshkhandelw',
    live: '#',
    featured: false,
  },
];

const ProjectCard = ({
  project,
  index,
}: {
  project: typeof projects[0];
  index: number;
}) => {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 30 },
        visible: { opacity: 1, y: 0, transition: { type: 'spring', stiffness: 100, damping: 20 } as const }
      }}
      className={`group relative ${project.featured ? 'md:col-span-2 lg:col-span-1' : ''}`}
    >
      <div className="relative h-full space-y-6">
        {/* Image Container */}
        <div className="relative aspect-[16/10] rounded-[2rem] overflow-hidden bg-white/5 border border-white/10 group-hover:border-primary/50 transition-colors duration-500">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover grayscale-[0.2] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0c] via-transparent to-transparent opacity-60" />

          {/* External Trigger */}
          <div className="absolute top-6 right-6 translate-x-4 -translate-y-4 opacity-0 group-hover:translate-x-0 group-hover:-translate-y-0 group-hover:opacity-100 transition-all duration-500">
            <div className="p-3 bg-primary text-primary-foreground rounded-2xl shadow-xl shadow-primary/40">
              <ArrowUpRight size={20} />
            </div>
          </div>

          {/* Featured Badge */}
          {project.featured && (
            <div className="absolute bottom-6 left-6 px-3 py-1 bg-white/10 backdrop-blur-md border border-white/20 text-white text-[10px] font-bold tracking-widest uppercase rounded-full">
              Featured Case Study
            </div>
          )}
        </div>

        {/* Content */}
        <div className="px-4 pb-4">
          <div className="flex flex-wrap gap-2 mb-4">
            {project.tech.map((tech) => (
              <span key={tech} className="text-[10px] uppercase font-bold tracking-wider text-primary/70 px-2 py-1 rounded-md bg-primary/5">
                {tech}
              </span>
            ))}
          </div>

          <h3 className="text-2xl md:text-3xl font-display font-black tracking-tighter mb-3 group-hover:text-primary transition-colors">
            {project.title}
          </h3>
          <p className="text-muted-foreground/80 font-light leading-relaxed mb-6 line-clamp-2">
            {project.description}
          </p>

          <div className="flex items-center gap-6">
            <a href={project.live} target="_blank" className="flex items-center gap-2 text-sm font-bold hover:text-primary transition-colors">
              <ExternalLink size={16} />
              Visit Site
            </a>
            <a href={project.github} target="_blank" className="flex items-center gap-2 text-sm font-bold text-muted-foreground hover:text-foreground transition-colors">
              <Github size={16} />
              Code
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const ProjectsSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { margin: "-10%" });

  return (
    <section id="projects" ref={sectionRef} className="py-40 relative bg-transparent">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mb-24"
        >
          <span className="text-primary font-bold tracking-widest uppercase text-xs mb-4 inline-block">Portfolio</span>
          <h2 className="text-4xl md:text-8xl font-display font-black leading-tight tracking-tighter mb-8">
            Digital <span className="text-primary italic">Showcase</span>.
          </h2>
          <p className="text-xl text-muted-foreground font-light leading-relaxed">
            A curated selection of engineering-driven interfaces and brand-focused web architectures.
          </p>
        </motion.div>

        <motion.div
          variants={{
            visible: { transition: { staggerChildren: 0.2 } }
          }}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-20"
        >
          {projects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsSection;
