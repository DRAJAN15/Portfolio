import { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { FiGithub, FiExternalLink } from 'react-icons/fi';
import axios from 'axios';

const fallbackProjects = [
  {
    _id: '1',
    title: 'E-Commerce Platform',
    description: 'A full-stack e-commerce app with cart, auth, and Stripe payment integration. Features real-time inventory updates.',
    tech: ['React', 'Node.js', 'MongoDB', 'Stripe'],
    github: 'https://github.com/rajandubey',
    live: '#',
  },
  {
    _id: '2',
    title: 'Task Manager App',
    description: 'A real-time collaborative task manager with drag-and-drop Kanban boards and team workspaces.',
    tech: ['React', 'Express', 'Socket.io', 'MongoDB'],
    github: 'https://github.com/rajandubey',
    live: '#',
  },
  {
    _id: '3',
    title: 'Blog REST API',
    description: 'Feature-rich RESTful blog API with JWT auth, pagination, full-text search, and Cloudinary media uploads.',
    tech: ['Node.js', 'Express', 'MongoDB', 'Cloudinary'],
    github: 'https://github.com/rajandubey',
    live: '#',
  },
];

export default function Projects() {
  const [projects, setProjects] = useState(fallbackProjects);
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });

  useEffect(() => {
    axios.get('/api/projects')
      .then(res => { if (res.data.length) setProjects(res.data); })
      .catch(() => {});
  }, []);

  return (
    <section id="projects" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-accent text-sm mb-2 tracking-widest"># projects</p>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-16">
            Things I've <span className="gradient-text">Built</span>
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <motion.div
                key={project._id}
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ y: -6 }}
                className="glass rounded-2xl p-6 flex flex-col gap-4 group hover:border-accent/30 transition-all"
              >
                <div className="flex items-start justify-between">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-accent/20 to-accent2/20 flex items-center justify-center text-accent text-lg font-bold font-mono">
                    {String(i + 1).padStart(2, '0')}
                  </div>
                  <div className="flex gap-3">
                    {project.github && (
                      <a href={project.github} target="_blank" rel="noreferrer"
                        className="text-slate-500 hover:text-accent transition-colors text-lg">
                        <FiGithub />
                      </a>
                    )}
                    {project.live && project.live !== '#' && (
                      <a href={project.live} target="_blank" rel="noreferrer"
                        className="text-slate-500 hover:text-accent transition-colors text-lg">
                        <FiExternalLink />
                      </a>
                    )}
                  </div>
                </div>

                <div>
                  <h3 className="text-white font-semibold text-lg mb-2 group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{project.description}</p>
                </div>

                <div className="mt-auto flex flex-wrap gap-2">
                  {project.tech?.map(t => (
                    <span key={t} className="font-mono text-xs text-accent/80 bg-accent/10 px-2 py-1 rounded">
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <a
              href="https://github.com/rajandubey"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 font-mono text-sm text-accent border border-accent/30 px-6 py-3 rounded-lg hover:bg-accent hover:text-dark transition-all"
            >
              <FiGithub /> View All Projects
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
