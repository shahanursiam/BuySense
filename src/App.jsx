import React from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import PredictSection from './components/PredictSection';
import ApiDocsSection from './components/ApiDocsSection';
import AboutSection from './components/AboutSection';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-blue-500/30">
      <Navbar />
      
      <main>
        <HeroSection />
        <PredictSection />
        <ApiDocsSection />
        <AboutSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
