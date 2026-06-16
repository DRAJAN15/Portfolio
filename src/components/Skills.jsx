import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  SiReact, SiNodedotjs, SiMongodb, SiExpress, SiJavascript,
  SiTypescript, SiTailwindcss, SiGit, SiDocker, SiPostgresql,
  SiRedis, SiGraphql, SiNextdotjs, SiPython,
} from 'react-icons/si';

const skillGroups = [
  {
    label: 'Frontend',
    skills: [
      { name: 'React', icon: <SiReact />, color: '#61DAFB' },
      { name: 'Next.js', icon: <SiNextdotjs />, color: '#ffffff' },
      { name: 'JavaScript', icon: <SiJavascript />, color: '#F7DF1E' },
      { name: 'TypeScript', icon: <SiTypescript />, color: '#3178C6' },
      { name: 'Tailwind', icon: <SiTailwindcss />, color: '#38BDF8' },
    ],
  },
  {
    label: 'Backend',
    skills: [
      { name: 'Node.js', icon: <SiNodedotjs />, color: '#68A063' },
      { name: 'Express', icon: <SiExpress />, color: '#ffffff' },
      { name: 'Python', icon: <SiPython />, color: '#3776AB' },
    ],
  },
  {
    label: 'Database & DevOps',
    skills: [
      { name: 'MongoDB', icon: <SiMongodb />, color: '#47A248' },
      { name: 'PostgreSQL', icon: <SiPostgresql />, color: '#336791' },
      { name: 'Docker', icon: <SiDocker />, color: '#2496ED' },
      { name: 'Git', icon: <SiGit />, color: '#F05032' },
    ],
  },
];

export default function Skills() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="skills" className="py-24 bg-surface/50">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-accent text-sm mb-2 tracking-widest"># skills</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-16">
            Tech <span className="gradient-text">Stack</span>
          </h2>

          <div className="space-y-12">
            {skillGroups.map(({ label, skills }, gi) => (
              <div key={label}>
                <h3 className="font-mono text-slate-500 text-xs tracking-widest mb-5 uppercase">{label}</h3>
                <div className="flex flex-wrap gap-4">
                  {skills.map(({ name, icon, color }, i) => (
                    <motion.div
                      key={name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={inView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: gi * 0.1 + i * 0.06, duration: 0.4 }}
                      whileHover={{ y: -4, scale: 1.05 }}
                      className="glass rounded-xl px-5 py-4 flex items-center gap-3 cursor-default group"
                    >
                      <span style={{ color }} className="text-2xl transition-transform group-hover:scale-110">
                        {icon}
                      </span>
                      <span className="font-mono text-sm text-slate-300">{name}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
