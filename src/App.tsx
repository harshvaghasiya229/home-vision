/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ChevronDown, 
  ArrowRight,
  Maximize2,
  X
} from 'lucide-react';

// Using high-quality interior images that match the aesthetic of the user's uploads
// (Light beige, minimalist, elegant, modern)
const DESIGN_IMAGES = [
  {
    id: 1,
    url: "/gallery/08-living-room-seating.jpeg",
    title: "Living Room Seating",
    subtitle: "An inviting lounge shaped by warmth and calm."
  },
  {
    id: 2,
    url: "/gallery/02-master-bedroom-angle.jpeg",
    title: "Master Bedroom",
    subtitle: "Soft layers and elegant symmetry define the suite."
  },
  {
    id: 3,
    url: "/gallery/04-bedroom-wide-angle.jpeg",
    title: "Bedroom Retreat",
    subtitle: "A serene composition with sculpted details and light."
  },
  {
    id: 4,
    url: "/gallery/11-dining-living-flow.jpeg",
    title: "Dining and Living Flow",
    subtitle: "A seamless layout created for everyday connection."
  }
];

const GALLERY_IMAGES = [
  { id: 1, url: "/gallery/01-master-bedroom-front.jpeg", title: "Master Bedroom Front View" },
  { id: 2, url: "/gallery/02-master-bedroom-angle.jpeg", title: "Master Bedroom Corner View" },
  { id: 3, url: "/gallery/03-bedroom-arch-wall.jpeg", title: "Bedroom Feature Wall" },
  { id: 4, url: "/gallery/04-bedroom-wide-angle.jpeg", title: "Bedroom Wide Composition" },
  { id: 5, url: "/gallery/05-bedroom-front-view.jpeg", title: "Bedroom Symmetry View" },
  { id: 6, url: "/gallery/06-bedroom-window-side.jpeg", title: "Bedroom Window Side" },
  { id: 7, url: "/gallery/07-bedroom-lounge-corner.jpeg", title: "Bedroom Lounge Corner" },
  { id: 8, url: "/gallery/08-living-room-seating.jpeg", title: "Living Room Seating" },
  { id: 9, url: "/gallery/09-living-room-tv-wall.jpeg", title: "Living Room TV Wall" },
  { id: 10, url: "/gallery/10-kitchen-main.jpeg", title: "Kitchen Main View" },
  { id: 11, url: "/gallery/11-dining-living-flow.jpeg", title: "Dining and Living Flow" },
  { id: 12, url: "/gallery/12-dining-kitchen-view.jpeg", title: "Dining to Kitchen View" },
  { id: 13, url: "/gallery/13-kitchen-dining-angle.jpeg", title: "Kitchen and Dining Angle" },
];

export default function App() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <div className="min-h-screen bg-[#F9F8F6] text-[#2D2D2D] font-serif selection:bg-[#E5E1DA] selection:text-[#2D2D2D]">
      {/* Hero Section */}
      <section className="relative h-screen flex flex-col items-center justify-center text-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="z-10"
        >
          <span className="text-[10px] uppercase tracking-[0.4em] text-[#8C8C8C] mb-6 block">
            A Personal Presentation
          </span>
          <h1 className="text-5xl md:text-7xl font-light tracking-tight mb-8 leading-tight">
            <span className="font-hindi block mb-4">तेजमिदम्</span>
            <span className="italic">Home Vision</span>
          </h1>
          <div className="w-px h-24 bg-[#D1CFC7] mx-auto mt-12" />
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[9px] uppercase tracking-widest text-[#8C8C8C]">Begin Exploration</span>
          <ChevronDown className="w-4 h-4 text-[#8C8C8C] animate-bounce" />
        </motion.div>
      </section>

      {/* Introduction */}
      <section className="py-32 px-6 max-w-3xl mx-auto text-center">
        <motion.p 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-2xl md:text-3xl font-light leading-relaxed text-[#4A4A4A]"
        >
          "We believe a home should be a reflection of your soul—a quiet, elegant space where every detail whispers comfort and every view inspires peace."
        </motion.p>
      </section>

      {/* Image Showcase - Vertical Flow */}
      <div className="space-y-40 pb-40">
        {DESIGN_IMAGES.map((image, index) => (
          <section key={image.id} className="px-6 md:px-20">
            <div className={`flex flex-col ${index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 lg:gap-24 items-center`}>
              <motion.div 
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="flex-1 w-full"
              >
                <div className="relative group overflow-hidden rounded-sm">
                  <img 
                    src={image.url} 
                    alt={image.title} 
                    className="w-full aspect-[4/5] md:aspect-[16/10] object-cover transition-transform duration-[2s] group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors duration-500" />
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.3 }}
                className="flex-1 max-w-md text-left"
              >
                <span className="text-[10px] uppercase tracking-[0.3em] text-[#8C8C8C] mb-4 block">
                  0{index + 1} — {image.title}
                </span>
                <h2 className="text-4xl font-light mb-6 tracking-tight">{image.subtitle}</h2>
                <p className="text-[#6B6B6B] leading-relaxed mb-8">
                  Carefully selected materials and a palette of warm neutrals create an atmosphere that is both timeless and contemporary.
                </p>
                <button className="group flex items-center gap-3 text-xs uppercase tracking-widest font-bold text-[#2D2D2D] hover:text-[#8C8C8C] transition-colors">
                  View Detail <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
                </button>
              </motion.div>
            </div>
          </section>
        ))}
      </div>

      {/* Gallery Section */}
      <section className="py-40 px-6 md:px-20 border-t border-[#D1CFC7]">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <span className="text-[10px] uppercase tracking-[0.4em] text-[#8C8C8C] mb-6 block">
              The Collection
            </span>
            <h2 className="text-4xl md:text-6xl font-light tracking-tight">Gallery of <span className="italic">Vision</span></h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {GALLERY_IMAGES.map((image) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="group relative cursor-pointer overflow-hidden rounded-sm aspect-square"
                onClick={() => setSelectedImage(image.url)}
              >
                <img 
                  src={image.url} 
                  alt={image.title} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-500 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-4 group-hover:translate-y-0">
                    <div className="w-12 h-12 rounded-full bg-white/90 flex items-center justify-center">
                      <Maximize2 className="w-5 h-5 text-[#2D2D2D]" />
                    </div>
                  </div>
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                  <p className="text-white text-[10px] uppercase tracking-widest font-medium">
                    {image.title}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4 md:p-10"
            onClick={() => setSelectedImage(null)}
          >
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="absolute top-6 right-6 text-white hover:text-[#8C8C8C] transition-colors z-[60]"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedImage(null);
              }}
            >
              <X className="w-8 h-8" />
            </motion.button>
            
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="relative max-w-7xl w-full h-full flex items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage}
                alt="Gallery Preview"
                className="max-w-full max-h-full object-contain shadow-2xl"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Closing Section */}
      <section className="py-40 px-6 bg-[#E5E1DA] text-center">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-4xl md:text-6xl font-light mb-12 tracking-tight">Let's bring this vision to life.</h2>
          <p className="text-[#4A4A4A] mb-12 text-lg">
            This design is just the beginning. We are excited to refine every detail with you to ensure your home is exactly as you've imagined.
          </p>
          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <button className="px-10 py-4 bg-[#2D2D2D] text-white text-xs uppercase tracking-widest hover:bg-[#4A4A4A] transition-colors">
              Schedule a Review
            </button>
            <button className="px-10 py-4 border border-[#2D2D2D] text-[#2D2D2D] text-xs uppercase tracking-widest hover:bg-[#2D2D2D] hover:text-white transition-colors">
              Download Presentation
            </button>
          </div>
        </div>
      </section>

      {/* Simple Footer */}
      <footer className="py-12 px-6 text-center border-t border-[#D1CFC7]">
        <span className="text-[10px] uppercase tracking-[0.4em] text-[#8C8C8C]">
          Exclusively Prepared for You
        </span>
      </footer>
    </div>
  );
}
