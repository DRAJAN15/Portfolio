import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { FiGithub, FiLinkedin, FiTwitter, FiMail } from 'react-icons/fi';
import { useEffect, useState } from 'react';

const roles = ['Full Stack Developer', 'MERN Stack Engineer', 'React Enthusiast', 'Problem Solver'];

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [typing, setTyping] = useState(true);

  useEffect(() => {
    const role = roles[roleIndex];
    if (typing) {
      if (displayed.length < role.length) {
        const t = setTimeout(() => setDisplayed(role.slice(0, displayed.length + 1)), 70);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setTyping(false), 1800);
        return () => clearTimeout(t);
      }
    } else {
      if (displayed.length > 0) {
        const t = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 40);
        return () => clearTimeout(t);
      } else {
        setRoleIndex((i) => (i + 1) % roles.length);
        setTyping(true);
      }
    }
  }, [displayed, typing, roleIndex]);

  const socials = [
    { icon: <FiGithub />, href: 'https://github.com/DRAJAN15' },
    { icon: <FiLinkedin />, href: 'https://www.linkedin.com/in/rajan-dubey-393a47259?utm_source=share_via&utm_content=profile&utm_medium=member_android' },
    { icon: <FiTwitter />, href: 'https://twitter.com/rajandubey' },
    { icon: <FiMail />, href: 'mailto:dubeyjirajan85@gmail.com' },
  ];

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,212,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,212,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px]" />

      {/* Glow orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent2/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <p className="font-mono text-accent text-sm mb-4 tracking-widest">Hi there, I'm</p>
          <h1 className="text-5xl md:text-7xl font-extrabold text-white mb-4 leading-tight">
            Rajan<br />
            <span className="gradient-text">Dubey.</span>
          </h1>
          <div className="h-12 flex items-center mb-6">
            <span className="font-mono text-xl md:text-2xl text-slate-300">
              {displayed}
              <span className="animate-pulse text-accent">|</span>
            </span>
          </div>
          <p className="text-slate-400 text-lg max-w-xl mb-10 leading-relaxed">
            I craft scalable web applications with modern technologies.
            Passionate about clean code, great UX, and solving real-world problems.
          </p>

          <div className="flex flex-wrap gap-4 mb-12">
            <Link to="projects" smooth duration={500} offset={-80}>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="px-6 py-3 bg-accent text-dark font-bold rounded-lg font-mono text-sm glow transition-all hover:brightness-110"
              >
                View My Work
              </motion.button>
            </Link>
            <Link to="contact" smooth duration={500} offset={-80}>
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.97 }}
                className="px-6 py-3 border border-accent text-accent font-mono text-sm rounded-lg hover:bg-accent hover:text-dark transition-all"
              >
                Get In Touch
              </motion.button>
            </Link>
          </div>

          <div className="flex gap-5">
            {socials.map(({ icon, href }, i) => (
              <motion.a
                key={i}
                href={href}
                target="_blank"
                rel="noreferrer"
                whileHover={{ y: -3, color: '#00d4ff' }}
                className="text-slate-500 text-xl hover:text-accent transition-colors"
              >
                {icon}
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-mono text-xs text-slate-600 tracking-widest">SCROLL</span>
        <div className="w-px h-10 bg-gradient-to-b from-accent to-transparent" />
      </motion.div>
    </section>
  );
}
