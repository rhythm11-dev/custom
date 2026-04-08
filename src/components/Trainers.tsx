import React from 'react';
import { motion } from 'motion/react';
import { Instagram, Twitter, Linkedin } from 'lucide-react';

const trainers = [
  {
    name: 'Manak Sir',
    role: 'Head Trainer & Founder',
    specialization: 'Bodybuilding & Nutrition',
    experience: '10+ Years',
    image: 'https://images.unsplash.com/photo-1567013127542-490d757e51fe?q=80&w=1974&auto=format&fit=crop'
  },
  {
    name: 'Sarah Singh',
    role: 'Fitness Coach',
    specialization: 'Weight Loss & Yoga',
    experience: '6+ Years',
    image: 'https://images.unsplash.com/photo-1548690312-e3b507d17a47?q=80&w=1974&auto=format&fit=crop'
  },
  {
    name: 'Rahul Verma',
    role: 'Strength Coach',
    specialization: 'Powerlifting',
    experience: '8+ Years',
    image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop'
  }
];

export const Trainers = () => {
  return (
    <section id="trainers" className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <motion.h2 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="font-display text-4xl md:text-5xl font-bold mb-4"
            >
              MEET OUR <span className="text-gold">EXPERT COACHES</span>
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-zinc-500 max-w-xl"
            >
              Our trainers are more than just coaches; they are your partners in your fitness journey.
            </motion.p>
          </div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="hidden md:block"
          >
            <button className="text-gold border-b border-gold pb-1 font-bold tracking-widest text-sm hover:text-gold-light hover:border-gold-light transition-all">
              VIEW ALL TRAINERS
            </button>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-3 gap-10">
          {trainers.map((trainer, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="relative aspect-[3/4] overflow-hidden rounded-3xl mb-6">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center p-8">
                  <div className="flex gap-4">
                    <button className="w-10 h-10 rounded-full bg-gold text-zinc-950 flex items-center justify-center hover:scale-110 transition-transform">
                      <Instagram className="w-5 h-5" />
                    </button>
                    <button className="w-10 h-10 rounded-full bg-gold text-zinc-950 flex items-center justify-center hover:scale-110 transition-transform">
                      <Twitter className="w-5 h-5" />
                    </button>
                    <button className="w-10 h-10 rounded-full bg-gold text-zinc-950 flex items-center justify-center hover:scale-110 transition-transform">
                      <Linkedin className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>
              <h3 className="font-display text-2xl font-bold mb-1">{trainer.name}</h3>
              <p className="text-gold text-sm font-bold uppercase tracking-widest mb-3">{trainer.role}</p>
              <div className="flex items-center gap-4 text-zinc-500 text-xs uppercase tracking-widest font-medium">
                <span>{trainer.specialization}</span>
                <span className="w-1 h-1 bg-zinc-700 rounded-full" />
                <span>{trainer.experience} Exp</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
