import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import ValueProposition from '../components/ValueProposition';
import FeatureShowcase from '../components/FeatureShowcase';
import VisualDemonstration from '../components/VisualDemonstration';
import TrustSection from '../components/TrustSection';
import Testimonials from '../components/Testimonials';
import ContactCTA from '../components/ContactCTA';
import Footer from '../components/Footer';

const LandingPage = () => {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <ValueProposition />
        <FeatureShowcase />
        <VisualDemonstration />
        <TrustSection />
        <Testimonials />
        <ContactCTA />
      </main>
      <Footer />
    </>
  );
};

export default LandingPage;