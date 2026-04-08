import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { Menu, X, Dumbbell } from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { motion, AnimatePresence } from 'motion/react';

const navLinks = [
  { name: 'Home', to: 'home' },
  { name: 'About', to: 'about' },
  { name: 'Services', to: 'services' },
  { name: 'Facilities', to: 'facilities' },
  { name: 'Membership', to: 'membership' },
  { name: 'Gallery', to: 'gallery' },
  { name: 'Contact', to: 'contact' },
];

interface NavbarProps {
  onJoinClick: () => void;
}

export const Navbar = ({ onJoinClick }: NavbarProps) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4',
        isScrolled ? 'glass py-3' : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <Link
          to="home"
          smooth={true}
          duration={500}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="bg-gold p-2 rounded-xl group-hover:rotate-[15deg] transition-all duration-500 gold-glow">
            <Dumbbell className="w-6 h-6 text-zinc-950" />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-black text-xl tracking-tighter leading-none">
              UNISEX <span className="text-gold italic">FITNESS</span>
            </span>
            <span className="text-[8px] font-black tracking-[0.4em] text-zinc-500 uppercase">Ludhiana</span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-10">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              smooth={true}
              duration={500}
              spy={true}
              activeClass="text-gold"
              className="text-[10px] font-black text-zinc-400 hover:text-gold transition-all cursor-pointer uppercase tracking-[0.2em] relative group/link"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-gold transition-all duration-300 group-hover/link:w-full" />
            </Link>
          ))}
          <button 
            onClick={onJoinClick}
            className="bg-gold hover:bg-gold-light text-zinc-950 px-8 py-3 rounded-full font-black text-xs tracking-widest transition-all transform hover:scale-105 active:scale-95 gold-glow uppercase"
          >
            Start Journey
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-zinc-100"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 glass border-t border-zinc-800 p-6 md:hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  smooth={true}
                  duration={500}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-lg font-medium text-zinc-300 hover:text-gold transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <button 
                onClick={onJoinClick}
                className="bg-gold text-zinc-950 w-full py-3 rounded-xl font-black text-xs tracking-widest uppercase"
              >
                Start Journey
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};
