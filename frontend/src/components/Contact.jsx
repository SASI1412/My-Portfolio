import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Mail, Linkedin, Github, Send, Check } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [sent, setSent] = useState(false);

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Using Web3Forms to send emails for free
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          // We will store the key in the .env file
          access_key: import.meta.env.VITE_WEB3FORMS_KEY || "YOUR_ACCESS_KEY_HERE",
          name: form.name,
          email: form.email,
          message: form.message,
        }),
      });

      const result = await response.json();
      if (result.success) {
        setSent(true);
        setForm({ name: '', email: '', message: '' });
        setTimeout(() => setSent(false), 4000);
      } else {
        console.error("Submission failed", result);
        alert("Failed to send message. Please try again.");
      }
    } catch (error) {
      console.error("Error submitting form", error);
      alert("An error occurred. Please try again later.");
    }
  };

  return (
    <section id="contact" className="py-28 px-6 md:px-16 max-w-6xl mx-auto">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: '-80px' }}
        variants={{ visible: { transition: { staggerChildren: 0.12 } } }}
      >
        <motion.div variants={fadeUp} className="mb-14">
          <span className="section-label">09 — Contact</span>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Left: links */}
          <motion.div variants={fadeUp} className="space-y-8">
            <h2 className="text-2xl md:text-3xl font-semibold text-slate-100 leading-snug">
              Let's connect and<br />
              <span className="text-cyan-400">build something.</span>
            </h2>
            <p className="text-slate-400 text-sm leading-relaxed">
              I'm open to internship opportunities, VLSI design roles, and research collaborations.
              Feel free to reach out via email or LinkedIn.
            </p>

            <div className="space-y-4">
              {[
                {
                  icon: Mail,
                  label: 'Email',
                  value: 'vattikutisrisasank@gmail.com',
                  href: 'mailto:vattikutisrisasank@gmail.com',
                },
                {
                  icon: Linkedin,
                  label: 'LinkedIn',
                  value: 'linkedin.com/in/sri-sasank-vattikuti-7b2a29332',
                  href: 'https://www.linkedin.com/in/sri-sasank-vattikuti-7b2a29332',
                },
                {
                  icon: Github,
                  label: 'GitHub',
                  value: 'github.com/SASI1412',
                  href: 'https://github.com/SASI1412',
                },
              ].map(({ icon: Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 group"
                >
                  <div className="w-9 h-9 border border-slate-800 flex items-center justify-center group-hover:border-cyan-500/40 group-hover:text-cyan-400 text-slate-500 transition-all duration-200">
                    <Icon size={15} />
                  </div>
                  <div>
                    <div className="font-mono text-xs text-slate-600 mb-0.5">{label}</div>
                    <div className="text-sm text-slate-300 group-hover:text-cyan-400 transition-colors duration-200">{value}</div>
                  </div>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div variants={fadeUp}>
            <form onSubmit={handleSubmit} className="space-y-4">
              {[
                { name: 'name', label: 'Name', type: 'text', placeholder: 'Your name' },
                { name: 'email', label: 'Email', type: 'email', placeholder: 'your@email.com' },
              ].map(({ name, label, type, placeholder }) => (
                <div key={name}>
                  <label className="block font-mono text-xs text-slate-500 mb-2 tracking-wider">{label.toUpperCase()}</label>
                  <input
                    type={type}
                    name={name}
                    value={form[name]}
                    onChange={handleChange}
                    placeholder={placeholder}
                    required
                    className="w-full bg-slate-900/50 border border-slate-800 px-4 py-3 text-sm text-slate-200 placeholder-slate-600 outline-none focus:border-cyan-500/50 transition-colors duration-200"
                  />
                </div>
              ))}

              <div>
                <label className="block font-mono text-xs text-slate-500 mb-2 tracking-wider">MESSAGE</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Your message..."
                  required
                  rows={5}
                  className="w-full bg-slate-900/50 border border-slate-800 px-4 py-3 text-sm text-slate-200 placeholder-slate-600 outline-none focus:border-cyan-500/50 transition-colors duration-200 resize-none"
                />
              </div>

              <button
                type="submit"
                className="flex items-center gap-2 px-6 py-3 bg-cyan-500/10 border border-cyan-500/40 text-cyan-400 font-mono text-xs tracking-widest uppercase hover:bg-cyan-500/20 transition-all duration-200"
              >
                <Send size={13} />
                {sent ? 'Message Sent!' : 'Send Message'}
              </button>
            </form>
          </motion.div>
        </div>
      </motion.div>

      {/* Footer */}
      <motion.div
        variants={fadeUp}
        className="mt-24 pt-8 border-t border-slate-900 flex items-center justify-between"
      >
        <span className="font-mono text-xs text-slate-700">// end of portfolio.v1</span>
        <span className="font-mono text-xs text-slate-700">Built with React + Vite</span>
      </motion.div>

      {/* Toast Notification */}
      <AnimatePresence>
        {sent && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 350 }}
            className="fixed bottom-6 right-6 z-50 flex items-start gap-4 bg-slate-950 border border-cyan-500/30 p-4 shadow-2xl shadow-cyan-500/10 max-w-sm rounded"
          >
            <div className="w-8 h-8 rounded-full bg-cyan-500/10 flex items-center justify-center text-cyan-400 border border-cyan-500/20 shrink-0">
              <Check size={16} />
            </div>
            <div>
              <h4 className="font-mono text-xs text-slate-400 tracking-wider uppercase font-semibold">Message Transmitted</h4>
              <p className="text-sm text-slate-200 mt-1 leading-relaxed">Thanks for reaching out — transmission complete.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
