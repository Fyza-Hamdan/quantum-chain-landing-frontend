import { ArrowRight } from 'lucide-react';
import MobileUiMockup from './MobileUiMockup';

const Hero = () => {
  return (
    <section className="pt-20 md:pt-28 overflow-hidden relative hero-section">
      <div className="absolute inset-0 bg-hero-pattern bg-cover bg-center"></div>
      <div className="container relative z-10 pt-10 pb-24 md:pb-32">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <div className="inline-block px-3 py-1 mb-6 rounded-full bg-qc-blue/10 border border-qc-blue/20 text-sm font-medium text-qc-blue">
              B2B Blockchain Infrastructure
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
              <span className="text-qc-blue">Quantum-Secure.</span> <span className="text-white">AI-Compliant.</span> <span className="bg-gradient-to-r from-qc-green to-qc-blue bg-clip-text text-transparent">Blockchain Infrastructure.</span>
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto lg:mx-0">
              Empowering next-gen financial ecosystems with post-quantum security, AI-driven compliance, and lightning-fast messaging.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start space-y-4 sm:space-y-0 sm:space-x-6">
              <a href="/onboarding" className="btn-primary animate-pulse-glow">
                Get Started
                <ArrowRight className="ml-2 h-5 w-5" />
              </a>
              <a href="#whitepaper" className="btn-secondary">
                View Whitepaper
              </a>
            </div>
          </div>
          <div className="hidden lg:block relative">
            <MobileUiMockup animate={true} />
          </div>
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-qc-dark-900 to-transparent"></div>
    </section>
  );
};

export default Hero;