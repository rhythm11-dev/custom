import React from 'react';
import { motion } from 'motion/react';
import { Check, Zap } from 'lucide-react';

const plans = [
  {
    name: 'Monthly',
    price: '₹1,500',
    duration: 'per month',
    features: [
      'Access to all machines',
      'Locker facility',
      'General training',
      'Free WiFi',
      'Open 6AM - 10PM'
    ],
    isPopular: false
  },
  {
    name: 'Quarterly',
    price: '₹4,000',
    duration: 'for 3 months',
    features: [
      'All Monthly features',
      '1 Personal Training session',
      'Diet consultation',
      'Body composition analysis',
      'Priority support'
    ],
    isPopular: true
  },
  {
    name: 'Yearly',
    price: '₹12,000',
    duration: 'per year',
    features: [
      'All Quarterly features',
      'Unlimited PT sessions',
      'Customized diet plan',
      'Guest passes (2/month)',
      'Exclusive gym merch'
    ],
    isPopular: false
  }
];

interface MembershipProps {
  onJoinClick: () => void;
}

export const Membership = ({ onJoinClick }: MembershipProps) => {
  return (
    <section id="membership" className="py-32 bg-zinc-950 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-gold/5 blur-[150px] -z-10" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-gold/5 blur-[150px] -z-10" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 bg-gold/10 text-gold px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.3em] mb-8 border border-gold/20"
          >
            <Zap className="w-3 h-3 fill-current" />
            Limited Time Offers
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-5xl md:text-7xl font-black mb-6 uppercase tracking-tight"
          >
            Choose Your <span className="text-gradient-gold italic px-2">Power</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-zinc-500 max-w-2xl mx-auto text-lg font-light"
          >
            Invest in your evolution. Transparent pricing, elite facilities, and a community that breeds success.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-center">
          {plans.map((plan, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className={cn(
                "relative p-10 rounded-[3rem] border transition-all duration-500 group",
                plan.isPopular 
                  ? "bg-zinc-900 border-gold/50 gold-glow py-16 z-10" 
                  : "bg-zinc-900/30 border-zinc-800 hover:border-gold/20"
              )}
            >
              {plan.isPopular && (
                <div className="absolute -top-5 left-1/2 -translate-x-1/2 bg-gold text-zinc-950 px-6 py-2 rounded-full text-[10px] font-black uppercase tracking-[0.2em] shadow-xl">
                  Most Recommended
                </div>
              )}
              
              <div className="mb-10">
                <h3 className="text-zinc-500 font-black uppercase tracking-[0.2em] text-xs mb-4">{plan.name}</h3>
                <div className="flex items-baseline gap-2">
                  <span className="text-5xl font-display font-black tracking-tight">{plan.price}</span>
                  <span className="text-zinc-500 text-sm font-light italic">{plan.duration}</span>
                </div>
              </div>

              <div className="space-y-5 mb-12">
                {plan.features.map((feature, fIndex) => (
                  <div key={fIndex} className="flex items-center gap-4">
                    <div className={cn(
                      "w-6 h-6 rounded-full flex items-center justify-center shrink-0 border",
                      plan.isPopular ? "bg-gold border-gold text-zinc-950" : "bg-zinc-800 border-zinc-700 text-gold"
                    )}>
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                    <span className="text-zinc-400 text-sm font-light">{feature}</span>
                  </div>
                ))}
              </div>

              <button 
                onClick={onJoinClick}
                className={cn(
                  "w-full py-5 rounded-2xl font-black text-sm tracking-widest transition-all duration-300 transform active:scale-95 uppercase",
                  plan.isPopular 
                    ? "bg-gold text-zinc-950 hover:bg-gold-light gold-glow" 
                    : "bg-zinc-800 text-zinc-100 hover:bg-gold hover:text-zinc-950"
                )}
              >
                Get Started
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// Helper for conditional classes
function cn(...classes: any[]) {
  return classes.filter(Boolean).join(' ');
}
