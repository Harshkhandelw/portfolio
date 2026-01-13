import { Heart } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-20 border-t border-white/5 bg-transparent">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="text-center md:text-left">
            <a href="#home" className="text-3xl font-display font-black tracking-tighter">
              HK<span className="text-primary italic">.</span>
            </a>
          </div>

          <p className="text-sm text-muted-foreground/60 font-medium tracking-wide flex items-center gap-2">
            Built with <Heart className="text-primary animate-pulse" size={16} /> by Harsh Khandelwal
          </p>

          <p className="text-xs uppercase tracking-[0.2em] font-bold text-muted-foreground/40">
            © {currentYear} • All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
