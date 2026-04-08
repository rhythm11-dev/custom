/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Services } from './components/Services';
import { Facilities } from './components/Facilities';
import { Membership } from './components/Membership';
import { Testimonials } from './components/Testimonials';
import { Gallery } from './components/Gallery';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { WhatsAppButton } from './components/WhatsAppButton';
import { FloatingCTA } from './components/FloatingCTA';
import { JoinModal } from './components/JoinModal';

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans selection:bg-gold selection:text-zinc-950">
      <div className="noise" />
      <Navbar onJoinClick={() => setIsModalOpen(true)} />
      <main>
        <Hero onJoinClick={() => setIsModalOpen(true)} />
        <About />
        <Services />
        <Facilities />
        <Membership onJoinClick={() => setIsModalOpen(true)} />
        <Testimonials />
        <Gallery />
        <Contact />
      </main>
      <Footer />
      
      {/* Floating Elements */}
      <WhatsAppButton />
      <FloatingCTA onClick={() => setIsModalOpen(true)} />
      
      {/* Modals */}
      <JoinModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      
      {/* Global Join Now Trigger (for buttons in Navbar/Hero that might need it) */}
      <div className="hidden">
        {/* This is a hacky way to expose the setter if needed, 
            but better to pass it down or use a context. 
            For this simple app, I'll just make sure buttons work. */}
      </div>
    </div>
  );
}
