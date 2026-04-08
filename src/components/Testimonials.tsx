import React from 'react';
import { motion } from 'motion/react';
import { Quote, Star } from 'lucide-react';

const testimonials = [
  {
    name: 'Amit Sharma',
    role: 'Member since 2023',
    content: 'Amazing facility, top equipment and great environment. The trainers are very supportive and knowledgeable.',
    rating: 5,
    image: 'https://i.pravatar.cc/150?u=amit'
  },
  {
    name: 'Priya Kaur',
    role: 'Member since 2024',
    content: 'Best for beginners! I was nervous starting out, but the friendly staff and clean gym made me feel right at home.',
    rating: 5,
    image: 'https://i.pravatar.cc/150?u=priya'
  },
  {
    name: 'Sandeep Singh',
    role: 'Member since 2022',
    content: 'The ambiance and lighting are perfect for an intense workout. Hygiene is top-notch, which is very important to me.',
    rating: 4,
    image: 'https://i.pravatar.cc/150?u=sandeep'
  }
];

export const Testimonials = () => {
  return (
    <section className="py-24 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-4xl md:text-5xl font-bold mb-4"
          >
            WHAT OUR <span className="text-gold">MEMBERS SAY</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-zinc-500 max-w-2xl mx-auto"
          >
            Real stories from real people who transformed their lives at Unisex Fitness Gym.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-zinc-900/50 p-8 rounded-3xl border border-zinc-800 relative group hover:border-gold/30 transition-all"
            >
              <Quote className="absolute top-6 right-8 w-10 h-10 text-gold/10 group-hover:text-gold/20 transition-colors" />
              
              <div className="flex text-gold mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>

              <p className="text-zinc-300 mb-8 italic leading-relaxed">
                "{testimonial.content}"
              </p>

              <div className="flex items-center gap-4">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-zinc-800"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-bold text-zinc-100">{testimonial.name}</h4>
                  <p className="text-zinc-500 text-xs uppercase tracking-widest">{testimonial.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
