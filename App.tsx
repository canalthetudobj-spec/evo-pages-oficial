import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SocialProof } from './components/SocialProof';
import { PainPoints } from './components/PainPoints';
import { Solution } from './components/Solution';
import { Portfolio } from './components/Portfolio';
import { LeadForm } from './components/LeadForm';
import { Footer } from './components/Footer';

function App() {
  // Removed artificial load delay for better LCP
  return (
    <main className="min-h-screen bg-[#050505] text-white selection:bg-zinc-500 selection:text-white overflow-x-hidden">
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <SocialProof />
        <PainPoints />
        <Solution />
        <Portfolio />
        <LeadForm />
        <Footer />
      </div>
    </main>
  );
}

export default App;