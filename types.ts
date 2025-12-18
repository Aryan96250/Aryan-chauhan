import React from 'react';

export interface Project {
  title: string;
  category: string;
  description: string;
  tech: string[];
  image: string;
  link?: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  location: string;
  achievements: string[];
}

export interface Service {
  title: string;
  description: string;
  icon: React.ReactNode;
  tags: string[];
}

export interface SkillGroup {
  category: string;
  items: string[];
}