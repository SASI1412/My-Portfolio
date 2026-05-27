import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, FileText } from 'lucide-react';
import { useFetch } from '../hooks/useFetch';
import { API } from '../config';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      variants={fadeUp}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative border border-slate-800 bg-slate-900/30 overflow-visible group"
      style={{
        boxShadow: hovered ? '0 0 30px rgba(34,211,238,0.08), 0 0 0 1px rgba(34,211,238,0.2)' : 'none',
        borderColor: hovered ? 'rgba(34,211,238,0.3)' : undefined,
        transition: 'box-shadow 0.3s ease, border-color 0.3s ease',
      }}
    >
      {/* Image */}
      <div className="relative overflow-hidden aspect-[3/2]">
        <motion.img
          src={project.imageUrl || `https://placehold.co/600x400/0a0f1e/22d3ee?text=${encodeURIComponent(project.title)}`}
          alt={project.title}
          animate={{ scale: hovered ? 1.06 : 1 }}
          transition={{ duration: 0.4 }}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent" />

        {/* Pop-out preview badge */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 10 }}
              transition={{ duration: 0.2 }}
              className="absolute top-3 right-3 bg-slate-900 border border-cyan-500/40 px-2 py-1 font-mono text-xs text-cyan-400"
            >
              preview
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="font-mono text-xs text-cyan-500 mb-2">proj_{String(index + 1).padStart(2, '0')}</div>
        <h3 className="text-base font-semibold text-slate-100 mb-3 leading-snug">{project.title}</h3>
        <p className="text-sm text-slate-400 leading-relaxed mb-5">{project.description}</p>

        {project.reportUrl && (
          <a
            href={project.reportUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-mono text-xs text-cyan-400 border border-cyan-500/30 px-3 py-1.5 hover:bg-cyan-500/10 transition-colors duration-200"
          >
            <FileText size={12} />
            View Report
          </a>
        )}
      </div>
    </motion.div>
  );
}

export default function Projects() {
  const { data: projects, loading, error } = useFetch(API.projects);

  return (
    <section id="projects" className="py-28 px-6 md:px-16 max-w-6xl mx-auto">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
      >
        <motion.div variants={fadeUp} className="mb-14">
          <span className="section-label">04 — Projects</span>
        </motion.div>

        {loading && <div className="font-mono text-sm text-slate-500">Loading projects...</div>}
        {error && <div className="font-mono text-sm text-red-400">Error: {error}</div>}

        {!loading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <ProjectCard key={project._id || i} project={project} index={i} />
            ))}
          </div>
        )}
      </motion.div>
    </section>
  );
}
