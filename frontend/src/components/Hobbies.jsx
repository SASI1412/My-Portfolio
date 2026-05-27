import React from 'react';
import { motion } from 'framer-motion';
import { Cpu, Sparkles, Car, Compass, Camera, Utensils } from 'lucide-react';

const hobbies = [
  { icon: Cpu, label: 'PCB Design', desc: 'Designing and prototyping custom electronic circuits and embedded hardware.' },
  { icon: Sparkles, label: 'Exploring AI Tools', desc: 'Experimenting with generative AI, coding assistants, and machine learning models.' },
  { icon: Car, label: 'Going for car drives', desc: 'Going on scenic road trips, exploring new routes, and precision handling.' },
  { icon: Compass, label: 'Travelling', desc: 'Backpacking to new destinations, exploring cultures, and finding hidden landscapes.' },
  { icon: Camera, label: 'Photography', desc: 'Capturing moments, landscapes, and architectural details in high definition.' },
  { icon: Utensils, label: 'Cooking', desc: 'Experimenting with culinary arts, exploring international cuisines, and baking.' },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Hobbies() {
  return (
    <section id="hobbies" className="py-28 px-6 md:px-16 max-w-6xl mx-auto">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
      >
        <motion.div variants={fadeUp} className="mb-14">
          <span className="section-label">08 — Hobbies</span>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {hobbies.map(({ icon: Icon, label, desc }) => (
            <motion.div
              key={label}
              variants={fadeUp}
              whileHover={{ borderColor: 'rgba(34,211,238,0.2)' }}
              className="border border-slate-800 bg-slate-900/20 p-5 transition-colors duration-200"
            >
              <Icon size={18} className="text-cyan-500 mb-3" />
              <div className="text-sm font-medium text-slate-200 mb-1">{label}</div>
              <div className="text-xs text-slate-500 leading-relaxed">{desc}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
