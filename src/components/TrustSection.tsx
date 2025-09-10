import { CheckCircle2 } from 'lucide-react';

const logos = [
  { name: 'Global Bank', initial: 'GB' },
  { name: 'Fintech Innovation', initial: 'FI' },
  { name: 'Crypto Exchange', initial: 'CX' },
  { name: 'Investment Trust', initial: 'IT' },
  { name: 'National Payment', initial: 'NP' },
];

const certifications = [
  { name: 'SOC 2', icon: <CheckCircle2 className="w-5 h-5 text-qc-green" /> },
  { name: 'ISO 27001', icon: <CheckCircle2 className="w-5 h-5 text-qc-green" /> },
  { name: 'GDPR Ready', icon: <CheckCircle2 className="w-5 h-5 text-qc-green" /> },
];

const TrustSection = () => {
  return (
    <section className="py-16 relative">
      <div className="container">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold mb-8">
            Trusted by Leading Fintech Innovators
          </h2>
          
          <div className="grid grid-cols-3 md:grid-cols-5 gap-6 md:gap-8 mb-10">
            {logos.map((logo, index) => (
              <div 
                key={index} 
                className="flex items-center justify-center h-20 bg-qc-dark-800/50 rounded-lg border border-white/5 hover:border-qc-blue/30 transition-colors"
              >
                <div className="bg-gradient-to-r from-qc-blue/20 to-qc-purple/20 w-12 h-12 rounded-full flex items-center justify-center">
                  <span className="text-white font-semibold">{logo.initial}</span>
                </div>
                <span className="ml-2 text-sm text-white font-medium hidden md:block">{logo.name}</span>
              </div>
            ))}
          </div>
          
          <div className="flex flex-wrap justify-center items-center gap-4">
            {certifications.map((cert, index) => (
              <div 
                key={index}
                className="flex items-center px-4 py-2 bg-qc-dark-800/50 rounded-full"
              >
                {cert.icon}
                <span className="ml-2 text-white text-sm">{cert.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TrustSection;