import { FiGithub, FiLinkedin, FiTwitter } from 'react-icons/fi';

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="font-mono text-slate-500 text-xs">
          Designed & Built by <span className="text-accent">Rajan Dubey</span> · {new Date().getFullYear()}
        </p>
        <div className="flex gap-5">
          {[
            { icon: <FiGithub />, href: 'https://github.com/DRAJAN15' },
            { icon: <FiLinkedin />, href: 'https://www.linkedin.com/in/rajan-dubey-393a47259?utm_source=share_via&utm_content=profile&utm_medium=member_android' },
            { icon: <FiTwitter />, href: 'https://twitter.com/rajandubey' },
          ].map(({ icon, href }, i) => (
            <a key={i} href={href} target="_blank" rel="noreferrer"
              className="text-slate-600 hover:text-accent transition-colors text-lg">
              {icon}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
