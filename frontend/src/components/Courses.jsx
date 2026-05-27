import React from 'react';
import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';
import { useFetch } from '../hooks/useFetch';
import { API } from '../config';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Courses() {
  const { data: courses, loading, error } = useFetch(API.courses);

  return (
    <section id="courses" className="py-28 px-6 md:px-16 max-w-6xl mx-auto">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
      >
        <motion.div variants={fadeUp} className="mb-14">
          <span className="section-label">06 — Courses</span>
        </motion.div>

        {loading && <div className="font-mono text-sm text-slate-500">Loading...</div>}
        {error && <div className="font-mono text-sm text-red-400">Error: {error}</div>}

        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {courses.map((course, i) => (
              <motion.div
                key={course._id || i}
                variants={fadeUp}
                whileHover={{ borderColor: 'rgba(52,211,153,0.25)' }}
                className="border border-slate-800 bg-slate-900/20 p-4 flex items-center gap-3 transition-colors duration-200"
              >
                <BookOpen size={14} className="text-emerald-500 shrink-0" />
                <div>
                  <div className="text-sm text-slate-200">{course.title}</div>
                  <div className="font-mono text-xs text-slate-500 mt-0.5">{course.provider}</div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </motion.div>
    </section>
  );
}
