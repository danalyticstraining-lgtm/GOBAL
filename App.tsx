import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Planner } from './components/Planner';
import { PopularPackages, Destinations, Testimonials } from './components/Features';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

function App() {
  const [currentView, setCurrentView] = useState('home');

  const scrollToSection = (id: string) => {
    if (id === 'home' || id === 'planner') {
      setCurrentView(id);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      setCurrentView('home');
      // Timeout to allow render if switching from planner
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar onNavigate={scrollToSection} />
      
      <main className="flex-grow">
        {currentView === 'home' ? (
          <>
            <Hero onStartPlanning={() => scrollToSection('planner')} />
            <PopularPackages />
            <Destinations />
            <div className="bg-primary-600 text-white py-16 text-center">
              <h2 className="text-3xl font-bold mb-4">Not sure where to go?</h2>
              <p className="mb-8 text-primary-100 max-w-xl mx-auto">Use our AI-powered planner to generate a custom itinerary based on your budget and interests.</p>
              <button 
                onClick={() => scrollToSection('planner')}
                className="bg-white text-primary-600 px-8 py-3 rounded-full font-bold shadow-lg hover:shadow-xl hover:bg-slate-50 transition-all transform hover:-translate-y-1"
              >
                Try AI Planner
              </button>
            </div>
            <Testimonials />
            <Contact />
          </>
        ) : (
          <div className="animate-in fade-in duration-500">
            <Planner />
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default App;