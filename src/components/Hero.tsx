import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Star } from 'lucide-react';
import { Link } from 'react-scroll';

interface HeroProps {
  onJoinClick: () => void;
}

export const Hero = ({ onJoinClick }: HeroProps) => {
  return (
    <section id="home" className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <motion.img
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, repeat: Infinity, repeatType: "reverse" }}
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop"
          alt="Gym Background"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/90 via-zinc-950/40 to-zinc-950" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,#09090b_100%)] opacity-60" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center pt-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="inline-flex items-center gap-2 mb-8 bg-zinc-900/50 backdrop-blur-md border border-zinc-800 px-4 py-2 rounded-full"
        >
          <div className="flex text-gold">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3 h-3 fill-current" />
            ))}
          </div>
          <span className="text-zinc-400 text-[10px] font-bold tracking-[0.2em] uppercase">
            Ludhiana's #1 Rated Fitness Hub
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-7xl md:text-[10rem] font-black mb-8 tracking-tight leading-[0.95] uppercase"
        >
          <span className="block">Unleash</span>
          <span className="text-gradient-gold italic px-2">Greatness</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-zinc-400 text-lg md:text-2xl max-w-2xl mx-auto mb-12 leading-relaxed font-light"
        >
          Elevate your performance at Ludhiana's most exclusive unisex training facility. 
          Where elite coaching meets world-class equipment.
        </motion.p>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] text-zinc-500 uppercase tracking-[0.3em] font-bold">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-gold to-transparent" />
      </motion.div>

      {/* Floating Stats - Redesigned */}
      <div className="absolute bottom-0 left-0 right-0 hidden lg:block py-12 bg-gradient-to-t from-zinc-950 to-transparent">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-3 gap-12">
          <div className="flex flex-col items-center gap-1">
            <span className="text-gold font-display text-4xl font-black tracking-tighter">10+</span>
            <span className="text-zinc-500 text-[10px] font-bold tracking-[0.2em] uppercase">Elite Coaches</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <span className="text-gold font-display text-4xl font-black tracking-tighter">50+</span>
            <span className="text-zinc-500 text-[10px] font-bold tracking-[0.2em] uppercase">Pro Machines</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <span className="text-gold font-display text-4xl font-black tracking-tighter">24/7</span>
            <span className="text-zinc-500 text-[10px] font-bold tracking-[0.2em] uppercase">Access Support</span>
          </div>
        </div>
      </div>
    </section>
  );
};
