import { useEffect, useState } from 'react';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

const roles = ['Frontend Developer', 'React Specialist', 'UI Enthusiast', 'Creative Coder'];

const HeroSection = () => {
  const [currentRole, setCurrentRole] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const role = roles[currentRole];
    const timeout = setTimeout(
      () => {
        if (!isDeleting) {
          if (displayText.length < role.length) {
            setDisplayText(role.slice(0, displayText.length + 1));
          } else {
            setTimeout(() => setIsDeleting(true), 2000);
          }
        } else {
          if (displayText.length > 0) {
            setDisplayText(role.slice(0, displayText.length - 1));
          } else {
            setIsDeleting(false);
            setCurrentRole((prev) => (prev + 1) % roles.length);
          }
        }
      },
      isDeleting ? 50 : 100
    );

    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, currentRole]);

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 40, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 100, damping: 20 }
    },
  } as const;

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden py-20"
    >
      {/* Dynamic Atmospheric Background */}
      <div className="absolute inset-0 z-0 bg-transparent">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary/20 rounded-full blur-[120px] mix-blend-screen animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary/10 rounded-full blur-[120px] mix-blend-screen animate-pulse delay-700" />
        <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-secondary/10 rounded-full blur-[100px] mix-blend-screen animate-pulse delay-1000" />
        <div className="absolute bottom-[20%] left-[10%] w-[25%] h-[25%] bg-muted/10 rounded-full blur-[80px] mix-blend-screen animate-pulse delay-500" />
      </div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="container mx-auto px-6 relative z-10"
      >
        <div className="max-w-5xl mx-auto">


          <motion.div variants={itemVariants} className="space-y-4">
            <h1 className="text-5xl md:text-8xl lg:text-[7.5rem] font-display font-bold leading-[1.1] md:leading-[0.95] tracking-tight mb-8 break-words">
              Harsh <br className="hidden md:block" />
              <span className="text-gradient italic font-extrabold">Khandelwal</span>
            </h1>
          </motion.div>

          <motion.div variants={itemVariants} className="flex flex-col md:flex-row md:items-center gap-4 mb-10">
            <div className="h-px w-12 bg-primary/40 hidden md:block" />
            <p className="text-xl md:text-4xl font-normal tracking-tight text-foreground/90 flex flex-wrap items-center">
              <span className="font-serif italic mr-2 text-primary/60">A</span>
              <span className="text-primary font-semibold">{displayText}</span>
              <span className="inline-block w-0.5 h-6 md:h-10 bg-primary ml-1 animate-pulse align-middle" />
            </p>
          </motion.div>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-lg md:text-2xl text-muted-foreground/50 mb-16 max-w-3xl font-normal leading-relaxed tracking-tight"
          >
            Architecting <span className="text-foreground/80 font-semibold border-b border-primary/20">high-performance</span> digital interfaces at the intersection of design systems and React engineering.
          </motion.p>

          <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 md:gap-6">
            <button
              onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
              className="group relative px-8 py-4 bg-primary text-primary-foreground font-bold rounded-2xl overflow-hidden shadow-xl shadow-primary/20 active:scale-95 transition-transform text-center"
            >
              <span className="relative z-10">Explore Projects</span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </button>

            <div className="flex items-center gap-4">
              {[
                { icon: <Github size={22} />, href: 'https://github.com/Harshkhandelw' },
                { icon: <Linkedin size={22} />, href: 'https://www.linkedin.com/in/harsh-khandelwal-aa9058280/' },
                { icon: <Mail size={22} />, href: 'mailto:harshkhandelwal843@gmail.com' },
              ].map((social, i) => (
                <motion.a
                  key={i}
                  href={social.href}
                  target="_blank"
                  className="p-4 rounded-2xl bg-white/5 border border-white/10 text-foreground/60 hover:text-primary hover:border-primary/40 hover:bg-primary/5 transition-all active:scale-90"
                  whileHover={{ y: -5 }}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Floating Scroll Indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
        onClick={scrollToAbout}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 text-muted-foreground/40 hover:text-primary transition-colors active:scale-90"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Scroll</span>
          <ArrowDown size={24} className="animate-bounce" />
        </div>
      </motion.button>
    </section>
  );
};

export default HeroSection;
