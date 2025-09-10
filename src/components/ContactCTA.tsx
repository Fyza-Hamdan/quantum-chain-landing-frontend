import { ArrowRight } from 'lucide-react';

const ContactCTA = () => {
  return (
    <section id="contact" className="py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-qc-dark-800"></div>
      <div className="absolute inset-0 bg-gradient-radial from-qc-blue/5 to-transparent opacity-50"></div>
      <div className="container relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-6">
            Ready to Build the Future of Finance?
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Don't have an account yet? Get started with Quantum Chain today.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="/onboarding" className="btn-primary animate-pulse-glow">
              Get Started Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </a>
            <a href="#contact-form" className="btn-secondary">
              Request More Information
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactCTA;