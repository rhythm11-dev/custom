import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Maximize2, X } from 'lucide-react';

const galleryItems = [
  {
    id: 7,
    src: 'https://lh3.googleusercontent.com/gps-cs-s/AHVAwerViEP8iczLO5hZUu1TKxXcxcLZqezGZI5PsV59rl0q8wA9d78e5C26qpBzFj8AMNx3B-1CMGBo6Qo9s0WtpAC-yBfrnu_D_KKLiDJNF3Mn7YwEDoqaZVEVrtvPLm8PJMHuY-rCig=w1200-h1600-k-no',
    title: 'Gym View 1'
  },
  {
    id: 8,
    src: 'https://lh3.googleusercontent.com/gps-cs-s/AHVAwepay01K09SzOXD9garom80RNeNC42NI30TaIgKT0nv6sBJyXRzHFWy9pmTz-vMAwAyX6GmYggEFEikq0UIi1UrlrbcL5Pp0OB_z0JBlBR1I3M89pDwyjXdlThuVFWHXjSjFx8Y1=w1200-h1600-k-no',
    title: 'Gym View 2'
  },
  {
    id: 9,
    src: 'https://lh3.googleusercontent.com/gps-cs-s/AHVAweq2ena6INzc-cgBrHHS_8vxMV3sME30xUB_ThHV4s_IFioioiqBVS8eynMmE05S4YPwhdhr9DXaQJclO-W97_r-d8eCZ0lwXEM_u_viF2rDsRY0skKNOOpV7uKP_rQ1jKWejX8ysg=w1200-h1600-k-no',
    title: 'Gym View 3'
  }
];

export const Gallery = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-24 bg-zinc-950 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-display text-4xl md:text-5xl font-bold mb-4"
          >
            GYM <span className="text-gold">GALLERY</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-zinc-500 max-w-2xl mx-auto mb-12"
          >
            Explore our facility and high-quality equipment.
          </motion.p>
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {galleryItems.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="relative group aspect-[4/3] overflow-hidden rounded-3xl cursor-pointer"
                onClick={() => setSelectedImage(item.src)}
              >
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-zinc-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-6 text-center">
                  <Maximize2 className="w-8 h-8 text-gold mb-4 transform translate-y-4 group-hover:translate-y-0 transition-transform" />
                  <h4 className="text-xl font-bold text-white mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform delay-75">{item.title}</h4>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-10">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImage(null)}
              className="absolute inset-0 bg-zinc-950/90 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="relative max-w-5xl w-full aspect-video rounded-3xl overflow-hidden shadow-2xl"
            >
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-6 right-6 z-10 w-12 h-12 rounded-full bg-zinc-900/50 text-white flex items-center justify-center hover:bg-gold hover:text-zinc-950 transition-all"
              >
                <X className="w-6 h-6" />
              </button>
              <img
                src={selectedImage}
                alt="Enlarged view"
                className="w-full h-full object-contain"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
