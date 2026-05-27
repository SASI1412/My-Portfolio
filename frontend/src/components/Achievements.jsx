import React from 'react';
import { motion } from 'framer-motion';
import { Trophy } from 'lucide-react';
import { useFetch } from '../hooks/useFetch';
import { API } from '../config';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Achievements() {
  const { data: achievements, loading, error } = useFetch(API.achievements);

  return (
    <section id="achievements" className="py-28 px-6 md:px-16 max-w-6xl mx-auto">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
      >
        <motion.div variants={fadeUp} className="mb-14">
          <span className="section-label">07 — Achievements</span>
        </motion.div>

        {loading && <div className="font-mono text-sm text-slate-500">Loading...</div>}
        {error && <div className="font-mono text-sm text-red-400">Error: {error}</div>}

        {!loading && !error && (
          <div className="space-y-4">
            {achievements.map((item, i) => (
              <motion.div
                key={item._id || i}
                variants={fadeUp}
                whileHover={{ borderColor: 'rgba(34,211,238,0.2)', x: 4 }}
                className="border border-slate-800 bg-slate-900/20 p-6 flex gap-5 transition-all duration-200"
              >
                <div className="shrink-0 w-8 h-8 border border-cyan-900 flex items-center justify-center">
                  <Trophy size={14} className="text-cyan-500" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-100 mb-2">{item.title}</h3>
                  <p className="text-sm text-slate-400 leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </section>
  );
}
