import { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiSend, FiMail, FiMapPin, FiLinkedin } from 'react-icons/fi';
import axios from 'axios';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);
    try {
      await axios.post('/api/contact', form);
      setStatus({ ok: true, msg: "Message sent! I'll get back to you soon." });
      setForm({ name: '', email: '', message: '' });
    } catch {
      setStatus({ ok: false, msg: 'Something went wrong. Please try again.' });
    } finally {
      setLoading(false);
    }
  };

  const info = [
    { icon: <FiMail />, label: 'Email', value: 'dubeyjirajan85@gmail.com', href: 'mailto:dubeyjirajan85@gmail.com' },
    { icon: <FiLinkedin />, label: 'LinkedIn', value: 'linkedin.com/in/rajandubey', href: 'https://linkedin.com/in/rajandubey' },
    { icon: <FiMapPin />, label: 'Location', value: 'India', href: null },
  ];

  return (
    <section id="contact" className="py-24 bg-surface/50">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-accent text-sm mb-2 tracking-widest"># contact</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-slate-400 mb-16 max-w-xl">
            I'm currently open to new opportunities. Whether you have a question, project idea,
            or just want to say hi — my inbox is always open!
          </p>

          <div className="grid md:grid-cols-2 gap-12">
            {/* Info */}
            <div className="space-y-6">
              {info.map(({ icon, label, value, href }) => (
                <div key={label} className="flex items-center gap-4 glass rounded-xl p-4">
                  <span className="text-accent text-xl">{icon}</span>
                  <div>
                    <p className="font-mono text-xs text-slate-500 uppercase tracking-widest">{label}</p>
                    {href ? (
                      <a href={href} className="text-slate-300 hover:text-accent transition-colors text-sm">{value}</a>
                    ) : (
                      <p className="text-slate-300 text-sm">{value}</p>
                    )}
                  </div>
                </div>
              ))}

              <div className="glass rounded-xl p-6 mt-6">
                <p className="font-mono text-xs text-slate-500 mb-3 uppercase tracking-widest">Current Status</p>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                  <span className="text-slate-300 text-sm">Available for freelance & full-time roles</span>
                </div>
              </div>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {['name', 'email'].map(field => (
                <div key={field}>
                  <label className="font-mono text-xs text-slate-500 uppercase tracking-widest mb-2 block">{field}</label>
                  <input
                    type={field === 'email' ? 'email' : 'text'}
                    name={field}
                    value={form[field]}
                    onChange={handleChange}
                    required
                    placeholder={field === 'name' ? 'Your Name' : 'your@email.com'}
                    className="w-full bg-card border border-slate-700 rounded-lg px-4 py-3 text-slate-200 text-sm placeholder-slate-600 focus:outline-none focus:border-accent transition-colors"
                  />
                </div>
              ))}
              <div>
                <label className="font-mono text-xs text-slate-500 uppercase tracking-widest mb-2 block">message</label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Tell me about your project..."
                  className="w-full bg-card border border-slate-700 rounded-lg px-4 py-3 text-slate-200 text-sm placeholder-slate-600 focus:outline-none focus:border-accent transition-colors resize-none"
                />
              </div>

              {status && (
                <p className={`font-mono text-sm ${status.ok ? 'text-green-400' : 'text-red-400'}`}>
                  {status.msg}
                </p>
              )}

              <motion.button
                type="submit"
                disabled={loading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full bg-accent text-dark font-bold py-3 rounded-lg flex items-center justify-center gap-2 font-mono text-sm glow hover:brightness-110 transition-all disabled:opacity-50"
              >
                <FiSend /> {loading ? 'Sending...' : 'Send Message'}
              </motion.button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
