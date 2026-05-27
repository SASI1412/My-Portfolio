import React from 'react';
import { motion } from 'framer-motion';
import { useFetch } from '../hooks/useFetch';
import { API } from '../config';

const levelColor = {
  Beginner: 'text-slate-500 border-slate-700',
  Intermediate: 'text-cyan-400 border-cyan-900',
  Advanced: 'text-emerald-400 border-emerald-900',
  Expert: 'text-yellow-400 border-yellow-900',
};

const levelWidth = {
  Beginner: 'w-1/4',
  Intermediate: 'w-1/2',
  Advanced: 'w-3/4',
  Expert: 'w-full',
};

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Skills() {
  const { data: skills, loading, error } = useFetch(API.skills);

  // Group by category
  const grouped = skills.reduce((acc, skill) => {
    const cat = skill.category || 'General';
    if (!acc[cat]) acc[cat] = [];
    acc[cat].push(skill);
    return acc;
  }, {});

  return (
    <section id="skills" className="py-28 px-6 md:px-16 max-w-6xl mx-auto">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
      >
        <motion.div variants={fadeUp} className="mb-14">
          <span className="section-label">03 — Skills</span>
        </motion.div>

        {loading && (
          <div className="font-mono text-sm text-slate-500">Loading skills...</div>
        )}
        {error && (
          <div className="font-mono text-sm text-red-400">Error: {error}</div>
        )}

        {!loading && !error && (
          <div className="space-y-12">
            {Object.entries(grouped).map(([category, items]) => (
              <motion.div key={category} variants={fadeUp}>
                <div className="font-mono text-xs text-slate-500 tracking-widest uppercase mb-5 flex items-center gap-3">
                  <span>{category}</span>
                  <div className="flex-1 h-px bg-slate-800" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                  {items.map((skill, i) => (
                    <motion.div
                      key={skill._id || i}
                      whileHover={{ borderColor: 'rgba(34,211,238,0.4)' }}
                      className="border border-slate-800 bg-slate-900/30 p-4 transition-colors duration-200"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-sm text-slate-200 font-medium">{skill.name}</span>
                        <span className={`font-mono text-xs border px-2 py-0.5 ${levelColor[skill.level] || levelColor.Intermediate}`}>
                          {skill.level}
                        </span>
                      </div>
                      <div className="h-0.5 bg-slate-800 rounded-full">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: undefined }}
                          viewport={{ once: true }}
                          className={`h-full bg-gradient-to-r from-cyan-500 to-emerald-400 rounded-full ${levelWidth[skill.level] || levelWidth.Intermediate}`}
                          style={{ transition: 'width 0.8s ease' }}
                        />
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </section>
  );
}
