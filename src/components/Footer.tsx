import React from 'react';
import { Dumbbell, Instagram, Facebook, Twitter, Youtube, MapPin, Phone, Mail } from 'lucide-react';
import { Link } from 'react-scroll';

export const Footer = () => {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 pt-24 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="space-y-8">
            <div className="flex items-center gap-3">
              <div className="bg-gold p-2 rounded-xl gold-glow">
                <Dumbbell className="w-6 h-6 text-zinc-950" />
              </div>
              <div className="flex flex-col">
                <span className="font-display font-black text-xl tracking-tighter leading-none">
                  UNISEX <span className="text-gold italic">FITNESS</span>
                </span>
                <span className="text-[8px] font-black tracking-[0.4em] text-zinc-500 uppercase">Ludhiana</span>
              </div>
            </div>
            <p className="text-zinc-500 text-sm leading-relaxed font-light">
              Ludhiana's premier fitness destination. We are committed to providing 
              the best environment for your physical and mental transformation.
            </p>
            <div className="flex gap-4">
              {[Instagram, Facebook, Twitter, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-11 h-11 rounded-2xl bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-400 hover:bg-gold hover:text-zinc-950 hover:border-gold transition-all duration-500">
                  <Icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display font-black text-xs mb-10 uppercase tracking-[0.3em] text-gold">Navigation</h4>
            <ul className="space-y-4">
              {['Home', 'About', 'Services', 'Membership', 'Gallery', 'Contact'].map((item) => (
                <li key={item}>
                  <Link
                    to={item.toLowerCase()}
                    smooth={true}
                    className="text-zinc-500 hover:text-gold transition-all duration-300 cursor-pointer text-sm font-light flex items-center gap-2 group"
                  >
                    <span className="w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-4" />
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-display font-bold text-lg mb-8 uppercase tracking-widest">Contact Us</h4>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-gold shrink-0" />
                <span className="text-zinc-500 text-sm">Nitesh Vihar, Baba Deep Singh Nagar, Ludhiana, Punjab</span>
              </li>
              <li className="flex items-center gap-4">
                <Phone className="w-5 h-5 text-gold shrink-0" />
                <span className="text-zinc-500 text-sm">+91 98765 43210</span>
              </li>
              <li className="flex items-center gap-4">
                <Mail className="w-5 h-5 text-gold shrink-0" />
                <span className="text-zinc-500 text-sm">info@unisexfitness.com</span>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h4 className="font-display font-bold text-lg mb-8 uppercase tracking-widest">Opening Hours</h4>
            <ul className="space-y-4">
              <li className="flex justify-between text-sm">
                <span className="text-zinc-500">Monday - Saturday</span>
                <span className="text-gold font-bold">6AM - 10PM</span>
              </li>
              <li className="flex justify-between text-sm">
                <span className="text-zinc-500">Sunday</span>
                <span className="text-gold font-bold">6AM - 10PM</span>
              </li>
              <li className="pt-4">
                <p className="text-zinc-600 text-xs italic">
                  *Hours may vary on public holidays.
                </p>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-zinc-900 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-zinc-600 text-xs">
            © 2026 Unisex Fitness Gym. All rights reserved.
          </p>
          <div className="flex gap-8 text-zinc-600 text-xs">
            <a href="#" className="hover:text-gold transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-gold transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
