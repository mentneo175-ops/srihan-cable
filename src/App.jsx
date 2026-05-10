import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Features from './components/Features';
import PricingPlans from './components/PricingPlans';
import SpecialOffers from './components/SpecialOffers';
import OTTSection from './components/OTTSection';
import WhyChooseUs from './components/WhyChooseUs';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

function App() {
  return (
    <div className="bg-white overflow-hidden">
      <Navbar />
      <Hero />
      <Features />
      <PricingPlans />
      <SpecialOffers />
      <OTTSection />
      <WhyChooseUs />
      <Testimonials />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}

export default App;
