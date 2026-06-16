import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

const stats = [
  { value: '2+', label: 'Years Experience' },
  { value: '20+', label: 'Projects Built' },
  { value: '10+', label: 'Happy Clients' },
  { value: '5+', label: 'Open Source Contributions' },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-accent text-sm mb-2 tracking-widest"># about</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-16">
            Who Am <span className="gradient-text">I?</span>
          </h2>

          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <p className="text-slate-400 text-lg leading-relaxed mb-6">
                Hey! I'm <span className="text-accent font-semibold">Rajan Dubey</span>, a passionate Full Stack Developer
                based in India. I specialize in building end-to-end web applications using the MERN stack.
              </p>
              <p className="text-slate-400 leading-relaxed mb-6">
                I love turning complex problems into simple, beautiful, and intuitive products.
                When I'm not coding, I'm exploring new tech, contributing to open source, or
                writing about my learnings.
              </p>
              <p className="text-slate-400 leading-relaxed mb-8">
                My goal is to build products that make a difference — scalable, performant, and
                accessible to everyone.
              </p>

              <div className="flex gap-4">
                <a
                  href="mailto:rajan@example.com"
                  className="font-mono text-sm text-accent border border-accent px-5 py-2 rounded hover:bg-accent hover:text-dark transition-all"
                >
                  Say Hello
                </a>
              </div>
            </div>

            {/* Avatar placeholder + stats */}
            <div className="space-y-8">
              {/* Avatar */}
              <div className="flex justify-center md:justify-start">
                <div className="relative w-48 h-48">
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent to-accent2 opacity-20 blur-xl" />
                  <div className="relative w-48 h-48 rounded-2xl glass flex items-center justify-center border border-accent/20">
                    <span className="text-7xl font-extrabold gradient-text">RD</span>
                  </div>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-2 gap-4">
                {stats.map(({ value, label }) => (
                  <div key={label} className="glass rounded-xl p-4 text-center glow">
                    <div className="text-3xl font-extrabold gradient-text mb-1">{value}</div>
                    <div className="text-xs text-slate-500 font-mono">{label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
