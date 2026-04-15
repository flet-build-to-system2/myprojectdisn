import React from 'react';
import { Navbar, Hero, Footer } from './components/layout';
import { Features, Pricing, Testimonials, HowItWorks, Integrations, CTA } from './components/sections';

function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <Hero />
        <Features />
        <Integrations />
        <HowItWorks />
        <Pricing />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
