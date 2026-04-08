import React from 'react';
import { motion } from 'motion/react';
import { Dumbbell, Heart, TrendingDown, TrendingUp, UserCheck, ArrowRight } from 'lucide-react';
import { cn } from '@/src/lib/utils';

const services = [
  {
    icon: Dumbbell,
    title: 'Strength Training',
    description: 'Build muscle and increase power with our extensive range of free weights and machines.',
    image: 'https://images.unsplash.com/photo-1581009146145-b5ef03a7403f?q=80&w=2070&auto=format&fit=crop'
  },
  {
    icon: Heart,
    title: 'Cardio Training',
    description: 'Improve your cardiovascular health with modern treadmills, ellipticals, and cycles.',
    image: 'https://images.unsplash.com/photo-1538805060514-97d9cc17730c?q=80&w=1974&auto=format&fit=crop'
  },
  {
    icon: TrendingDown,
    title: 'Weight Loss',
    description: 'Customized fat-loss programs combining high-intensity workouts and nutritional guidance.',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop'
  },
  {
    icon: TrendingUp,
    title: 'Muscle Gain',
    description: 'Hypertrophy-focused routines designed to help you pack on lean muscle mass.',
    image: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=2070&auto=format&fit=crop'
  },
  {
    icon: UserCheck,
    title: 'Personal Training',
    description: 'One-on-one sessions with our expert trainers for personalized attention and faster results.',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070&auto=format&fit=crop'
  }
];

export const Services = () => {
  return (
    <section id="services" className="py-32 bg-zinc-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
          <div className="max-w-2xl">
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-gold text-xs font-black tracking-[0.4em] uppercase block mb-4"
            >
              Elite Programs
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-display text-5xl md:text-7xl font-black mb-0 leading-tight uppercase tracking-tight"
            >
              Push Your <span className="text-gradient-gold italic px-2">Limits</span>
            </motion.h2>
          </div>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-zinc-500 max-w-md text-lg font-light leading-relaxed"
          >
            Tailored fitness solutions designed for those who demand excellence. 
            From high-intensity cardio to precision strength training.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={cn(
                "group relative overflow-hidden rounded-[2.5rem] bg-zinc-900/50 border border-zinc-800/50 hover:border-gold/30 transition-all duration-500",
                index === 0 || index === 3 ? "md:col-span-3" : "md:col-span-2",
                index === 4 ? "md:col-span-6" : ""
              )}
            >
              <div className="absolute inset-0 z-0">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover opacity-20 group-hover:opacity-40 group-hover:scale-105 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent" />
              </div>
              
              <div className="relative z-10 p-10 h-full flex flex-col justify-end min-h-[320px]">
                <div className="w-14 h-14 rounded-2xl bg-gold/10 backdrop-blur-md flex items-center justify-center text-gold mb-8 group-hover:bg-gold group-hover:text-zinc-950 transition-all duration-500">
                  <service.icon className="w-7 h-7" />
                </div>
                <h3 className="font-display text-3xl font-black mb-4 uppercase tracking-tighter">{service.title}</h3>
                <p className="text-zinc-400 text-base font-light leading-relaxed max-w-sm opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0">
                  {service.description}
                </p>
                
                <div className="mt-8 flex items-center gap-2 text-gold text-xs font-bold tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-all duration-500 delay-100">
                  Learn More <ArrowRight className="w-4 h-4" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
