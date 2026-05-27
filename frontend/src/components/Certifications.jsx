import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Award } from 'lucide-react';
import { useFetch } from '../hooks/useFetch';
import { API } from '../config';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Certifications() {
  const { data: certs, loading, error } = useFetch(API.certifications);

  return (
    <section id="certifications" className="py-28 px-6 md:px-16 max-w-6xl mx-auto">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={{ visible: { transition: { staggerChildren: 0.1 } } }}
      >
        <motion.div variants={fadeUp} className="mb-14">
          <span className="section-label">05 — Certifications</span>
        </motion.div>

        {loading && <div className="font-mono text-sm text-slate-500">Loading...</div>}
        {error && <div className="font-mono text-sm text-red-400">Error: {error}</div>}

        {!loading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {certs.map((cert, i) => (
              <motion.div
                key={cert._id || i}
                variants={fadeUp}
                whileHover={{ borderColor: 'rgba(34,211,238,0.25)' }}
                className="border border-slate-800 bg-slate-900/30 p-5 flex items-start gap-4 transition-colors duration-200"
              >
                <div className="mt-0.5 text-cyan-500">
                  <Award size={16} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="text-sm font-medium text-slate-200 leading-snug">{cert.name}</h3>
                    {cert.link && (
                      <a href={cert.link} target="_blank" rel="noopener noreferrer"
                        className="text-slate-600 hover:text-cyan-400 transition-colors shrink-0">
                        <ExternalLink size={13} />
                      </a>
                    )}
                  </div>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="font-mono text-xs text-emerald-400">{cert.issuer}</span>
                    <span className="text-slate-700">·</span>
                    <span className="font-mono text-xs text-slate-500">{cert.date}</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </section>
  );
}
