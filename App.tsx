import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { Work } from './components/Work';
import { Skills } from './components/Skills';
import { Contact } from './components/Contact';

function App() {
  return (
    <div className="bg-black text-white selection:bg-brand-500 selection:text-black">
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Work />
        <Skills />
        <Contact />
      </main>
    </div>
  );
}

export default App;