import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Work', href: '#work' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    
    if (element) {
      // Calculate offset to account for the fixed navbar
      const y = element.getBoundingClientRect().top + window.scrollY - 100;
      
      window.scrollTo({
        top: y,
        behavior: 'smooth'
      });
      
      setMobileOpen(false);
    }
  };

  return (
    <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-300 ${scrolled ? 'py-4' : 'py-6'}`}>
      <div className="container mx-auto px-6">
        <div className={`mx-auto bg-black/80 backdrop-blur-xl border border-white/10 rounded-full px-6 py-3 flex items-center justify-between max-w-5xl transition-all duration-300 ${scrolled ? 'shadow-[0_8px_32px_rgba(0,0,0,0.5)]' : ''}`}>
          
          <a href="#" onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }} className="font-display font-bold text-xl tracking-tight text-white flex items-center gap-2 cursor-pointer">
            <div className="w-8 h-8 rounded-full bg-brand-500 flex items-center justify-center text-black text-sm font-bold">AC</div>
            <span className="hidden sm:inline">Aryan Chauhan</span>
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href} 
                onClick={(e) => handleScrollTo(e, link.href)}
                className="text-sm font-medium text-zinc-400 hover:text-white transition-colors relative group cursor-pointer"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-brand-500 transition-all group-hover:w-full"></span>
              </a>
            ))}
            <a 
              href="#contact" 
              onClick={(e) => handleScrollTo(e, '#contact')}
              className="bg-white text-black px-5 py-2 rounded-full text-sm font-bold hover:bg-brand-400 transition-colors cursor-pointer"
            >
              Let's Talk
            </a>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden text-white p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="absolute top-full left-0 w-full bg-black/95 backdrop-blur-xl border-b border-white/10 p-6 flex flex-col gap-4 md:hidden shadow-2xl">
          {navLinks.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              onClick={(e) => handleScrollTo(e, link.href)}
              className="text-lg font-medium text-white/80 py-4 border-b border-white/5 hover:text-brand-400 transition-colors cursor-pointer"
            >
              {link.name}
            </a>
          ))}
          <a 
            href="#contact" 
            onClick={(e) => handleScrollTo(e, '#contact')} 
            className="bg-brand-500 text-black p-4 rounded-xl text-center font-bold mt-4 hover:bg-brand-400 transition-colors cursor-pointer"
          >
            Let's Talk
          </a>
        </div>
      )}
    </nav>
  );
};