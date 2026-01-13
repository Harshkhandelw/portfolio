import { useRef, useState } from 'react';
import { cn } from '@/lib/utils';

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  href?: string;
}

const MagneticButton = ({ children, className, onClick, href }: MagneticButtonProps) => {
  const buttonRef = useRef<HTMLButtonElement | HTMLAnchorElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!buttonRef.current) return;

    const rect = buttonRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const deltaX = (e.clientX - centerX) * 0.3;
    const deltaY = (e.clientY - centerY) * 0.3;

    setPosition({ x: deltaX, y: deltaY });
  };

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 });
  };

  const baseStyles = cn(
    'relative inline-flex items-center justify-center px-8 py-4 font-medium text-primary-foreground',
    'bg-primary overflow-hidden transition-all duration-300 ease-out',
    'before:absolute before:inset-0 before:bg-secondary before:origin-bottom before:scale-y-0',
    'before:transition-transform before:duration-500 hover:before:scale-y-100',
    'group',
    className
  );

  const Component = href ? 'a' : 'button';
  const props = {
    ref: buttonRef as any,
    className: baseStyles,
    onMouseMove: handleMouseMove,
    onMouseLeave: handleMouseLeave,
    onClick,
    ...(href && { href, target: '_blank', rel: 'noopener noreferrer' }),
    style: {
      transform: `translate(${position.x}px, ${position.y}px)`,
    },
  };

  return (
    <Component {...props}>
      <span className="relative z-10 transition-colors duration-300 group-hover:text-secondary-foreground">
        {children}
      </span>
    </Component>
  );
};

export default MagneticButton;
