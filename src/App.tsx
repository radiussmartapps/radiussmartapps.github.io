import React from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BentoPillarsSection } from './components/BentoPillarsSection';
import { PdfToolkitSection } from './components/PdfToolkitSection';
import { PrivacyArchitectureSection } from './components/PrivacyArchitectureSection';
import { FaqSupportSection } from './components/FaqSupportSection';
import { Footer } from './components/Footer';

export function App() {
  return (
    <div className="min-h-screen bg-[#F7F8FA] text-slate-900 selection:bg-[#0381FE] selection:text-white">
      <Navbar />
      <main>
        <HeroSection />
        <BentoPillarsSection />
        <PdfToolkitSection />
        <PrivacyArchitectureSection />
        <FaqSupportSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
