import React from 'react';
import { Section } from './ui/Section';
import { SkillGroup } from '../types';

const skillGroups: SkillGroup[] = [
  {
    category: "Languages & Frameworks",
    items: ["JavaScript", "TypeScript", "Angular", "Vue.js", "React", "React Native", "Ionic", "HTML5", "CSS3"]
  },
  {
    category: "Libraries & UI",
    items: ["Tailwind CSS", "Bootstrap", "Angular Material", "Charts.js", "Socket.io"]
  },
  {
    category: "Backend & AI",
    items: ["Python", "Node.js", "Flask", "MongoDB", "SQL", "ChatGPT", "AI Coding"]
  },
  {
    category: "Tools & Platforms",
    items: ["Git", "JIRA", "Firebase", "Cypress", "VS Code"]
  },
  {
    category: "Specialized Integrations",
    items: ["Web3 / Blockchain", "MetaMask", "Stripe Identity", "WorldNet", "Smart Contracts", "LLM Integration"]
  }
];

export const Skills: React.FC = () => {
  return (
    <section className="py-24 bg-dark-900 border-t border-white/5">
      <div className="container mx-auto px-6">
        <Section>
           <h2 className="text-center font-display text-3xl font-bold text-white mb-16">Technical Arsenal</h2>
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
             {skillGroups.map((group, idx) => (
               <div key={idx} className="p-6 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-brand-500/20 transition-colors">
                 <h3 className="text-lg font-bold text-white mb-6 border-b border-white/5 pb-4 text-brand-400">{group.category}</h3>
                 <div className="flex flex-wrap gap-2">
                   {group.items.map((skill, sIdx) => (
                     <span key={sIdx} className="px-3 py-1.5 bg-black/40 rounded text-sm text-zinc-300 border border-white/5 hover:border-brand-500/30 hover:text-white transition-colors cursor-default">
                       {skill}
                     </span>
                   ))}
                 </div>
               </div>
             ))}
           </div>
        </Section>
      </div>
    </section>
  );
};


