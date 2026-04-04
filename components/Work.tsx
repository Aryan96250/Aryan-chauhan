import React from 'react';
import { Section } from './ui/Section';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { Project, Experience } from '../types';

const projects: Project[] = [
  {
    title: "Curico â€“ AI Childrenâ€™s App",
    category: "Mobile Application",
    description: "Built a secure Ionic + Vue.js app with a child-friendly UI and personalized AI-driven activities. Implemented content safety features and responsive design. Created automation scripts using Cypress for end-to-end testing.",
    tech: ["Ionic", "Vue.js", "AI Integration", "Cypress"],
    image: "https://images.unsplash.com/photo-1555212697-194d092e3b8f?q=80&w=2574&auto=format&fit=crop",
    link: "https://play.curico.ai"
  },
  {
    title: "SplitLevel â€“ Real Estate Platform",
    category: "Blockchain & Web3",
    description: "Developed blockchain-based property ownership features with MetaMask integration. Enabled secure crypto and fiat payments using Stripe and handled smart contract interactions from decentralized transactions.",
    tech: ["Web3", "MetaMask", "Stripe", "Smart Contracts"],
    image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?q=80&w=2573&auto=format&fit=crop",
    link: "https://stage.splitlevel.co"
  },
  {
    title: "Bloomtrak â€“ Workforce System",
    category: "SaaS Platform",
    description: "Built real-time dashboards with Charts.js and Socket.io for live updates. Implemented role-based access control for secure user management and added data-driven insights.",
    tech: ["Charts.js", "Socket.io", "RBAC", "Node.js"],
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop",
    link: "https://go.bloomtrak.com/"
  },
  {
    title: "Xclusive Collections",
    category: "E-Commerce Platform",
    description: "A comprehensive e-commerce marketplace designed to sell a wide range of products. Built with a high-performance Vue.js frontend and a robust Java backend for seamless transactions.",
    tech: ["Vue.js", "Java", "E-Commerce", "Web"],
    image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2670&auto=format&fit=crop",
    link: "https://xclusive-collections.com"
  },
  {
    title: "Flask AI Chat Assistant",
    category: "Backend & AI",
    description: "Built an AI-powered chat assistant with Flask, Node.js, MongoDB, and SQL for structured data storage, fast API responses, and ChatGPT-style conversational workflows.",
    tech: ["Python", "Flask", "Node.js", "MongoDB", "SQL", "ChatGPT"],
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=2670&auto=format&fit=crop",
    link: "#"
  }
];

const experiences: Experience[] = [
  {
    company: "Tricky Web Solution Pvt Lmt",
    role: "Full-Stack Developer",
    period: "Nov 2023 - Present",
    location: "Mohali, India",
    achievements: [
      "Built 4+ Angular apps, cutting development time by 40% via reusable component library.",
      "Reduced page-load times by 45% through lazy loading & code-splitting.",
      "Integrated Stripe & MetaMask boosting checkout completion by 15%.",
      "Developed real-time web and mobile applications integrating ChatGPT API.",
      "Implemented KYC verification with Sumsub and Stripe Identity."
    ]
  }
];

export const Work: React.FC = () => {
  return (
    <section id="work" className="py-32 bg-black relative">
       {/* Decor */}
      <div className="absolute right-0 top-1/4 w-[500px] h-[500px] bg-brand-900/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-6">
        {/* Projects */}
        <div className="mb-32">
          <Section className="flex flex-col md:flex-row justify-between items-end mb-20">
            <div>
              <h2 className="font-display text-5xl md:text-6xl font-bold text-white mb-6 tracking-tight">Featured <br/><span className="text-zinc-600">Projects</span></h2>
              <p className="text-zinc-400 text-lg">Innovation delivered through code.</p>
            </div>
            <a href="https://github.com/aryan96250" target="_blank" rel="noopener noreferrer" className="hidden md:flex items-center gap-2 text-white hover:text-brand-400 transition-colors mt-6 md:mt-0 text-lg group">
              View Github <ArrowUpRight className="w-5 h-5 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"/>
            </a>
          </Section>

          <div className="flex flex-col gap-24">
            {projects.map((project, index) => (
              <Section key={index}>
                <div className="group grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                  <div className={`order-2 lg:col-span-5 ${index % 2 === 0 ? 'lg:order-1' : 'lg:order-2 lg:col-start-8'}`}>
                    <div className="flex items-center gap-3 mb-6">
                       <span className="w-10 h-[1px] bg-brand-500"></span>
                       <span className="text-brand-400 font-medium tracking-widest text-xs uppercase">{project.category}</span>
                    </div>
                    
                    <h3 className="text-3xl md:text-4xl font-display font-bold text-white mb-6 group-hover:text-brand-400 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-zinc-400 text-lg leading-relaxed mb-8">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-3 mb-10">
                      {project.tech.map(t => (
                        <span key={t} className="px-4 py-2 rounded-full border border-white/10 text-sm font-medium text-zinc-300 bg-white/5 hover:bg-white/10 transition-colors">
                          {t}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-4">
                      <a 
                        href={project.link || "#"} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 text-white font-bold hover:gap-4 transition-all group/btn"
                      >
                        View Website <ArrowRight className="w-5 h-5 text-brand-500 group-hover/btn:text-white transition-colors" />
                      </a>
                    </div>
                  </div>
                  
                  <div className={`order-1 lg:col-span-7 ${index % 2 === 0 ? 'lg:order-2 lg:col-start-7' : 'lg:order-1 lg:col-start-1'} relative`}>
                    <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-zinc-900 border border-white/10 group-hover:border-brand-500/30 transition-all duration-500 shadow-2xl">
                      <div className="absolute inset-0 bg-brand-500/10 mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity z-10" />
                      <img 
                        src={project.image} 
                        alt={project.title} 
                        className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" 
                      />
                    </div>
                  </div>
                </div>
              </Section>
            ))}
          </div>
        </div>

        {/* Experience */}
        <Section className="max-w-5xl mx-auto">
          <div className="flex flex-col md:flex-row gap-16">
            <div className="md:w-1/3">
              <h2 className="font-display text-4xl font-bold text-white mb-4">Work Experience</h2>
              <p className="text-zinc-500">My professional journey and career milestones.</p>
            </div>
            
            <div className="md:w-2/3 space-y-12">
              {experiences.map((exp, idx) => (
                <div key={idx} className="relative pl-8 border-l border-white/10">
                  <div className="absolute left-[-5px] top-2 w-2.5 h-2.5 rounded-full bg-brand-500 ring-4 ring-black" />
                  
                  <div className="mb-2">
                    <span className="text-brand-400 text-sm font-bold tracking-wider uppercase mb-1 block">{exp.period}</span>
                    <h3 className="text-2xl font-bold text-white">{exp.role}</h3>
                    <div className="text-lg text-zinc-400">{exp.company} <span className="text-zinc-600 mx-2">â€¢</span> {exp.location}</div>
                  </div>
                  
                  <ul className="space-y-4 mt-6">
                    {exp.achievements.map((item, i) => (
                      <li key={i} className="flex gap-4 text-zinc-400 leading-relaxed group">
                        <span className="text-brand-500 mt-1.5 text-xs transition-transform group-hover:scale-150">â—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </Section>
      </div>
    </section>
  );
};


