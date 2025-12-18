import React from 'react';
import { Section } from './ui/Section';
import { Globe, Smartphone, Blocks, CreditCard, Bot, ShieldCheck, Cpu } from 'lucide-react';
import { Service } from '../types';

const services: Service[] = [
  {
    title: "Web Development",
    description: "Building scalable Angular, React, and Vue.js applications. Expertise in creating reusable component libraries (HTML, CSS, Bootstrap, Tailwind) to reduce development time by 40%.",
    icon: <Globe className="w-8 h-8" />,
    tags: ["Angular", "React", "Vue.js", "Tailwind"]
  },
  {
    title: "Mobile App Development",
    description: "Developing real-time cross-platform mobile apps using React Native and Ionic. Integrated audio/text conversational responses and secure authentication.",
    icon: <Smartphone className="w-8 h-8" />,
    tags: ["React Native", "Ionic", "iOS", "Android"]
  },
  {
    title: "Blockchain Solutions",
    description: "Smart contract integration and secure blockchain-based operations. Proficient in MetaMask authentication and decentralized transaction handling.",
    icon: <Blocks className="w-8 h-8" />,
    tags: ["MetaMask", "Smart Contracts", "Web3"]
  },
  {
    title: "Payment Integration",
    description: "Seamless integration of secure payment gateways including Stripe (Identity & Payments) and WorldNet. Boosting checkout completion by 15%.",
    icon: <CreditCard className="w-8 h-8" />,
    tags: ["Stripe", "WorldNet", "SumSub KYC"]
  },
  {
    title: "AI Integration",
    description: "Developing applications integrating LLMs (ChatGPT API, Gemini) for advanced audio and text-based conversational interfaces and data insights.",
    icon: <Bot className="w-8 h-8" />,
    tags: ["OpenAI", "LLMs", "AI Agents"]
  },
  {
    title: "QA & Automation",
    description: "Creating end-to-end automation scripts using Cypress to test critical user flows, ensuring application stability and reducing bugs.",
    icon: <ShieldCheck className="w-8 h-8" />,
    tags: ["Cypress", "Automation", "Testing"]
  }
];

export const Services: React.FC = () => {
  return (
    <section id="services" className="py-32 bg-dark-900 relative">
      <div className="container mx-auto px-6">
        <Section className="mb-20">
          <h2 className="font-display text-5xl md:text-6xl font-bold mb-6 text-white tracking-tight">Technical <br /><span className="text-zinc-600">Services</span></h2>
          <p className="text-zinc-400 max-w-xl text-lg leading-relaxed">
             Leveraging 2+ years of experience to deliver robust solutions. From intuitive front-ends to secure blockchain backbones, I provide comprehensive development services.
          </p>
        </Section>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <Section key={index} delay={index * 100}>
              <div className="group h-full p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:border-brand-500/50 transition-all duration-500 hover:bg-white/[0.04] flex flex-col justify-between overflow-hidden relative">
                 <div className="absolute top-0 right-0 p-32 bg-brand-500/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                
                <div>
                  <div className="w-14 h-14 rounded-xl bg-white/5 flex items-center justify-center mb-8 text-brand-400 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 group-hover:bg-brand-500/20 shadow-[0_0_20px_rgba(34,197,94,0.1)]">
                    {service.icon}
                  </div>
                  <h3 className="text-2xl font-display font-semibold text-white mb-4 group-hover:text-brand-400 transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-zinc-400 leading-relaxed mb-8">
                    {service.description}
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {service.tags.map((tag, i) => (
                    <span key={i} className="text-xs font-medium px-3 py-1 rounded-full bg-white/5 text-zinc-400 border border-white/5 group-hover:border-white/10 transition-colors">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </Section>
          ))}
        </div>
      </div>
    </section>
  );
};