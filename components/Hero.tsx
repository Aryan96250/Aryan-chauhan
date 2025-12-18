import React from 'react';
import { ArrowRight, Download, Github, Linkedin, Mail } from 'lucide-react';

export const Hero: React.FC = () => {
  const handleDownloadCV = () => {
    // Direct download link format for Google Drive
    const fileId = "1xSdLZm5QgDiByqVjh-l6b7hKDM8mhlFS";
    const downloadUrl = `https://drive.google.com/uc?export=download&id=${fileId}`;
    
    // Create a temporary link and trigger click to download
    const link = document.createElement('a');
    link.href = downloadUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const scrollToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const element = document.getElementById('contact');
    if (element) {
      // Offset for fixed navbar
      const y = element.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-[#050505]">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-brand-500/10 rounded-full blur-[120px] animate-blob" />
        <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] animate-blob animation-delay-2000" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col items-start max-w-5xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-8 animate-[fadeIn_1s_ease-out]">
            <span className="w-2 h-2 rounded-full bg-brand-500 animate-pulse"></span>
            <span className="text-sm font-medium text-zinc-300 tracking-wide uppercase">Open to new opportunities</span>
          </div>

          <h1 className="font-display text-5xl md:text-7xl lg:text-9xl font-semibold leading-[0.95] tracking-tight mb-8 text-white">
            Engineering <br />
            <span className="text-zinc-600">Excellence.</span>
          </h1>

          <p className="text-xl md:text-2xl text-zinc-400 max-w-2xl mb-12 leading-relaxed">
            I'm <span className="text-white font-medium">Aryan Chauhan</span>. A Software Developer with 2+ years of expertise in building high-performance Web, Mobile, and Blockchain applications.
          </p>

          <div className="flex flex-wrap gap-6 items-center">
            <a 
              href="#contact" 
              onClick={scrollToContact}
              className="group relative px-8 py-4 bg-white text-black rounded-full font-semibold text-lg overflow-hidden transition-all hover:scale-105 cursor-pointer"
            >
              <span className="relative z-10 flex items-center gap-2">
                Start a Project <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </span>
              <div className="absolute inset-0 bg-brand-400 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 ease-out" />
            </a>
            
            <button 
              onClick={handleDownloadCV}
              className="px-8 py-4 rounded-full border border-white/20 text-white font-medium hover:bg-white/5 transition-colors flex items-center gap-2 group cursor-pointer"
            >
              <Download className="w-5 h-5 group-hover:text-brand-400 transition-colors" /> Download CV
            </button>
          </div>

          <div className="mt-20 flex gap-8 items-center border-t border-white/10 pt-8 w-full max-w-3xl">
            <div className="flex flex-col">
              <span className="font-display text-4xl font-bold text-white">2+</span>
              <span className="text-sm text-zinc-500 uppercase tracking-wider">Years Exp</span>
            </div>
            <div className="w-px h-12 bg-white/10" />
            <div className="flex flex-col">
              <span className="font-display text-4xl font-bold text-white">20+</span>
              <span className="text-sm text-zinc-500 uppercase tracking-wider">Projects</span>
            </div>
             <div className="w-px h-12 bg-white/10" />
            <div className="flex gap-4">
               <a href="https://github.com/aryan96250" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-white/5 hover:bg-white/10 hover:text-brand-400 transition-all text-white"><Github className="w-5 h-5"/></a>
               <a href="https://www.linkedin.com/in/chauhan-3a11b6286" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full bg-white/5 hover:bg-white/10 hover:text-brand-400 transition-all text-white"><Linkedin className="w-5 h-5"/></a>
               <a href="mailto:aryan96250@gmail.com" className="p-3 rounded-full bg-white/5 hover:bg-white/10 hover:text-brand-400 transition-all text-white"><Mail className="w-5 h-5"/></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};