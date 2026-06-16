import { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import { motion, AnimatePresence } from 'framer-motion';
import resumePDF from './Rajan_Dubey_Devops_resume.pdf';

const navLinks = ['about', 'skills', 'projects', 'contact'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass py-3 shadow-lg' : 'py-5'}`}>
      <div className="max-w-6xl mx-auto px-6 flex items-center justify-between">
        <Link to="hero" smooth duration={500} className="cursor-pointer">
          <span className="font-mono text-accent text-xl font-bold tracking-widest">RD<span className="text-white">.</span></span>
        </Link>

        {/* Desktop */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map(link => (
            <li key={link}>
              <Link
                to={link}
                smooth
                duration={500}
                offset={-80}
                className="font-mono text-sm text-slate-400 hover:text-accent transition-colors cursor-pointer capitalize tracking-wider"
                activeClass="text-accent"
                spy
              >
                <span className="text-accent text-xs mr-1">#</span>{link}
              </Link>
            </li>
          ))}
          <li>
            <a
              href={resumePDF}
              download="Rajan_Dubey_Resume.pdf"
              className="font-mono text-xs border border-accent text-accent px-4 py-2 rounded hover:bg-accent hover:text-dark transition-all"
            >
              Resume
            </a>
          </li>
        </ul>

        {/* Mobile toggle */}
        <button className="md:hidden text-accent text-2xl" onClick={() => setOpen(!open)}>
          {open ? <HiX /> : <HiMenuAlt3 />}
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden glass mt-2 mx-4 rounded-xl p-6"
          >
            <ul className="flex flex-col gap-5">
              {navLinks.map(link => (
                <li key={link}>
                  <Link
                    to={link}
                    smooth
                    duration={500}
                    offset={-80}
                    className="font-mono text-sm text-slate-400 hover:text-accent transition-colors cursor-pointer capitalize"
                    onClick={() => setOpen(false)}
                  >
                    <span className="text-accent mr-2">#</span>{link}
                  </Link>
                </li>
              ))}
              <li>
                <a href={resumePDF} download="Rajan_Dubey_Resume.pdf" className="font-mono text-xs border border-accent text-accent px-4 py-2 rounded inline-block">
                  Resume
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
