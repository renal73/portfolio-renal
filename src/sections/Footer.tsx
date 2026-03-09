import { FadeContent } from '@/components/animations';
import { Heart, ArrowUp } from 'lucide-react';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden border-t border-gray-800">
      {/* Background decoration */}
      <div className="absolute inset-0 grid-bg opacity-20" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-amber-500/30 to-transparent" />

      <div className="container-custom mx-auto relative z-10">
        {/* Main footer content */}
        <div className="py-16 px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-12 items-center">
            {/* Brand */}
            <FadeContent delay={0.1}>
              <div className="text-center md:text-left">
                <h3 className="text-2xl font-bold gradient-text mb-2">RENALDI</h3>
                <p className="text-gray-500 text-sm">
                  Machinery Engineer & Developer
                </p>
                <p className="text-gray-600 text-xs mt-2">
                  Building innovative solutions at the intersection of engineering and technology.
                </p>
              </div>
            </FadeContent>

            {/* Navigation */}
            <FadeContent delay={0.2}>
              <nav className="flex flex-wrap justify-center gap-6">
                {navLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    className="text-gray-500 hover:text-amber-400 text-sm transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </FadeContent>

            {/* Back to top */}
            <FadeContent delay={0.3}>
              <div className="text-center md:text-right">
                <button
                  onClick={scrollToTop}
                  className="group inline-flex items-center gap-2 text-gray-500 hover:text-amber-400 transition-colors duration-300"
                >
                  <span className="text-sm">Back to top</span>
                  <span className="w-8 h-8 rounded-full border border-gray-700 group-hover:border-amber-500 flex items-center justify-center transition-colors">
                    <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
                  </span>
                </button>
              </div>
            </FadeContent>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-6 px-4 sm:px-6 lg:px-8 border-t border-gray-800/50">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <FadeContent delay={0.4}>
              <p className="text-gray-600 text-sm text-center sm:text-left">
                &copy; {new Date().getFullYear()} Renaldi. All rights reserved.
              </p>
            </FadeContent>
            
            <FadeContent delay={0.5}>
              <p className="text-gray-600 text-sm flex items-center gap-1">
                Made with <Heart className="w-4 h-4 text-red-500 fill-red-500" /> using React & Tailwind
              </p>
            </FadeContent>
          </div>
        </div>
      </div>
    </footer>
  );
}
