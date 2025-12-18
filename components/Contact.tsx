import React, { useState } from 'react';
import { Section } from './ui/Section';
import { Mail, Phone, MapPin, Linkedin, Github, Send } from 'lucide-react';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    message: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = `Project Inquiry from ${formData.firstName} ${formData.lastName}`;
    const body = `Name: ${formData.firstName} ${formData.lastName}
Email: ${formData.email}

Message:
${formData.message}`;
    
    window.location.href = `mailto:aryan96250@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section id="contact" className="py-32 bg-black relative overflow-hidden">
       <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-brand-900/10 rounded-full blur-[120px]" />
       
      <div className="container mx-auto px-6 relative z-10">
        <Section className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <h2 className="font-display text-5xl md:text-7xl font-bold text-white mb-8">Let's build <br/> the <span className="text-zinc-600">future.</span></h2>
            <p className="text-xl text-zinc-400 mb-12 max-w-lg leading-relaxed">
              Open for freelance opportunities and full-time roles. Specializing in high-performance web and mobile applications with 2+ years of proven experience.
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

            <div className="mt-16 flex gap-6">
              <a href="https://www.linkedin.com/in/chauhan-3a11b6286" target="_blank" rel="noopener noreferrer" className="px-8 py-4 rounded-full bg-white text-black font-semibold hover:bg-brand-400 transition-colors flex items-center gap-3">
                <Linkedin className="w-5 h-5" /> LinkedIn
              </a>
              <a href="https://github.com/aryan96250" target="_blank" rel="noopener noreferrer" className="px-8 py-4 rounded-full border border-white/20 text-white font-semibold hover:bg-white/10 transition-colors flex items-center gap-3">
                <Github className="w-5 h-5" /> GitHub
              </a>
            </div>
          </div>

          <div className="bg-zinc-900/50 p-8 md:p-12 rounded-3xl border border-white/10 backdrop-blur-sm">
            <h3 className="text-2xl font-display font-bold text-white mb-8">Send a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-zinc-400">First Name</label>
                  <input 
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleChange}
                    type="text" 
                    required
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-500 transition-colors placeholder:text-zinc-700" 
                    placeholder="John" 
                  />
                </div>
                 <div className="space-y-2">
                  <label className="text-sm font-medium text-zinc-400">Last Name</label>
                  <input 
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleChange}
                    type="text" 
                    required
                    className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-500 transition-colors placeholder:text-zinc-700" 
                    placeholder="Doe" 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-400">Email</label>
                <input 
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  type="email" 
                  required
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-500 transition-colors placeholder:text-zinc-700" 
                  placeholder="john@example.com" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-400">Message</label>
                <textarea 
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5} 
                  className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-brand-500 transition-colors resize-none placeholder:text-zinc-700" 
                  placeholder="Tell me about your project..." 
                />
              </div>
              <button type="submit" className="w-full bg-brand-500 hover:bg-brand-400 text-black font-bold py-4 rounded-xl transition-all transform hover:scale-[1.02] flex items-center justify-center gap-2">
                <Send className="w-5 h-5" /> Send Message
              </button>
            </form>
          </div>
        </Section>
        
        <div className="mt-32 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-zinc-500">© 2024 Aryan Chauhan. All rights reserved.</p>
          <div className="flex gap-8">
            <span className="text-zinc-600 text-sm">Designed with Precision</span>
          </div>
        </div>
      </div>
    </section>
  );
};