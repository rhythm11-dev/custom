import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, Users, Sparkles, Zap } from 'lucide-react';

const features = [
  {
    icon: ShieldCheck,
    title: 'Hygiene First',
    description: 'Daily sanitization and deep cleaning to ensure a safe workout environment.'
  },
  {
    icon: Users,
    title: 'Expert Coaching',
    description: 'Certified trainers like Manak Sir to guide you through every rep.'
  },
  {
    icon: Sparkles,
    title: 'Premium Ambiance',
    description: 'Modern lighting and interiors designed to keep you motivated.'
  },
  {
    icon: Zap,
    title: 'Quality Equipment',
    description: 'Top-of-the-line machines for maximum efficiency and results.'
  }
];

export const About = () => {
  return (
    <section id="about" className="py-32 bg-zinc-950 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-12 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative"
          >
            <div className="aspect-[3/4] rounded-[3rem] overflow-hidden gold-glow border border-zinc-800">
              <img
                src="https://lh3.googleusercontent.com/gps-cs-s/AHVAwer7rK1gaNME4engxrXeJyq627Q52uq8f_2fxkkGfEr8t8mvCiSIVRaVwTB-AR88HydRRP3UR63fFK6RHbvBPQloDqonSdYKFPoP0aE9wy1C0hsSeV5TaLZkLBMI4EBvju27wwzRlX-Sthb0=w1200-h1600-k-no"
                alt="Unisex Fitness Gym Ludhiana"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                referrerPolicy="no-referrer"
              />
            </div>
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="absolute -bottom-10 -right-10 glass p-10 rounded-[2rem] hidden md:block border border-gold/20"
            >
              <p className="text-gold font-display text-6xl font-black tracking-tighter">4.3</p>
              <p className="text-zinc-400 text-[10px] uppercase tracking-[0.3em] font-black mt-2">Google Rating</p>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <span className="text-gold text-xs font-black tracking-[0.4em] uppercase block mb-6">Our Legacy</span>
            <h2 className="font-display text-5xl md:text-7xl font-black mb-8 leading-tight uppercase tracking-tight">
              Where <span className="text-gradient-gold italic px-2">Ambition</span> <br />
              Meets Action
            </h2>
            <p className="text-zinc-400 text-xl mb-12 leading-relaxed font-light max-w-xl">
              Located in the heart of Ludhiana, Unisex Fitness Gym is more than a training facility—it's a high-performance sanctuary for those committed to their evolution.
            </p>

            <div className="grid sm:grid-cols-2 gap-10">
              {features.map((feature, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  className="flex flex-col gap-4 group"
                >
                  <div className="w-14 h-14 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-zinc-950 transition-all duration-500">
                    <feature.icon className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-black uppercase tracking-tight mb-2">{feature.title}</h3>
                    <p className="text-zinc-500 text-sm leading-relaxed font-light">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
