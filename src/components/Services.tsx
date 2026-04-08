import React from 'react';
import { motion } from 'motion/react';
import { Dumbbell, Heart, TrendingDown, TrendingUp, UserCheck, ArrowRight } from 'lucide-react';
import { cn } from '@/src/lib/utils';

const services = [
  {
    icon: Dumbbell,
    title: 'Strength Training',
    description: 'Build muscle and increase power with our extensive range of free weights and machines.',
    image: 'data:image/jpeg;base64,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'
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
