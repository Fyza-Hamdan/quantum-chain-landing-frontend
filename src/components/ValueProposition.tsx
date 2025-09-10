import { Shield, Cpu, BarChart4, Lock } from 'lucide-react';

const features = [
  {
    icon: <Shield className="h-6 w-6 text-qc-blue" />,
    title: "Post-Quantum Cryptography",
    description: "Protect your data from future quantum threats with state-of-the-art encryption algorithms.",
  },
  {
    icon: <Cpu className="h-6 w-6 text-qc-green" />,
    title: "AI-Powered Compliance Automation",
    description: "Reduce regulatory risk and human error with real-time rule enforcement and monitoring.",
  },
  {
    icon: <BarChart4 className="h-6 w-6 text-qc-purple" />,
    title: "Financial Messaging Redefined",
    description: "ISO 20022 compatible smart messaging for cross-border transactions and deal management.",
  },
  {
    icon: <Lock className="h-6 w-6 text-qc-cyan" />,
    title: "Customizable B2B Infrastructure",
    description: "Built to integrate into your existing stack with full SDK and API support for seamless adoption.",
  },
];

const ValueProposition = () => {
  return (
    <section id="features" className="section relative">
      <div className="container">
        <div className="max-w-3xl mx-auto text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">
            <span className="text-qc-blue">Why</span> Quantum Chain?
          </h2>
          <p className="text-gray-400 text-lg">
            Our blockchain infrastructure is built specifically for financial institutions 
            with security and compliance at its core.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="feature-card group hover:translate-y-[-5px]"
            >
              <div className="feature-icon">{feature.icon}</div>
              <h3 className="text-xl font-semibold mb-2 text-white group-hover:text-qc-blue transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ValueProposition;