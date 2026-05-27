import React from 'react';
import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function About() {
  return (
    <section id="about" className="py-28 px-6 md:px-16 max-w-6xl mx-auto">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={{ visible: { transition: { staggerChildren: 0.15 } } }}
      >
        <motion.div variants={fadeUp} className="mb-14">
          <span className="section-label">01 — About</span>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* LEFT: text */}
          <motion.div variants={fadeUp} className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-slate-100">
              Engineering silicon,<br />
              <span className="text-cyan-400">one gate at a time.</span>
            </h2>

            <p className="text-slate-400 leading-relaxed text-sm md:text-base">
              Passionate about VLSI design, embedded systems, and AI-driven tools, with a strong interest in building innovative electronic solutions that bridge hardware and intelligent software.
            </p>

            <p className="text-slate-400 leading-relaxed text-sm md:text-base">
              I enjoy transforming complex ideas into practical, efficient systems and continuously exploring emerging technologies to expand my technical expertise.
            </p>

            <p className="text-slate-400 leading-relaxed text-sm md:text-base">
              “I am always looking for the next challenge to expand my technical toolkit.”
            </p>

            <div className="pt-4 grid grid-cols-2 gap-4">
              {[
                { label: 'Degree', value: 'B.Tech Electronics' },
                { label: 'Focus', value: 'VLSI Design' },
                { label: 'Tools', value: 'Cadence, Synopsys' },
                { label: 'Status', value: 'Open to Roles' },
              ].map(item => (
                <div key={item.label} className="border border-slate-800 p-3 bg-slate-900/30">
                  <div className="font-mono text-xs text-cyan-500 mb-1">{item.label}</div>
                  <div className="text-sm text-slate-300">{item.value}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* RIGHT: profile image */}
          <motion.div
            variants={fadeUp}
            className="flex justify-center"
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
              className="relative"
            >
              {/* Decorative border frame */}
              <div className="absolute -inset-3 border border-cyan-500/20" />
              <div className="absolute -inset-1.5 border border-cyan-500/10" />

              {/* Image */}
              <div className="relative w-64 h-64 md:w-80 md:h-80 overflow-hidden bg-slate-800 border border-slate-700">
                {/* Replace this src with your actual photo */}
                <img
                  src="/PROFILEPIC.png"
                  alt="Profile"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                />
                {/* Corner accent */}
                <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-cyan-500/60" />
                <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-cyan-500/60" />
              </div>
            </motion.div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
