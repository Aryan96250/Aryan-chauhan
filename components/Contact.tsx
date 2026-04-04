import React from 'react';
import { Section } from './ui/Section';
import { Mail, Phone, MapPin, Linkedin, Github, ExternalLink } from 'lucide-react';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-32 bg-black relative overflow-hidden">
      <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-brand-900/10 rounded-full blur-[120px]" />

      <div className="container mx-auto px-6 relative z-10">
        <Section className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <h2 className="font-display text-5xl md:text-7xl font-bold text-white mb-8">Let's build <br /> the <span className="text-zinc-600">future.</span></h2>
            <p className="text-xl text-zinc-400 mb-6 max-w-lg leading-relaxed">
              Open for freelance opportunities and full-time roles. Specializing in high-performance web and mobile applications with measurable results.
            </p>
            <p className="text-lg text-zinc-500 mb-12 max-w-lg leading-relaxed">
              Client outcomes include faster page loads, cleaner delivery cycles, and stronger search/performance foundations for production apps.
            </p>

            <div className="space-y-8">
              <a href="mailto:aryan96250@gmail.com" className="flex items-center gap-6 text-white hover:text-brand-400 transition-colors group">
                <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-brand-500/50 group-hover:scale-110 transition-all">
                  <Mail className="w-6 h-6" />
                </div>
                <span className="text-xl font-medium">aryan96250@gmail.com</span>
              </a>
              <a href="tel:7807908572" className="flex items-center gap-6 text-white hover:text-brand-400 transition-colors group">
                <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-brand-500/50 group-hover:scale-110 transition-all">
                  <Phone className="w-6 h-6" />
                </div>
                <span className="text-xl font-medium">+91 7807908572</span>
              </a>
              <div className="flex items-center gap-6 text-zinc-400 group">
                <div className="w-14 h-14 rounded-full bg-white/5 flex items-center justify-center border border-white/10 group-hover:border-brand-500/50 transition-all">
                  <MapPin className="w-6 h-6" />
                </div>
                <span className="text-xl font-medium">Mohali, Punjab, India</span>
              </div>
            </div>

            <div className="mt-16 flex flex-wrap gap-6">
              <a href="https://www.linkedin.com/in/chauhan-3a11b6286" target="_blank" rel="noopener noreferrer" className="px-8 py-4 rounded-full bg-white text-black font-semibold hover:bg-brand-400 transition-colors flex items-center gap-3">
                <Linkedin className="w-5 h-5" /> LinkedIn
              </a>
              <a href="https://github.com/aryan96250" target="_blank" rel="noopener noreferrer" className="px-8 py-4 rounded-full border border-white/20 text-white font-semibold hover:bg-white/10 transition-colors flex items-center gap-3">
                <Github className="w-5 h-5" /> GitHub
              </a>
              <a href="https://upwork.com/freelancers/~01649e91fdf7112c2d" target="_blank" rel="noopener noreferrer" className="px-8 py-4 rounded-full border border-white/20 text-white font-semibold hover:bg-white/10 transition-colors flex items-center gap-3">
                <ExternalLink className="w-5 h-5" /> Upwork
              </a>
              <a href="https://www.freelancer.in/u/aryan962508" target="_blank" rel="noopener noreferrer" className="px-8 py-4 rounded-full border border-white/20 text-white font-semibold hover:bg-white/10 transition-colors flex items-center gap-3">
                <ExternalLink className="w-5 h-5" /> Freelancer
              </a>
            </div>
          </div>

          <div className="bg-zinc-900/50 p-8 md:p-12 rounded-3xl border border-white/10 backdrop-blur-sm">
            <h3 className="text-2xl font-display font-bold text-white mb-8">Reach Out Directly</h3>
            <p className="text-zinc-400 leading-relaxed">
              For faster responses, use the email, phone, Upwork, or Freelancer links above.
            </p>
          </div>
        </Section>

        <div className="mt-32 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-zinc-500">© 2026 Aryan Chauhan. All rights reserved.</p>
          <div className="flex gap-8">
            <span className="text-zinc-600 text-sm">Designed with Precision</span>
          </div>
        </div>
      </div>
    </section>
  );
};
