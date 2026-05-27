import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const roles = [
  'Floorplanning',
  'Placement',
  'Routing',
  'Clock Tree Synthesis',
  'Static Timing Analysis',
  'Timing Closure',
  'Power Planning',
  'IR Drop Analysis',
  'Parasitic Extraction',
  'Congestion Optimization',
  'Physical Verification',
  'GDSII',
  'PnR Flow',
  'Setup Analysis',
  'Hold Analysis',
  'Clock Skew',
  'Latency Optimization',
  'Cell Utilization',
  'Metal Layers',
  'Power Grid',
  'Via Optimization',
  'Macro Placement',
  'CTS Optimization',
  'RC Extraction',
  'Backend VLSI',
  'Chip Finishing',
  'Physical Signoff',
  'Low Power Design',
  'Signal Integrity',
  'DRC',
  'LVS',
  'Netlist',
  'Standard Cells',
  'ASIC Design',
  'Innovus',
  'PrimeTime',
  'IC Compiler II',
];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex(i => (i + 1) % roles.length);
    }, 2200);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center grid-bg overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full"
          style={{ background: 'radial-gradient(circle, rgba(34,211,238,0.04) 0%, transparent 70%)' }} />
      </div>

      {/* Nav */}
      <nav className="absolute top-0 left-0 right-0 flex justify-between items-center px-8 py-6 z-10">
        <span className="font-mono text-xs text-slate-500 tracking-widest">// portfolio.v1</span>
        <div className="flex gap-8">
          {['about', 'projects', 'skills', 'contact'].map(item => (
            <a key={item} href={`#${item}`}
              className="font-mono text-xs text-slate-500 hover:text-cyan-400 transition-colors duration-200 tracking-wider uppercase">
              {item}
            </a>
          ))}
        </div>
      </nav>

      <div className="relative z-10 text-center px-6">
        {/* System label */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="font-mono text-xs text-cyan-500 tracking-[0.3em] uppercase mb-8"
        >
          Electronics Engineering · VLSI
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-5xl md:text-7xl font-bold mb-2 tracking-tight"
          style={{
            background: 'linear-gradient(135deg, #e2e8f0 0%, #94a3b8 40%, #22d3ee 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          SRI SASANK VATTIKUTI
        </motion.h1>

        {/* Signal line */}
        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.5, ease: 'easeOut' }}
          className="h-px w-48 mx-auto mb-8 origin-left"
          style={{ background: 'linear-gradient(90deg, transparent, #22d3ee, transparent)' }}
        />

        {/* Role rotator */}
        <div className="h-8 flex items-center justify-center mb-10">
          <AnimatePresence mode="wait">
            <motion.span
              key={roleIndex}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.4 }}
              className="font-mono text-base md:text-lg text-emerald-400 tracking-wide"
            >
              {roles[roleIndex]}
            </motion.span>
          </AnimatePresence>
        </div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="max-w-xl mx-auto text-slate-400 text-sm md:text-base leading-relaxed font-light"
        >
          Specializing in digital circuit design, RTL development, and CMOS implementation.
          Building silicon from specification to verified layout.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="flex gap-4 justify-center mt-10"
        >
          <a href="#projects"
            className="px-6 py-2.5 border border-cyan-500 text-cyan-400 font-mono text-xs tracking-widest uppercase hover:bg-cyan-500 hover:text-navy-900 transition-all duration-200">
            View Projects
          </a>
          <a href="#contact"
            className="px-6 py-2.5 border border-slate-700 text-slate-400 font-mono text-xs tracking-widest uppercase hover:border-slate-500 hover:text-slate-300 transition-all duration-200">
            Contact
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.6 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-xs text-slate-600 tracking-widest">scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="w-px h-8 bg-gradient-to-b from-slate-600 to-transparent"
        />
      </motion.div>
    </section>
  );
}
